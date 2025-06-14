// import { contractABI, contractAddress } from "../contract-config.js";

// let web3;
// let contract;
// let accounts;

// document.getElementById("connectBtn").addEventListener("click", async () => {
//     if (typeof window.ethereum === "undefined") {
//         alert("Please install MetaMask.");
//         return;
//     }

//     try {
//         web3 = new Web3(window.ethereum);
//         accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
//         contract = new web3.eth.Contract(contractABI, contractAddress);

//         document.getElementById("connectBtn").classList.add("hidden");
//         document.getElementById("searchSection").classList.remove("hidden");

//     } catch (err) {
//         console.error("Wallet connection failed", err);
//         alert("❌ Failed to connect wallet.");
//     }
// });

// document.getElementById("searchBtn").addEventListener("click", async () => {
//     const wallet = document.getElementById("searchInput").value.trim();
//     if (!web3.utils.isAddress(wallet)) {
//         alert("❌ Invalid Ethereum address.");
//         return;
//     }
//     await loadOwnershipLogs(wallet);
// });

// async function loadOwnershipLogs(address) {
//     const container = document.getElementById("logsContainer");
//     container.innerHTML = `<p class="text-center text-gray-600">⏳ Loading logs...</p>`;

//     try {
//         const landIds = await contract.methods.getLandsByOwner(address).call();

//         if (landIds.length === 0) {
//             container.innerHTML = `<p class="text-center text-gray-600">📭 No lands found for this address.</p>`;
//             return;
//         }

//         container.innerHTML = "";

//         for (const landId of landIds) {
//             const land = await contract.methods.lands(landId).call();
//             const history = await contract.methods.getPastOwnershipDetails(landId).call();

//             const historyRows = history.map(entry => {
//                 const date = new Date(entry.timestamp * 1000).toLocaleString();
//                 return `<li class="flex items-center justify-between gap-4 bg-white border border-gray-200 rounded-lg px-4 py-2 shadow-sm text-sm m-2">
//           <div class="flex items-center gap-2 text-gray-700">
//             👤 <strong class="font-mono text-gray-800">${entry.owner}</strong>
//           </div>
//           <span class="text-xs text-red-500">${date}</span>
//         </li>`;
//             }).join("");

//             const card = document.createElement("div");
//             card.className = "bg-white rounded-2xl shadow-lg p-6 sm:p-8 max-w-3xl w-full mx-auto";

//             card.innerHTML = `
//         <div class="space-y-6">
//           <div class="flex items-center justify-between flex-wrap gap-2">
//             <h2 class="text-2xl font-bold text-orange-600 flex items-center gap-2">
//               🏡 Land ID: <span class="text-gray-800">${land.id}</span>
//             </h2>

//             <button
//     onclick="downloadPDF('${land.id}')"
//     class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm transition">
//     📥 Download PDF
//   </button>
//           </div>

//           <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
//             <div class="bg-orange-50 p-4 rounded-lg border border-orange-100">
//               <p class="text-sm text-gray-500">Plot Number</p>
//               <p class="text-lg font-medium text-gray-800">${land.plotNumber}</p>
//             </div>
//             <div class="bg-orange-50 p-4 rounded-lg border border-orange-100">
//               <p class="text-sm text-gray-500">Area (sq. yd)</p>
//               <p class="text-lg font-medium text-gray-800">${land.areaSqYd}</p>
//             </div>
//           </div>

//           <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
//             <div class="bg-gray-50 p-4 rounded-lg border border-gray-100">
//               <p class="text-sm text-gray-500">City</p>
//               <p class="text-lg font-medium text-gray-800">${land.city}</p>
//             </div>
//             <div class="bg-gray-50 p-4 rounded-lg border border-gray-100">
//               <p class="text-sm text-gray-500">District</p>
//               <p class="text-lg font-medium text-gray-800">${land.district}</p>
//             </div>
//             <div class="bg-gray-50 p-4 rounded-lg border border-gray-100">
//               <p class="text-sm text-gray-500">State</p>
//               <p class="text-lg font-medium text-gray-800">${land.state}</p>
//             </div>
//           </div>

