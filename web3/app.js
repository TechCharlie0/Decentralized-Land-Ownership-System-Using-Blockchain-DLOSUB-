
// import { contractABI, contractAddress } from '../contract-config.js';

// let web3;
// let contract;

// async function connectWallet() {
//     if (window.ethereum) {
//         web3 = new Web3(window.ethereum);
//         await window.ethereum.request({ method: 'eth_requestAccounts' });
//         const accounts = await web3.eth.getAccounts();
//         document.getElementById('walletAddress').innerText = `Connected: ${accounts[0]}`;
//         contract = new web3.eth.Contract(contractABI, contractAddress);
//     } else {
//         alert('MetaMask not detected');
//     }
// }
// document.getElementById('connectWallet').addEventListener('click', connectWallet);

import { web3, contract } from '../web3/connect.js';


document.getElementById('registerForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const accounts = await web3.eth.getAccounts();
    try {
        await contract.methods.registerLand(
            document.getElementById('plotNumber').value,
            document.getElementById('area').value,
            document.getElementById('district').value,
            document.getElementById('city').value,
            document.getElementById('state').value,
            document.getElementById('areaSqYd').value
        ).send({ from: accounts[0] });
        alert('Land Registered Successfully');
    } catch (err) {
        alert('Error: ' + err.message);
    }
    document.getElementById('plotNumber').value = '';
    document.getElementById('area').value = '';
    document.getElementById('district').value = '';
    document.getElementById('city').value = '';
    document.getElementById('state').value = '';
    document.getElementById('areaSqYd').value = '';

});

document.getElementById('verifyForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const landId = document.getElementById('verifyLandId').value;
    try {
        const result = await contract.methods.verifyLand(landId).call();
        document.getElementById('verifyResult').innerText =
            `Plot No: ${result[0]}\nArea: ${result[1]}\nDistrict: ${result[2]}\nCity: ${result[3]}\nState: ${result[4]}\nArea Sq.Yd: ${result[5]}\nOwner: ${result[6]}`;
    } catch (err) {
        alert('Verification failed: ' + err.message);
    }
});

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

document.getElementById('loadPendingTransfers').addEventListener('click', async () => {
    const accounts = await web3.eth.getAccounts();
    const pendingIds = await contract.methods.getPendingRequests().call();
    const pendingList = document.getElementById('pendingList');
    pendingList.innerHTML = '';
    for (const id of pendingIds) {
        const land = await contract.methods.verifyLand(id).call();
        const li = document.createElement('li');
        li.innerHTML = `
    Land ID: ${id}, Plot: ${land[0]}, Owner: ${land[6]}
    <button data-id="${id}" class="approveBtn ml-2 bg-green-600 text-white px-2 rounded">Approve</button>
    `;
        pendingList.appendChild(li);
    }

    document.querySelectorAll('.approveBtn').forEach(button => {
        button.addEventListener('click', async (e) => {
            const landId = e.target.getAttribute('data-id');
            try {
                await contract.methods.approveTransfer(landId).send({ from: accounts[0] });
                alert('Transfer Approved');
                e.target.parentElement.remove();
            } catch (err) {
                alert('Error approving transfer: ' + err.message);
            }
        });
    });
});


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

