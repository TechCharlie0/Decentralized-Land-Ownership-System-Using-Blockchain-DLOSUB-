import { web3, contract } from "../web3/connect.js";

document.getElementById("registerForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const error = document.getElementById("error");
    error.innerHTML = ''; // clear previous error

    try {
        const accounts = await web3.eth.getAccounts();

        try {
            await contract.methods
                .registerLand(
                    document.getElementById("plotNumber").value,
                    document.getElementById("area").value,
                    document.getElementById("district").value,
                    document.getElementById("city").value,
                    document.getElementById("state").value,
                    document.getElementById("areaSqYd").value
                )
                .send({ from: accounts[0] });

            alert("Land Registered Successfully");
        } catch (err) {
            error.innerHTML = `
                <div class="mt-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative text-sm">
                    <strong class="font-bold">Transaction Error:</strong>
                    <span class="block sm:inline">${err.message}</span>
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

    // Clear form
    document.getElementById("plotNumber").value = "";
    document.getElementById("area").value = "";
    document.getElementById("district").value = "";
    document.getElementById("city").value = "";
    document.getElementById("state").value = "";
    document.getElementById("areaSqYd").value = "";
});