//           <div class="bg-white border-t pt-4">
//             <h3 class="text-lg font-semibold text-gray-700 mb-2">📖 Ownership History:</h3>
//             <ul class="list-none divide-y p-4 divide-gray-200 bg-gray-50 border border-gray-200 rounded-xl overflow-hidden shadow-sm text-sm text-gray-700">
//               ${historyRows}
//             </ul>
//           </div>
//         </div>
//       `;

//             container.appendChild(card);
//         }
//     } catch (err) {
//         console.error("Error loading logs:", err);
//         container.innerHTML = `<p class="text-center text-red-600">⚠️ Failed to load ownership logs.</p>`;
//     }
// }


// using land id 

// import { contractABI, contractAddress } from "../contract-config.js";

// let web3;
// let contract;
// let accounts = [];

// window.addEventListener("DOMContentLoaded", async () => {
//     if (typeof window.ethereum === "undefined") {
//         alert("🦊 Please install MetaMask.");
//         return;
//     }

//     try {
//         web3 = new Web3(window.ethereum);
//         contract = new web3.eth.Contract(contractABI, contractAddress);
//         console.log("Web3 and contract initialized.");
//     } catch (err) {
//         console.error("Failed to initialize Web3 or contract:", err);
//     }
// });

// document.getElementById("connectBtn").addEventListener("click", async () => {
//     try {
//         accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
//         if (accounts.length > 0) {
//             document.getElementById("connectBtn").classList.add("hidden");
//             document.getElementById("searchSection").classList.remove("hidden");
//         }
//     } catch (err) {
//         console.error("Wallet connection failed:", err);
//         alert("Failed to connect wallet.");
//     }
// });

// async function loadOwnershipLogs(landId) {
//     const container = document.getElementById("logsContainer");
//     container.innerHTML = `<p class="text-center text-gray-600">⏳ Loading ownership logs...</p>`;

//     try {
//         const land = await contract.methods.lands(landId).call();
//         const history = await contract.methods.getPastOwnershipDetails(landId).call();

//         if (!land || land.id === "0") {
//             container.innerHTML = `<p class="text-center text-gray-600">📭 Land not found.</p>`;
//             return;
//         }

//         container.innerHTML = ""; // Clear previous results

//         const historyRows = history
//             .map((entry) => {
//                 const date = new Date(entry.timestamp * 1000).toLocaleString();
//                 return `<li class="flex justify-between bg-white border p-2 rounded text-sm shadow-sm">
//           <span class="font-mono text-gray-800">${entry.owner}</span>
//           <span class="text-xs text-red-500">${date}</span>
//         </li>`;
//             })
//             .join("");

//         const card = document.createElement("div");
//         card.className = "bg-white rounded-2xl shadow-lg p-6 sm:p-8 max-w-3xl w-full mx-auto";

//         card.innerHTML = `
//       <div class="space-y-6">
//         <div class="flex items-center justify-between flex-wrap gap-2">
//           <h2 class="text-2xl font-bold text-orange-600">
//             🏡 Land ID: <span class="text-gray-800">${land.id}</span>
//           </h2>
//           <button onclick="downloadPDF('${land.id}')"
//             class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm transition">
//             📥 Download PDF
//           </button>
//         </div>

//         <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
//           <div class="bg-orange-50 p-4 rounded-lg border border-orange-100">
//             <p class="text-sm text-gray-500">Plot Number</p>
//             <p class="text-lg font-medium text-gray-800">${land.plotNumber}</p>
//           </div>
//           <div class="bg-orange-50 p-4 rounded-lg border border-orange-100">
//             <p class="text-sm text-gray-500">Area (sq. yd)</p>
//             <p class="text-lg font-medium text-gray-800">${land.areaSqYd}</p>
//           </div>
//         </div>

