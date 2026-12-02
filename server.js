const express = require("express");
const mysql = require("mysql2");
const bcrypt = require("bcrypt");
const bodyParser = require("body-parser");
const path = require("path");
const jwt = require("jsonwebtoken");
const rateLimit = require("express-rate-limit");
require("dotenv").config();
const helmet = require("helmet");

const app = express();
const port = 3000;
const jwtSecret = process.env.JWT_SECRET || "fallback_secret_key";

// Security middleware
app.use(helmet());

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per windowMs
    message: { error: 'Too many requests, please try again later.' }
});
app.use(limiter);

// CORS middleware
app.use(
    cors({
        origin: function (origin, callback) {
            // Allow localhost/127.0.0.1 on any port, plus same-origin page loads
            // (top-level browser navigations do not send an Origin header).
            const isLocal = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin || "");
            if (!origin || isLocal) {
                callback(null, true);
            } else {
                callback(new Error("Not allowed by CORS"));
            }
        },
        credentials: true,
    })
);

// Body parsers
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve frontend
app.use(express.static(path.join(__dirname, "src")));

// MySQL connection
const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "dlosub"
});

connection.connect(err => {
    if (err) throw err;
    console.log("Connected to MySQL database");
});

// user login 
app.post('/login', [
    body('id').notEmpty().withMessage('User ID is required'),
    body('password').notEmpty().withMessage('Password is required')
], (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { id, password } = req.body;

    if (!id || !password) {
        return res.status(400).json({ success: false, message: 'UserId and password required' });
    }

    const query = 'SELECT * FROM user WHERE UserId = ? LIMIT 1';

    connection.query(query, [id], (err, results) => {
        if (err) {
            console.error('Database error during login:', err);
            return res.status(500).json({ success: false, message: 'Database error' });
        }

        if (results.length === 0) {
            return res.status(401).json({ success: false, message: 'Incorrect UserId or password' });
        }

        const user = results[0];

        bcrypt.compare(password, user.Password, (err, match) => {
            if (err || !match) {
                return res.status(401).json({ success: false, message: 'Incorrect UserId or password' });
            }

            // User found, generate JWT token
            const token = jwt.sign(
                { UserId: user.UserId },
                jwtSecret,
                { expiresIn: '30m' }
            );

            res.json({
                success: true,
                token,
                userId: user.UserId,
            });
        });
    });
});


app.post('/login/admin', [
    body('id').notEmpty().withMessage('Admin ID is required'),
    body('password').notEmpty().withMessage('Password is required')
], (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { id, password } = req.body;

    if (!id || !password) {
        return res.status(400).json({ success: false, message: 'Admin ID and password required' });
    }

    const query = 'SELECT * FROM admin WHERE AdminId = ? LIMIT 1';

    connection.query(query, [id], (err, results) => {
        if (err) {
            console.error('Database error during admin login:', err);
            return res.status(500).json({ success: false, message: 'Database error' });
        }

        if (results.length === 0) {
            return res.status(401).json({ success: false, message: 'Incorrect Admin ID or password' });
        }

        const admin = results[0];

        bcrypt.compare(password, admin.Password, (err, match) => {
            if (err || !match) {
                return res.status(401).json({ success: false, message: 'Incorrect Admin ID or password' });
            }

            const token = jwt.sign(
                { AdminId: admin.AdminId },
                jwtSecret,
                { expiresIn: '30m' }
            );

            res.json({
                success: true,
                token,
                adminID: admin.AdminId,
            });
        });
    });
});

// Forgot password - send reset link
app.post('/forgot-password', [
    body('id').notEmpty().withMessage('User ID is required'),
    body('email').optional().isEmail().withMessage('Valid email required')
], (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { id } = req.body;

    // In a real implementation, send reset link to user's email
    // For now, validate user exists and return reset token
    const query = 'SELECT * FROM user WHERE UserId = ? LIMIT 1';

    connection.query(query, [id], (err, results) => {
        if (err) {
            console.error('Database error during forgot password:', err);
            return res.status(500).json({ success: false, message: 'Database error' });
        }

        if (results.length === 0) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        // Generate simple reset token (in production, use JWT with shorter expiry)
        const resetToken = jwt.sign(
            { UserId: results[0].UserId, type: 'reset' },
            process.env.JWT_SECRET || "fallback_secret_key",
            { expiresIn: '1h' }
        );

        res.json({
            success: true,
            message: 'Password reset link sent to your email',
            resetToken: resetToken
        });
    });
});

app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});