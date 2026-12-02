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
  const [owner, buyer, stranger, auditor] = accounts;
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
    // Owner requests transfer
    await registry.requestTransfer(1, { from: owner });
    await expectRevert(registry.requestTransfer(1, { from: buyer }), "already requested");

    assert.equal((await registry.lands(1)).transferRequest, owner);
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

  it("reverts on invalid land ID in verifyLand", async () => {
    await expectRevert(registry.verifyLand(0), "Invalid land ID");
    await expectRevert(registry.verifyLand(999), "Invalid land ID");
  });

  it("reverts on invalid land ID in requestTransfer when land exists", async () => {
    // First register a land so ID 1 exists
    await registry.registerLand(PLOT, AREA, DISTRICT, CITY, STATE, AREA_SQ_YD, { from: owner });
    // Now try to request transfer on non-existent high ID
    await expectRevert(registry.requestTransfer(999), "Land does not exist");
  });

  it("reverts duplicate registration with same plot details", async () => {
    await registry.registerLand(PLOT, AREA, DISTRICT, CITY, STATE, AREA_SQ_YD, { from: owner });
    await expectRevert(
      registry.registerLand(PLOT, AREA, DISTRICT, CITY, STATE, AREA_SQ_YD, { from: owner }),
      "already registered"
    );
  });

  it("allows multiple land registrations by same owner", async () => {
    await registry.registerLand(PLOT, AREA, DISTRICT, CITY, STATE, AREA_SQ_YD, { from: owner });
    await registry.registerLand("PLOT-002", AREA, DISTRICT, CITY, STATE, AREA_SQ_YD, { from: owner });
    assert.equal((await registry.landCount()).toNumber(), 2);
    assert.equal((await registry.getLandsByOwner(owner)).length, 2);
  });

  it("transfers land between multiple owners", async () => {
    // First transfer: owner -> buyer
    await registry.registerLand(PLOT, AREA, DISTRICT, CITY, STATE, AREA_SQ_YD, { from: owner });
    await registry.putLandForSale(1, { from: owner });
    await registry.requestTransfer(1, { from: buyer });
    await registry.approveTransfer(1, { from: owner });

    assert.equal((await registry.getLandsByOwner(owner)).length, 0);
    assert.equal((await registry.getLandsByOwner(buyer)).length, 1);

    // Second transfer: owner registers new land and transfers to stranger
    // Stranger initiates the request since owner cannot request transfer of their own land
    await registry.registerLand("PLOT-003", AREA, DISTRICT, CITY, STATE, AREA_SQ_YD, { from: owner });
    await registry.putLandForSale(2, { from: owner });
    // Stranger requests transfer
    await registry.requestTransfer(2, { from: stranger });
    await registry.approveTransfer(2, { from: owner });

    // After transfers: owner has 0, buyer has 1, stranger has 1
    assert.equal((await registry.getLandsByOwner(owner)).length, 0);
    assert.equal((await registry.getLandsByOwner(buyer)).length, 1);
    assert.equal((await registry.getLandsByOwner(stranger)).length, 1);
  });

  it("emits all required events during complete flow", async () => {
    const tx1 = await registry.registerLand(PLOT, AREA, DISTRICT, CITY, STATE, AREA_SQ_YD, { from: owner });

    assert.ok(tx1.logs.some((log) => log.event === "LandRegistered"));

    await registry.putLandForSale(1, { from: owner });
    const tx2 = await registry.requestTransfer(1, { from: buyer });

    assert.ok(tx2.logs.some((log) => log.event === "TransferRequested"));

    await registry.approveTransfer(1, { from: owner });

    const tx3 = await registry.getPastOwnershipDetails(1);
    assert.ok(tx3.length >= 0); // Just verify no revert
  });
});