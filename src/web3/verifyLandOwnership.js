
import { web3, contract } from '../web3/connect.js';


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
