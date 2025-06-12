import { web3, contract } from '../web3/connect.js';

document.getElementById('putForSaleForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const accounts = await web3.eth.getAccounts();
    const landId = document.getElementById('saleLandId').value;

    try {
        await contract.methods.putLandForSale(landId).send({ from: accounts[0] });
        alert('Land has been put for sale!');
    } catch (err) {
        alert('Error putting land for sale: ' + err.message);
    }
});
