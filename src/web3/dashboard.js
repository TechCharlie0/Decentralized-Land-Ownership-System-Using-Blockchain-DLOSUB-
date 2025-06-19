import { contractABI, contractAddress } from "../contract-config.js";

let web3;
let contract;
let accounts;

const connectButton = document.getElementById("connectButton");
const statsContainer = document.getElementById("statsContainer");
const walletDisplay = document.getElementById("walletDisplay");
const walletAddress = document.getElementById("walletAddress");

connectButton.addEventListener("click", async () => {
    if (typeof window.ethereum === "undefined") {
        alert("Please install MetaMask to continue.");
        return;
    }

    try {
        accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
        web3 = new Web3(window.ethereum);
        contract = new web3.eth.Contract(contractABI, contractAddress);

        connectButton.classList.add("hidden");
        walletDisplay.classList.remove("hidden");
        statsContainer.classList.remove("hidden");
        walletAddress.innerText = accounts[0];

        await loadOwnerStats(accounts[0]);
    } catch (error) {
        console.error("Wallet connection error:", error);
        alert("❌ Could not connect wallet.");
    }
});

async function loadOwnerStats(ownerAddress) {
    try {
        const ownedIds = await contract.methods.getLandsByOwner(ownerAddress).call();

        let totalLands = ownedIds.length;
        let landsForSale = 0;
        let pendingTransfers = 0;
        let approvedTransfers = 0;

        for (const id of ownedIds) {
            const land = await contract.methods.lands(id).call();

            if (land.isForSale) landsForSale++;

            if (
                land.transferRequest &&
                land.transferRequest.toLowerCase() !== "0x0000000000000000000000000000000000000000"
            ) {
                pendingTransfers++;
            }

            const history = await contract.methods.getPastOwnershipDetails(id).call();
            approvedTransfers += Math.max(0, history.length - 1);
        }

        // Directly set values
        document.getElementById("totalLands").innerText = totalLands;
        document.getElementById("landsForSale").innerText = landsForSale;
        document.getElementById("pendingRequests").innerText = pendingTransfers;
        document.getElementById("totalTransfers").innerText = approvedTransfers;
    } catch (error) {
        console.error("Error loading stats:", error);
        alert("❌ Could not load owner stats.");
    }
}
