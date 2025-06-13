import { web3, contract } from '../web3/connect.js';

document.getElementById('putForSaleForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const error = document.getElementById('error'); // Your error box container
    error.innerHTML = ''; // Clear previous error

    try {
        const accounts = await web3.eth.getAccounts();
        const landId = document.getElementById('saleLandId').value;

        try {
            await contract.methods.putLandForSale(landId).send({ from: accounts[0] });
            alert('Land has been put for sale!');
        } catch (err) {
            error.innerHTML = `
                <div class="mt-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative text-sm">
                    <strong class="font-bold">Sale Error:</strong>
                    <span class="block sm:inline">Could not put land for sale: ${err.message}</span>
                </div>
            `;
            setTimeout(() => {
                error.innerHTML = '';
            }, 5000);
        }
    } catch (err) {
        error.innerHTML = `
            <div class="mt-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative text-sm">
                <strong class="font-bold">Wallet Error:</strong>
                <span class="block sm:inline">Please connect your wallet to proceed.</span>
            </div>
        `;
        setTimeout(() => {
            error.innerHTML = '';
        }, 5000);
    }
});