//         <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
//           <div class="bg-gray-50 p-4 rounded-lg border border-gray-100">
//             <p class="text-sm text-gray-500">City</p>
//             <p class="text-lg font-medium text-gray-800">${land.city}</p>
//           </div>
//           <div class="bg-gray-50 p-4 rounded-lg border border-gray-100">
//             <p class="text-sm text-gray-500">District</p>
//             <p class="text-lg font-medium text-gray-800">${land.district}</p>
//           </div>
//           <div class="bg-gray-50 p-4 rounded-lg border border-gray-100">
//             <p class="text-sm text-gray-500">State</p>
//             <p class="text-lg font-medium text-gray-800">${land.state}</p>
//           </div>
//         </div>

//         <div class="bg-white border-t pt-4">
//           <h3 class="text-lg font-semibold text-gray-700 mb-2">📖 Ownership History:</h3>
//           <ul class="list-none divide-y p-4 divide-gray-200 bg-gray-50 border border-gray-200 rounded-xl overflow-hidden shadow-sm text-sm text-gray-700">
//             ${historyRows}
//           </ul>
//         </div>
//       </div>
//     `;

//         container.appendChild(card);
//     } catch (err) {
//         console.error("Error loading land history:", err);
//         container.innerHTML = `<p class="text-center text-red-600">⚠️ Could not fetch land data. Check ID or network.</p>`;
//     }
// }

// document.getElementById("searchBtn").addEventListener("click", () => {
//     const landId = document.getElementById("searchInput").value.trim();
//     if (landId === "") return;
//     loadOwnershipLogs(landId);
// });

// window.downloadPDF = function (landId) {
//     alert(`📁 Download PDF clicked for land ID: ${landId} — implement this.`);
// };


import { contractABI, contractAddress } from "../contract-config.js";

let web3;
let contract;
let accounts;

// Connect wallet and initialize
document.getElementById("connectBtn").addEventListener("click", async () => {
    if (typeof window.ethereum === "undefined") {
        alert("Please install MetaMask.");
        return;
    }

    try {
        web3 = new Web3(window.ethereum);
        accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
        contract = new web3.eth.Contract(contractABI, contractAddress);

        document.getElementById("connectBtn").classList.add("hidden");
        document.getElementById("searchSection").classList.remove("hidden");

    } catch (err) {
        console.error("Wallet connection failed", err);
        alert("❌ Failed to connect wallet.");
    }
});

// Search button handler
document.getElementById("searchBtn").addEventListener("click", async () => {
    const searchType = document.querySelector('input[name="searchType"]:checked').value;
    const searchValue = document.getElementById("searchInput").value.trim();

    if (!searchValue) return alert("Please enter a value to search.");

    if (searchType === "land") {
        await loadOwnershipLogsByLandId(searchValue);
    } else if (searchType === "wallet") {
        await loadOwnershipLogsByWallet(searchValue);
    }
});

// Load ownership logs by Land ID
async function loadOwnershipLogsByLandId(landId) {
    const container = document.getElementById("logsContainer");
    container.innerHTML = `<p class="text-center text-gray-600">⏳ Loading ownership logs...</p>`;

    try {
        const land = await contract.methods.lands(landId).call();
        if (!land || land.id === "0" || land.id === "") {
            container.innerHTML = `<p class="text-center text-gray-600">📭 Land not found.</p>`;
            return;
        }
        const history = await contract.methods.getPastOwnershipDetails(landId).call();
        container.innerHTML = "";
        renderLandHistoryCard(land, history);
    } catch (err) {
        console.error("Error loading land history:", err);
        container.innerHTML = `<p class="text-center text-red-600">⚠️ Could not fetch land data. Check ID or network.</p>`;
    }
}

// Load ownership logs by Wallet Address
async function loadOwnershipLogsByWallet(walletAddress) {
    const container = document.getElementById("logsContainer");
    container.innerHTML = `<p class="text-center text-gray-600">⏳ Loading lands owned by wallet...</p>`;

    try {
        if (!web3.utils.isAddress(walletAddress)) {
            container.innerHTML = `<p class="text-center text-red-600">⚠️ Invalid wallet address.</p>`;
            return;
        }

        const landIds = await contract.methods.getLandsByOwner(walletAddress).call();

        if (landIds.length === 0) {
            container.innerHTML = `<p class="text-center text-gray-600">📭 No lands found for this wallet.</p>`;
            return;
        }

        container.innerHTML = "";

        for (const landId of landIds) {
            const land = await contract.methods.lands(landId).call();
            const history = await contract.methods.getPastOwnershipDetails(landId).call();
            renderLandHistoryCard(land, history);
        }
    } catch (err) {
        console.error("Error loading wallet lands:", err);
        container.innerHTML = `<p class="text-center text-red-600">⚠️ Could not fetch lands for wallet.</p>`;
    }
}

