
import { web3, contract } from '../web3/connect.js';

document.getElementById('exploreLands').addEventListener('click', async () => {
    const allLands = await contract.methods.getAllLands().call();
    const allLandsList = document.getElementById('allLandsList');
    allLandsList.innerHTML = '';
    for (const land of allLands) {
        const li = document.createElement('li');
        li.innerText = `ID: ${land.id}, Plot: ${land.plotNumber}, City: ${land.city}, For Sale: ${land.isForSale}`;
        allLandsList.appendChild(li);
    }
});