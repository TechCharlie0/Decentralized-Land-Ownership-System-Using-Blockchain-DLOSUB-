// Select all elements with the class "logoutBtn"
document.querySelectorAll(".logoutBtn").forEach((btn) => {
    btn.addEventListener("click", () => {
        // Create overlay
        const overlay = document.createElement("div");
        overlay.className = "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50";

        // Create popup
        const popup = document.createElement("div");
        popup.className = "bg-white p-8 rounded-2xl shadow-2xl text-center w-[400px]";
        popup.innerHTML = `
        <p class="text-xl font-semibold mb-6 text-gray-800">Are you sure you want to logout?</p>
        <div class="flex justify-center gap-6">
            <button id="yesBtn" class="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg text-base">
                ✅ Yes
            </button>
            <button id="noBtn" class="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg text-base">
                ❌ No
            </button>
        </div>
        `;

        overlay.appendChild(popup);
        document.body.appendChild(overlay);

        // Add functionality to the popup buttons
        document.getElementById("noBtn").addEventListener("click", () => {
            overlay.remove();
        });

        document.getElementById("yesBtn").addEventListener("click", () => {
            console.log("✅ User confirmed logout.");
            overlay.remove();
            localStorage.removeItem('userId');
            localStorage.removeItem('authToken');
            window.location.href = './landing/login.html';
        });
    });
});

// Token check (remains unchanged)
const token = localStorage.getItem('authToken');
if (!token) {
    console.log('No valid token found. Redirecting...');
    window.location.href = './landing/login.html';
} else {
    console.log('Valid token found. Access granted.');
}

// Web3 integration for blockchain interactions
function initWeb3() {
    // Check if Web3 provider is available (MetaMask or injected provider)
    if (typeof window.ethereum !== 'undefined') {
        window.web3 = new Web3(window.ethereum);
        console.log('Web3 initialized with MetaMask/injected provider');

        // Request account access
        window.ethereum.request({ method: 'eth_requestAccounts' })
            .then(accounts => {
                console.log('Connected accounts:', accounts);
                const account = accounts[0];
                localStorage.setItem('web3Account', account);

                // Display account info
                displayAccountInfo(account);
            })
            .catch(err => {
                console.error('User denied account access or error:', err);
                // Show notification that wallet connection is needed
                showWalletNotification();
            });

        // Listen for account changes
        window.ethereum.on('accountsChanged', (accounts) => {
            console.log('Account changed:', accounts);
            const account = accounts[0];
            localStorage.setItem('web3Account', account);
            displayAccountInfo(account);
        });

        // Listen for network changes
        window.ethereum.on('networkChanged', (chainId) => {
            console.log('Network changed:', chainId);
        });
    } else {
        // No MetaMask - use HTTP provider fallback
        console.log('No MetaMask detected, using fallback provider');
        // You can configure a fallback here if needed
        showWalletNotification();
    }
}

function displayAccountInfo(account) {
    // Update UI to show connected account
    const accountElement = document.getElementById('connectedAccount');
    if (accountElement) {
        accountElement.textContent = `Account: ${account.slice(0, 6)}...${account.slice(-4)}`;
        accountElement.classList.remove('hidden');
    }
}

function showWalletNotification() {
    // Show a subtle notification about connecting wallet
    const notification = document.createElement('div');
    notification.className = 'fixed top-4 left-1/2 transform -translate-x-1/2 bg-blue-500 text-white px-4 py-2 rounded shadow shadow-blue-500 z-50';
    notification.textContent = 'Connect MetaMask wallet for blockchain features';
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 5000);
}

// Initialize Web3 on page load
document.addEventListener('DOMContentLoaded', initWeb3);

// Password visibility toggle
function togglePasswordVisibility() {
    const passwordInput = document.getElementById('passwordInput');
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
}