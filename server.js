const express = require("express");
const mysql = require("mysql2");
const md5 = require("md5");
const bodyParser = require("body-parser");
const path = require("path");
const jwt = require("jsonwebtoken");
const cors = require("cors");

const app = express();
const port = 3000;
const jwtSecret = "your_secret_key";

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
app.post('/login', (req, res) => {
    const { id, password } = req.body;

    if (!id || !password) {
        return res.status(400).json({ success: false, message: 'UserId and password required' });
    }

    const hashedPassword = md5(password);

    const query = 'SELECT * FROM user WHERE UserId = ? AND Password = ? LIMIT 1';

    connection.query(query, [id, hashedPassword], (err, results) => {
        if (err) {
            console.error('Database error during login:', err);
            return res.status(500).json({ success: false, message: 'Database error' });
        }

        if (results.length === 0) {
            // No matching user found
            return res.status(401).json({ success: false, message: 'Incorrect UserId or password' });
        }

        // User found, generate JWT token
        const user = results[0];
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


app.post('/login/admin', (req, res) => {
    const { id, password } = req.body;

    if (!id || !password) {
        return res.status(400).json({ success: false, message: 'Admin ID and password required' });
    }

    const hashedPassword = md5(password);

    const query = 'SELECT * FROM admin WHERE AdminId = ? AND Password = ? LIMIT 1';

    connection.query(query, [id, hashedPassword], (err, results) => {
        if (err) {
            console.error('Database error during admin login:', err);
            return res.status(500).json({ success: false, message: 'Database error' });
        }

        if (results.length === 0) {
            return res.status(401).json({ success: false, message: 'Incorrect Admin ID or password' });
        }

        const admin = results[0];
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



app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});
