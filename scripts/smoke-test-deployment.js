const LandRegistry = artifacts.require("LandRegistry");

module.exports = async function (callback) {
    try {
        const instance = await LandRegistry.deployed();
        const accounts = await web3.eth.getAccounts();
        const before = await instance.landCount();
        const plotNumber = `SMOKE-${Date.now()}`;
        const tx = await instance.registerLand(
            plotNumber,
            "4 aana",
            "Chitwan",
            "Bharatpur",
            "Bagmati",
            200,
            { from: accounts[1] }
        );
        const after = await instance.landCount();
        const land = await instance.verifyLand(after);

        console.log(JSON.stringify({
            contract: instance.address,
            deployer: accounts[0],
            registrar: accounts[1],
            before: before.toString(),
            after: after.toString(),
            plotNumber: land[0],
            area: land[1],
            district: land[2],
            city: land[3],
            state: land[4],
            areaSqYd: land[5].toString(),
            owner: land[6],
            tx: tx.tx,
            gasUsed: tx.receipt.gasUsed
        }, null, 2));
        callback();
    } catch (error) {
        console.error(error);
        callback(error);
    }
};
