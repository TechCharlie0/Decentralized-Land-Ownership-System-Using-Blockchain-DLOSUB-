import { contractABI, contractAddress } from "../contract-config.js";

let web3;
let contract;
let accounts = [];

document.getElementById("connectBtn").addEventListener("click", async () => {
  if (typeof window.ethereum === "undefined") {
    alert("Please install MetaMask.");
    return;
  }

  try {
    web3 = new Web3(window.ethereum);
    accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
    contract = new web3.eth.Contract(contractABI, contractAddress);

    document.getElementById("connectBtn").classList.add("hidden");
    await loadOwnershipLogs();
  } catch (err) {
    console.error("Wallet connection failed:", err);
    alert("❌ Failed to connect wallet.");
  }
});

async function loadOwnershipLogs() {
  const container = document.getElementById("logsContainer");
  container.innerHTML =
    `<p class="text-center text-gray-600">⏳ Loading ownership logs...</p>`;

  try {
    const ownedLandIds = await contract.methods
      .getLandsByOwner(accounts[0])
      .call();

    if (ownedLandIds.length === 0) {
      container.innerHTML = `
  <div class="flex flex-col items-center justify-center p-6 bg-orange-50 rounded-xl shadow-md border border-orange-200 text-center max-w-md mx-auto mt-6">
    <div class="text-5xl mb-4">📭</div>
    <h2 class="text-xl font-bold text-orange-700">No Lands Owned Yet</h2>
    <p class="text-sm text-orange-600 mt-2">
Once you own a land, its ownership history will be displayed here.

    </p>
  </div>
`;

      return;
    }

    container.innerHTML = ""; // clear loader

    for (const landId of ownedLandIds) {
      const land = await contract.methods.lands(landId).call();
      const history = await contract.methods
        .getPastOwnershipDetails(landId)
        .call();

      /* Build history list items */
      const historyRows = history
        .map((entry) => {
          const date = new Date(entry.timestamp * 1000).toLocaleString();
          return `
            <li class="flex items-center justify-between gap-4 bg-white border border-gray-200 rounded-lg px-4 py-2 shadow-sm text-sm m-2">
              <div class="flex items-center gap-2 text-gray-700">
                👤 <strong class="font-mono text-gray-800">${entry.owner}</strong>
              </div>
              <span class="text-xs text-red-500">${date}</span>
            </li>`;
        })
        .join("");

      /* Create card element */
      const card = document.createElement("div");
      card.className =
        "bg-white rounded-2xl shadow-lg hover:shadow-2xl transition p-6 sm:p-8 max-w-3xl w-full mx-auto";
      card.id = `land-card-${land.id}`;     // ⬅️  UNIQUE ID USED BY downloadPDF()

      card.innerHTML = `
        <div class="space-y-6">
          <!-- Header -->
          <div class="flex items-center justify-between flex-wrap gap-2">
            <h2 class="text-2xl font-bold text-orange-600 flex items-center gap-2">
              🏡 Land ID: <span class="text-gray-800">${land.id}</span>
            </h2>
            <button
              onclick="downloadPDF('${land.id}')"
              class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm transition">
              📥 Download PDF
            </button>
          </div>

          <!-- Plot & Area -->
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

          <!-- Location -->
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

          <!-- Ownership History -->
          <div class="bg-white border-t pt-4">
            <h3 class="text-lg font-semibold text-gray-700 mb-2 flex items-center gap-1">
              📖 Ownership History:
            </h3>
            <ul class="list-none divide-y p-4 text-center divide-gray-200 bg-gray-50 border border-gray-200 rounded-xl overflow-hidden shadow-sm text-sm text-gray-700">
              ${historyRows}
            </ul>
          </div>
        </div>`;

      container.appendChild(card);
    }
  } catch (err) {
    console.error("Error loading ownership logs:", err);
    container.innerHTML =
      `<p class="text-center text-red-600">⚠️ Failed to load ownership logs.</p>`;
  }
}

/* 3️⃣  Generate PDF for one card  */
window.downloadPDF = async function (landId) {
  const card = document.getElementById(`land-card-${landId}`);
  if (!card) return alert("Card not found!");

  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF({ unit: "pt", format: "a4" });

  try {
    // html2canvas: render at 2× for sharper PDF
    const canvas = await html2canvas(card, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");

    /* Maintain aspect ratio, fit width of A4 page */
    const pageWidth = pdf.internal.pageSize.getWidth();
    const imgProps = pdf.getImageProperties(imgData);
    const pageHeight = (imgProps.height * pageWidth) / imgProps.width;

    pdf.addImage(imgData, "PNG", 0, 0, pageWidth, pageHeight);
    pdf.save(`Land_${landId}_Details.pdf`);
  } catch (err) {
    console.error("PDF generation failed:", err);
    alert("❌ Failed to generate PDF.");
  }
};
