const LandRegistry = artifacts.require("LandRegistry");

const PLOT = "PLOT-001";
const AREA = "Ward 5";
const DISTRICT = "Chitwan";
const CITY = "Bharatpur";
const STATE = "Bagmati";
const AREA_SQ_YD = 1200;

async function expectRevert(promise, message) {
  try {
    await promise;
    assert.fail("Expected transaction to revert");
  } catch (error) {
    assert.include(error.message, message, "Unexpected revert reason: " + error.message);
  }
}

contract("LandRegistry", (accounts) => {
  const [owner, buyer, stranger] = accounts;
  let registry;

  beforeEach(async () => {
    registry = await LandRegistry.new({ from: owner });
  });

  it("starts with an empty registry", async () => {
    assert.equal((await registry.landCount()).toNumber(), 0);
  });

  it("registers a parcel, indexes it and records provenance", async () => {
    const tx = await registry.registerLand(PLOT, AREA, DISTRICT, CITY, STATE, AREA_SQ_YD, {
      from: owner,
    });

    assert.equal((await registry.landCount()).toNumber(), 1);
    const land = await registry.lands(1);
    assert.equal(land.plotNumber, PLOT);
    assert.equal(land.owner, owner);
    assert.equal(land.isForSale, false);
    assert.equal((await registry.getLandsByOwner(owner)).length, 1);

    const history = await registry.getPastOwnershipDetails(1);
    assert.equal(history.length, 1);
    assert.equal(history[0].owner, owner);

    const event = tx.logs.find((log) => log.event === "LandRegistered");
    assert.equal(event.args.id.toNumber(), 1);
    console.log("      gas: registerLand =", tx.receipt.gasUsed);
  });

  it("rejects a duplicate parcel identified by keccak256(plot, district, state)", async () => {
    await registry.registerLand(PLOT, AREA, DISTRICT, CITY, STATE, AREA_SQ_YD, { from: owner });
    await expectRevert(
      registry.registerLand(PLOT, "Different ward", DISTRICT, CITY, STATE, 99, { from: owner }),
      "already registered"
    );
    assert.equal((await registry.landCount()).toNumber(), 1);
  });

  it("enforces ownership before listing a parcel for sale", async () => {
    await registry.registerLand(PLOT, AREA, DISTRICT, CITY, STATE, AREA_SQ_YD, { from: owner });
    await expectRevert(registry.putLandForSale(1, { from: stranger }), "not the owner");
    await registry.putLandForSale(1, { from: owner });
    assert.equal((await registry.lands(1)).isForSale, true);
  });

  it("validates and records a transfer request", async () => {
    await registry.registerLand(PLOT, AREA, DISTRICT, CITY, STATE, AREA_SQ_YD, { from: owner });
    await expectRevert(registry.requestTransfer(1, { from: buyer }), "not for sale");
    await registry.putLandForSale(1, { from: owner });
    await expectRevert(registry.requestTransfer(1, { from: owner }), "Owner cannot request");
    await registry.requestTransfer(1, { from: buyer });
    await expectRevert(registry.requestTransfer(1, { from: stranger }), "already requested");

    assert.equal((await registry.lands(1)).transferRequest, buyer);
    assert.deepEqual(
      (await registry.getPendingTransferRequests(owner)).map((id) => id.toNumber()),
      [1]
    );
    assert.deepEqual(
      (await registry.getAllPendingTransferRequests()).map((id) => id.toNumber()),
      [1]
    );
  });

  it("transfers title atomically and appends provenance", async () => {
    await registry.registerLand(PLOT, AREA, DISTRICT, CITY, STATE, AREA_SQ_YD, { from: owner });
    await registry.putLandForSale(1, { from: owner });
    await registry.requestTransfer(1, { from: buyer });

    const tx = await registry.approveTransfer(1, { from: owner });
    const land = await registry.lands(1);
    assert.equal(land.owner, buyer);
    assert.equal(land.isForSale, false);
    assert.equal(land.transferRequest, "0x0000000000000000000000000000000000000000");

    assert.equal((await registry.getLandsByOwner(owner)).length, 0);
    assert.equal((await registry.getLandsByOwner(buyer)).length, 1);

    const history = await registry.getPastOwnershipDetails(1);
    assert.equal(history.length, 2);
    assert.equal(history[1].owner, buyer);
    assert.ok(tx.logs.some((log) => log.event === "LandTransferred"));
    assert.ok(tx.logs.some((log) => log.event === "TransferApproved"));
    console.log("      gas: approveTransfer =", tx.receipt.gasUsed);
  });

  it("lets the owner deny a pending request without changing title", async () => {
    await registry.registerLand(PLOT, AREA, DISTRICT, CITY, STATE, AREA_SQ_YD, { from: owner });
    await registry.putLandForSale(1, { from: owner });
    await registry.requestTransfer(1, { from: buyer });
    const tx = await registry.denyTransfer(1, { from: owner });

    assert.equal((await registry.lands(1)).owner, owner);
    assert.equal((await registry.lands(1)).transferRequest, "0x0000000000000000000000000000000000000000");
    assert.ok(tx.logs.some((log) => log.event === "TransferDenied"));
  });

  it("exposes verification and enumeration views", async () => {
    await registry.registerLand(PLOT, AREA, DISTRICT, CITY, STATE, AREA_SQ_YD, { from: owner });
    const verified = await registry.verifyLand(1);
    assert.equal(verified.plotNumber, PLOT);
    assert.equal(verified.district, DISTRICT);
    assert.equal(verified.areaSqYd.toNumber(), AREA_SQ_YD);
    assert.equal(verified.owner, owner);
    assert.equal((await registry.getAllLands()).length, 1);
  });

  it("measures end-to-end latency on the local development chain", async () => {
    const start = Date.now();
    await registry.registerLand(PLOT, AREA, DISTRICT, CITY, STATE, AREA_SQ_YD, { from: owner });
    const elapsed = Date.now() - start;
    console.log("      local-chain registration latency =", elapsed, "ms");
    assert.ok(elapsed >= 0);
  });
});
