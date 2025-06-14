import { contractABI, contractAddress } from "../contract-config.js";

let web3;
let contract;

const connectButton = document.getElementById("connectButton");
const statsContainer = document.getElementById("statsContainer");

connectButton.addEventListener("click", async () => {
    if (typeof window.ethereum === "undefined") {
        alert("Please install MetaMask to continue.");
        return;
    }

    try {
        await window.ethereum.request({ method: "eth_requestAccounts" });
        web3 = new Web3(window.ethereum);
        contract = new web3.eth.Contract(contractABI, contractAddress);

        connectButton.classList.add("hidden");
        statsContainer.classList.remove("hidden");

        await loadAdminStats();
    } catch (error) {
        console.error("User denied wallet connection or error:", error);
        alert("Could not connect wallet.");
    }
});

async function loadAdminStats() {
    try {
        const lands = await contract.methods.getAllLands().call();

        const totalLands = lands.length;
        const landsForSale = lands.filter((l) => l.isForSale).length;
        const pendingTransfers = lands.filter(
            (l) =>
                l.transferRequest &&
                l.transferRequest.toLowerCase() !==
                "0x0000000000000000000000000000000000000000"
        ).length;

        const owners = new Set();
        let approvedTransfers = 0;

        for (const land of lands) {
            if (!land.id) continue;

            try {
                const history = await contract.methods
                    .getPastOwnershipDetails(land.id)
                    .call();

                history.forEach((h) => {
                    if (h.owner) {
                        owners.add(h.owner.toLowerCase());
                    }
                });

                approvedTransfers += Math.max(0, history.length - 1);
            } catch (err) {
                console.warn(`Failed to load history for land ID ${land.id}:`, err);
                continue;
            }
        }

        animateCounter("totalLands", totalLands);
        animateCounter("landsForSale", landsForSale);
        animateCounter("pendingRequests", pendingTransfers);
        animateCounter("uniqueOwners", owners.size);
        animateCounter("totalTransfers", approvedTransfers);
    } catch (error) {
        console.error("Error loading admin stats:", error);
        alert("Failed to load stats. Check console.");
    }
}

function animateCounter(id, end) {
    const el = document.getElementById(id);
    if (!el || typeof end !== "number") return;

    let start = 0;
    const duration = 1000;
    const step = Math.max(1, Math.ceil(end / 30));

    if (end === 0) {
        el.innerText = 0;
        return;
    }

    const interval = setInterval(() => {
        start += step;
        if (start >= end) {
            el.innerText = end;
            clearInterval(interval);
        } else {
            el.innerText = start;
        }
    }, duration / Math.ceil(end / step));
}
