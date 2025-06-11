const LandRegistry = artifacts.require("LandRegistry");

module.exports = async function (deployer, network, accounts) {
    await deployer.deploy(LandRegistry); // No constructor arguments needed now
};
