// connect.js
import { contractABI, contractAddress } from '../contract-config.js';

export let web3;
export let contract;

export async function connectWallet() {
    if (window.ethereum) {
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
