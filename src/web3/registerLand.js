import { web3, contract } from "../web3/connect.js";

document
    .getElementById("registerForm")
    .addEventListener("submit", async (e) => {
        e.preventDefault();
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
            alert("Error: " + err.message);
        }
        document.getElementById("plotNumber").value = "";
        document.getElementById("area").value = "";
        document.getElementById("district").value = "";
        document.getElementById("city").value = "";
        document.getElementById("state").value = "";
        document.getElementById("areaSqYd").value = "";
    });
