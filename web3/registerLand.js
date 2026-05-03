import { web3, contract } from "../web3/connect.js";

document
    .getElementById("registerForm")
    .addEventListener("submit", async (e) => {
        e.preventDefault();

        const error = document.getElementById("error");
        error.innerHTML = "";

        try {
            const accounts = await web3.eth.getAccounts();
            // console.log(accounts);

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
                error.innerHTML = `
                <div class="col-span-full flex items-center justify-center mt-6 px-4">
                <div class="bg-green-50 border border-green-300 text-green-800 px-6 py-5 rounded-xl shadow-md text-center w-full max-w-xl">
                 <div class="flex flex-col items-center justify-center mb-3">
                  <div class="bg-green-100 border border-green-400 rounded-full p-2">
                   <svg class="h-6 w-6 text-green-600" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24">
                 <circle cx="12" cy="12" r="10" stroke-opacity="0.3" />
             <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
           </svg>
              </div>
          <span class="text-lg font-bold mt-2">Success!</span>
          </div>
          <p class="text-sm sm:text-base font-semibold">Land has been registered successfully.</p>
         </div>
         </div>
            `;
                setTimeout(() => {
                    error.innerHTML = "";
                }, 5000);
            } catch (err) {

                // let errorMsg = "Transaction failed. Please try again.";

                // if (err?.message?.includes("Land with these details is already registered")) {
                //     errorMsg = "❌ Land with these details is already registered.";
                // } else if (err?.message) {
                //     errorMsg = err.message;
                // }

                error.innerHTML = `
                <div class="mt-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative text-sm">
                    <strong class="font-bold">Transaction Error:</strong>
                    <span class="block sm:inline">❌ Land with these details is already registered. ${err.message}</span>
                </div>
            `;
                setTimeout(() => {
                    error.innerHTML = "";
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
                error.innerHTML = "";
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
