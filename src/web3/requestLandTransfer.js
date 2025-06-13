import { web3, contract } from '../web3/connect.js';

document.getElementById('requestTransferForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const error = document.getElementById('error');
    error.innerHTML = ''; // Clear previous error
    try {
        const accounts = await web3.eth.getAccounts();
        const landId = document.getElementById('requestLandId').value;
        try {
            await contract.methods.requestTransfer(landId).send({ from: accounts[0] });
            alert('Transfer Requested');
        } catch (err) {
            error.innerHTML = `
                <div class="mt-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative text-sm">
                    <strong class="font-bold">Transfer Error:</strong>
                    <span class="block sm:inline">This land is not for sale or another issue occurred: ${err.message}</span>
                </div>
            `;
            setTimeout(() => {
                error.innerHTML = '';
            }, 5000);
        }
    }
    catch (err) {
        error.innerHTML = `
            <div class="mt-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative text-sm">
                <strong class="font-bold">Wallet not connected:</strong>
                <span class="block sm:inline">Please connect your wallet to proceed.</span>
            </div>
        `;
        setTimeout(() => {
            error.innerHTML = '';
        }, 5000);
    }
});