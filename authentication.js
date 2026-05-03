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
