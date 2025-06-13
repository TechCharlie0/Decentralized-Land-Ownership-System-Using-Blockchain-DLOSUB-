import { web3, contract } from "../web3/connect.js";

document.getElementById("verifyForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const landId = document.getElementById("verifyLandId").value;
  const resultBox = document.getElementById("verifyResult");
  const resultContent = document.getElementById("verifyResultContent");
  resultContent.innerHTML = "";

  try {
    const result = await contract.methods.verifyLand(landId).call();

    // Validate if data exists (assuming owner or plot number must not be empty)
    if (
      !result[0] ||
      result[6] === "0x0000000000000000000000000000000000000000"
    ) {
      resultContent.innerHTML = `
        <div class="mt-4 bg-yellow-50 border border-yellow-300 text-yellow-800 px-4 py-3 rounded text-sm">
          <strong class="font-bold">No Record Found:</strong>
          <span class="block sm:inline">No land found with ID <strong>${landId}</strong>.</span>
        </div>
      `;
      resultBox.classList.remove("hidden");
      setTimeout(() => {
        resultBox.classList.add("hidden")
      }, 5000);
      return;
    }

    // Display data if valid
    resultContent.innerHTML = `
      <div class="flex flex-wrap gap-4">

      <div class="flex-1 min-w-[200px] bg-orange-50 border border-orange-200 rounded-lg p-4 shadow-sm">
          <div class="text-sm text-orange-600 font-medium">Plot No</div>
          <div class="font-semibold text-gray-800">${result[0]}</div>
        </div>


        <div class="flex-1 min-w-[200px] bg-orange-50 border border-orange-200 rounded-lg p-4 shadow-sm">
          <div class="text-sm text-orange-600 font-medium">Area</div>
          <div class="font-semibold text-gray-800">${result[1]}</div>
        </div>


        <div class="flex-1 min-w-[200px] bg-orange-50 border border-orange-200 rounded-lg p-4 shadow-sm">
          <div class="text-sm text-orange-600 font-medium">District</div>
          <div class="font-semibold text-gray-800">${result[2]}</div>
        </div>


        <div class="flex-1 min-w-[200px] bg-orange-50 border border-orange-200 rounded-lg p-4 shadow-sm">
          <div class="text-sm text-orange-600 font-medium">City</div>
          <div class="font-semibold text-gray-800">${result[3]}</div>
        </div>



        <div class="flex-1 min-w-[200px] bg-orange-50 border border-orange-200 rounded-lg p-4 shadow-sm">
          <div class="text-sm text-orange-600 font-medium">State</div>
          <div class="font-semibold text-gray-800">${result[4]}</div>
        </div>


        <div class="flex-1 min-w-[200px] bg-orange-50 border border-orange-200 rounded-lg p-4 shadow-sm">
          <div class="text-sm text-orange-600 font-medium">Area Sq.Yd</div>
          <div class="font-semibold text-gray-800">${result[5]}</div>
        </div>


        <div class="flex-1 min-w-full bg-orange-50 border border-orange-200 rounded-lg p-4 shadow-sm">
          <div class="text-sm text-orange-600 font-medium">Owner</div>
          <div class="font-semibold text-gray-800 break-all">${result[6]}</div>
        </div>
      </div>
    `;

    resultBox.classList.remove("hidden");
  } catch (err) {
    resultContent.innerHTML = `
      <div class="mt-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative text-sm">
        <strong class="font-bold">Error:</strong>
        <span class="block sm:inline">Unable to fetch land info. Please connect wallet or try again.</span>
      </div>
    `;
    resultBox.classList.remove("hidden");
    setTimeout(() => {
      resultBox.classList.add("hidden")
    }, 5000);
  }
});
