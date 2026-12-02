// connect.js
import { contractABI, contractAddress } from '../contract-config.js';

export let web3;
export let contract;

const LOCAL_CHAIN_ID = "0x539";
const LOCAL_CHAIN_PARAMS = {
    chainId: LOCAL_CHAIN_ID,
    chainName: "DLOSUB Local",
    nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
    rpcUrls: ["http://127.0.0.1:7545"],
};

export async function ensureDlosubNetwork() {
    if (!window.ethereum) {
        throw new Error("MetaMask is not installed.");
    }

    const currentChainId = await window.ethereum.request({ method: "eth_chainId" });
    if (currentChainId === LOCAL_CHAIN_ID) {
        return;
    }

    try {
        await window.ethereum.request({
            method: "wallet_switchEthereumChain",
            params: [{ chainId: LOCAL_CHAIN_ID }],
        });
    } catch (error) {
        if (error.code === 4902) {
            await window.ethereum.request({
                method: "wallet_addEthereumChain",
                params: [LOCAL_CHAIN_PARAMS],
            });
        } else {
            throw error;
        }
    }
}

export async function connectWallet() {
    if (window.ethereum) {
        await ensureDlosubNetwork();
        web3 = new Web3(window.ethereum);
        await window.ethereum.request({ method: 'eth_requestAccounts' });
        const accounts = await web3.eth.getAccounts();
        document.getElementById('walletAddress').innerText = `Connected: ${accounts[0]}`;
        contract = new web3.eth.Contract(contractABI, contractAddress);
    } else {
        alert('Please install MetaMask!');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('connectWallet');
    if (btn) {
        btn.addEventListener('click', connectWallet);
    }
});
