import { web3, contract } from '../web3/connect.js';

document.getElementById('requestTransferForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const accounts = await web3.eth.getAccounts();
    const landId = document.getElementById('requestLandId').value;
    try {
        await contract.methods.requestTransfer(landId).send({ from: accounts[0] });
        alert('Transfer Requested');
    } catch (err) {
        alert('Error: ' + err.message);
    }
});