// Render card with land & history
function renderLandHistoryCard(land, history) {
    const container = document.getElementById("logsContainer");

    const historyRows = history
        .map((entry) => {
            const date = new Date(entry.timestamp * 1000).toLocaleString();
            return `<li class="flex justify-between bg-white border p-2 rounded text-sm shadow-sm">
                <span class="font-mono text-gray-800">${entry.owner}</span>
                <span class="text-xs text-red-500">${date}</span>
            </li>`;
        })
        .join("");

    const card = document.createElement("div");
    card.className = "bg-white rounded-2xl shadow-lg p-6 sm:p-8 max-w-3xl w-full mx-auto my-4";
    card.id = `land-card-${land.id}`; // ✅ Unique ID for PDF export

    card.innerHTML = `
    <div class="space-y-6">
      <div class="flex items-center justify-between flex-wrap gap-2">
        <h2 class="text-2xl font-bold text-orange-600">
          🏡 Land ID: <span class="text-gray-800">${land.id}</span>
        </h2>
        <button onclick="downloadPDF('${land.id}')"
          class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm transition">
          📥 Download PDF
        </button>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div class="bg-orange-50 p-4 rounded-lg border border-orange-100">
          <p class="text-sm text-gray-500">Plot Number</p>
          <p class="text-lg font-medium text-gray-800">${land.plotNumber}</p>
        </div>
        <div class="bg-orange-50 p-4 rounded-lg border border-orange-100">
          <p class="text-sm text-gray-500">Area (sq. yd)</p>
          <p class="text-lg font-medium text-gray-800">${land.areaSqYd}</p>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div class="bg-gray-50 p-4 rounded-lg border border-gray-100">
          <p class="text-sm text-gray-500">City</p>
          <p class="text-lg font-medium text-gray-800">${land.city}</p>
        </div>
        <div class="bg-gray-50 p-4 rounded-lg border border-gray-100">
          <p class="text-sm text-gray-500">District</p>
          <p class="text-lg font-medium text-gray-800">${land.district}</p>
        </div>
        <div class="bg-gray-50 p-4 rounded-lg border border-gray-100">
          <p class="text-sm text-gray-500">State</p>
          <p class="text-lg font-medium text-gray-800">${land.state}</p>
        </div>
      </div>

      <div class="bg-white border-t pt-4">
        <h3 class="text-lg font-semibold text-gray-700 mb-2">📖 Ownership History:</h3>
        <ul class="list-none divide-y p-4 divide-gray-200 bg-gray-50 border border-gray-200 rounded-xl overflow-hidden shadow-sm text-sm text-gray-700">
          ${historyRows}
        </ul>
      </div>
    </div>
  `;

    container.appendChild(card);
}

// ✅ Download PDF function
window.downloadPDF = async function (landId) {
    const card = document.getElementById(`land-card-${landId}`);
    if (!card) return alert("Card not found!");

    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ unit: "pt", format: "a4" });

    try {
        const canvas = await html2canvas(card, { scale: 2 });
        const imgData = canvas.toDataURL("image/png");

        const pageWidth = pdf.internal.pageSize.getWidth();
        const imgProps = pdf.getImageProperties(imgData);
        const pageHeight = (imgProps.height * pageWidth) / imgProps.width;

        pdf.addImage(imgData, "PNG", 0, 0, pageWidth, pageHeight);
        pdf.save(`Land_${landId}_Details.pdf`);
    } catch (err) {
        console.error("PDF generation error:", err);
        alert("❌ Could not generate PDF.");
    }
};
