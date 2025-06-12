
import { web3, contract } from '../web3/connect.js';

document.getElementById('loadMyLands').addEventListener('click', async () => {
    const accounts = await web3.eth.getAccounts();
    const landIds = await contract.methods.getLandsByOwner(accounts[0]).call();
    const myLandsList = document.getElementById('myLandsList');
    myLandsList.innerHTML = '';
    for (const id of landIds) {
        const land = await contract.methods.verifyLand(id).call();
        const li = document.createElement('li');
        li.innerText = `ID: ${id}, Plot: ${land[0]}, City: ${land[3]}, Owner: ${land[6]}`;
        myLandsList.appendChild(li);
        console.log('working');
    }
});