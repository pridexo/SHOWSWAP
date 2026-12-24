'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const engine = require('../showswap-engine.js');

const MIN = 60 * 1000;
const BASE_NOW = Date.UTC(2026, 11, 14, 12, 0, 0);

function setupUsers(state) {
  engine.upsertUser(state, {
    uid: 'seller-1',
    name: 'Karthik Rajesh',
    phone: '+91 98422 71045',
    state: 'Tamil Nadu',
    city: 'Tiruppur',
    upiId: 'karthik.r@okicici'
  });
  engine.upsertUser(state, {
    uid: 'seller-no-upi',
    name: 'No UPI User',
    phone: '+91 90000 00001',
    state: 'Maharashtra',
    city: 'Mumbai',
    upiId: ''
  });
  engine.upsertUser(state, {
    uid: 'buyer-1',
    name: 'Ananya Sharma',
    phone: '+91 98888 12345',
    state: 'Karnataka',
    city: 'Bengaluru',
    upiId: 'ananya@okhdfcbank'
  });
  engine.upsertUser(state, {
    uid: 'buyer-2',
    name: 'Rohan Das',
    phone: '+91 97777 54321',
    state: 'Maharashtra',
    city: 'Mumbai',
    upiId: 'rohan@oksbi'
  });
}

test('1. User identity & seller UPI prerequisite', () => {
  const state = engine.createEngineState({ baseNowMs: BASE_NOW, useRealClock: false });
  setupUsers(state);

  assert.throws(
    () =>
      engine.createListing(state, 'seller-no-upi', {
        movieName: 'Chhaava',
        theaterName: 'PVR ICON Phoenix Palladium',
        state: 'Maharashtra',
        city: 'Mumbai',
        showTimeMs: BASE_NOW + 120 * MIN,
        seats: 'J1, J2',
        quantity: 2,
        originalPrice: 250,
        bookingId: 'PVR123456',
        ticketFileUrl: 'data:image/png;base64,abc'
      }),
    /UPI ID/i
  );

  engine.upsertUser(state, { uid: 'seller-no-upi', upiId: 'noupi@okicici' });
  const created = engine.createListing(state, 'seller-no-upi', {
    movieName: 'Chhaava',
    theaterName: 'PVR ICON Phoenix Palladium',
    state: 'Maharashtra',
    city: 'Mumbai',
    showTimeMs: BASE_NOW + 120 * MIN,
    seats: 'J1, J2',
    quantity: 2,
    originalPrice: 250,
    bookingId: 'PVR123456',
    ticketFileUrl: 'data:image/png;base64,abc'
  });
  assert.equal(created.status, 'AVAILABLE');
});

test('2. Pricing & commission engine + ₹60 minimum floor', () => {
  assert.throws(() => engine.calculatePricing(59, 1), /at least ₹60/);
  const p60 = engine.calculatePricing(60, 1);
  assert.equal(p60.buyerPrice, 40);
  assert.equal(p60.platformFee, 20);
  assert.equal(p60.sellerPayout, 20);

  const p190x2 = engine.calculatePricing(190, 2);
  assert.equal(p190x2.buyerPrice, 340);
  assert.equal(p190x2.platformFee, 40);
  assert.equal(p190x2.sellerPayout, 300);
});

test('3. Stage 1 validation (<30 mins & past showtime) + sensitive data masking', () => {
  const state = engine.createEngineState({ baseNowMs: BASE_NOW, useRealClock: false });
  setupUsers(state);

  assert.throws(
    () =>
      engine.createListing(state, 'seller-1', {
        movieName: 'Vidaamuyarchi',
        theaterName: 'Sri Sakthi Cinemas',
        state: 'Tamil Nadu',
        city: 'Tiruppur',
        showTimeMs: BASE_NOW - 5 * MIN,
        seats: 'G1',
        quantity: 1,
        originalPrice: 190,
        bookingId: 'BMS111111',
        ticketFileUrl: 'https://example.com/qr.png'
      }),
    /past/i
  );

  assert.throws(
    () =>
      engine.createListing(state, 'seller-1', {
        movieName: 'Vidaamuyarchi',
        theaterName: 'Sri Sakthi Cinemas',
        state: 'Tamil Nadu',
        city: 'Tiruppur',
        showTimeMs: BASE_NOW + 29 * MIN,
        seats: 'G1',
        quantity: 1,
        originalPrice: 190,
        bookingId: 'BMS111111',
        ticketFileUrl: 'https://example.com/qr.png'
      }),
    /30 minutes/i
  );

  const listing = engine.createListing(state, 'seller-1', {
    id: 'LST-MASK-1',
    movieName: 'Vidaamuyarchi',
    theaterName: 'Sri Sakthi Cinemas',
    state: 'Tamil Nadu',
    city: 'Tiruppur',
    showTimeMs: BASE_NOW + 120 * MIN,
    seats: 'G12, G13',
    quantity: 2,
    originalPrice: 190,
    bookingId: 'BMS8841920',
    ticketFileUrl: 'https://example.com/qr-secret.png'
  });

  const publicFeed = engine.getPublicListings(state);
  assert.equal(publicFeed.length, 1);
  assert.equal('bookingId' in publicFeed[0], false);
  assert.equal('ticketFileUrl' in publicFeed[0], false);

  // Buyer cannot read secret before payment (even while LOCKED)
  assert.equal(engine.getProtectedListingSecret(state, listing.id, 'buyer-1'), null);
  assert.notEqual(engine.getProtectedListingSecret(state, listing.id, 'seller-1'), null);

  engine.initiateCheckoutLock(state, listing.id, 'buyer-1');
  assert.equal(engine.getProtectedListingSecret(state, listing.id, 'buyer-1'), null);
});

test('4. Stage 2 checkout 5-min lock, concurrency, expiry revert, and unlock on SOLD', () => {
  const state = engine.createEngineState({ baseNowMs: BASE_NOW, useRealClock: false });
  setupUsers(state);

  const showTimeMs = BASE_NOW + 120 * MIN;
  const listing = engine.createListing(state, 'seller-1', {
    id: 'LST-LOCK-1',
    movieName: 'Coolie',
    theaterName: 'Usha Multiplex',
    state: 'Tamil Nadu',
    city: 'Tiruppur',
    showTimeMs,
    seats: 'E8',
    quantity: 1,
    originalPrice: 190,
    bookingId: 'DST5510294',
    ticketFileUrl: 'https://example.com/coolie.pdf'
  });

  const locked = engine.initiateCheckoutLock(state, listing.id, 'buyer-1');
  assert.equal(locked.status, 'LOCKED');

  // Second buyer blocked while locked
  assert.throws(() => engine.initiateCheckoutLock(state, listing.id, 'buyer-2'), /LOCKED/);

  // Advance 5 minutes -> lock expires & reverts to AVAILABLE
  engine.setSimulatedTimeOffsetMs(state, 5 * MIN);
  const tick = engine.runScheduledTick(state);
  assert.deepEqual(tick.unlockedListingIds, [listing.id]);
  assert.equal(state.listings.get(listing.id).status, 'AVAILABLE');

  // Buyer 2 locks and completes Cashfree webhook payment
  engine.initiateCheckoutLock(state, listing.id, 'buyer-2');
  const confirmed = engine.confirmCashfreePaymentWebhook(state, {
    listingId: listing.id,
    buyerUid: 'buyer-2',
    cashfreeOrderId: 'CF_ORD_999'
  });

  assert.equal(confirmed.listing.status, 'SOLD');
  assert.equal(confirmed.order.escrowStatus, 'IN_ESCROW');
  assert.equal(confirmed.order.disputeDeadline, showTimeMs + 20 * MIN);
  assert.equal(confirmed.order.payoutReleaseTime, showTimeMs + 30 * MIN);
  assert.equal(confirmed.secret.bookingId, 'DST5510294');
  assert.equal(engine.getProtectedListingSecret(state, listing.id, 'buyer-1'), null);
});

test('5. Dev Time Simulator Hook: T+0, T+15m dispute & T+35m payout rules', () => {
  const state = engine.createEngineState({ baseNowMs: BASE_NOW, useRealClock: false });
  setupUsers(state);

  const showTimeMs = BASE_NOW + 120 * MIN;

  // Order A: normal escrow completion at T+30m
  const listingA = engine.createListing(state, 'seller-1', {
    id: 'LST-A',
    movieName: 'Pushpa 2',
    theaterName: 'PVR Orion Mall',
    state: 'Karnataka',
    city: 'Bengaluru',
    showTimeMs,
    seats: 'H12, H13',
    quantity: 2,
    originalPrice: 300,
    bookingId: 'DST7840219',
    ticketFileUrl: 'https://example.com/a.png'
  });
  engine.initiateCheckoutLock(state, listingA.id, 'buyer-1');
  const orderA = engine.confirmCashfreePaymentWebhook(state, { listingId: listingA.id, buyerUid: 'buyer-1' }).order;

  // Order B: disputed at T+15m -> payout frozen -> refunded
  const listingB = engine.createListing(state, 'seller-1', {
    id: 'LST-B',
    movieName: 'Marco',
    theaterName: 'PVR Lulu Mall',
    state: 'Kerala',
    city: 'Kochi',
    showTimeMs,
    seats: 'G7',
    quantity: 1,
    originalPrice: 240,
    bookingId: 'BMS4019283',
    ticketFileUrl: 'https://example.com/b.png'
  });
  engine.initiateCheckoutLock(state, listingB.id, 'buyer-2');
  const orderB = engine.confirmCashfreePaymentWebhook(state, { listingId: listingB.id, buyerUid: 'buyer-2' }).order;

  // Unsold Listing C -> auto-expires at showTime
  const listingC = engine.createListing(state, 'seller-1', {
    id: 'LST-C',
    movieName: 'Thug Life',
    theaterName: 'Sathyam Cinemas',
    state: 'Tamil Nadu',
    city: 'Chennai',
    showTimeMs,
    seats: 'K14',
    quantity: 1,
    originalPrice: 190,
    bookingId: 'SPI6612093',
    ticketFileUrl: 'https://example.com/c.png'
  });

  // Before showtime: dispute is blocked
  assert.throws(
    () =>
      engine.submitGateDenialDispute(state, {
        orderId: orderB.id,
        buyerUid: 'buyer-2',
        reason: 'Already Scanned',
        proofUrl: 'https://example.com/proof.jpg'
      }),
    /open at showtime/i
  );

  // Advance clock to showTime (T+0): Listing C auto-expires
  engine.advanceTimeToMs(state, showTimeMs);
  const tickAtShow = engine.runScheduledTick(state);
  assert.deepEqual(tickAtShow.expiredListingIds, [listingC.id]);
  assert.equal(state.listings.get(listingC.id).status, 'EXPIRED');
  assert.equal(engine.getPublicListings(state).length, 0);

  // Advance clock to showTime + 15 mins (T+15m): Dispute succeeds for Order B
  engine.advanceTimeToMs(state, showTimeMs + 15 * MIN);
  const disputed = engine.submitGateDenialDispute(state, {
    orderId: orderB.id,
    buyerUid: 'buyer-2',
    reason: 'Already Scanned at Gate',
    proofUrl: 'https://example.com/gate-proof.jpg'
  });
  assert.equal(disputed.order.escrowStatus, 'DISPUTED');

  // Advance clock to showTime + 25 mins (past T+20m): Dispute blocked for Order A
  engine.advanceTimeToMs(state, showTimeMs + 25 * MIN);
  assert.throws(
    () =>
      engine.submitGateDenialDispute(state, {
        orderId: orderA.id,
        buyerUid: 'buyer-1',
        reason: 'Late claim',
        proofUrl: 'https://example.com/late.jpg'
      }),
    /closed/i
  );

  // Advance clock to showTime + 35 mins (past T+30m): Order A completes & pays out; Order B skipped because DISPUTED
  engine.advanceTimeToMs(state, showTimeMs + 35 * MIN);
  const tickAt35 = engine.runScheduledTick(state);
  assert.deepEqual(tickAt35.completedOrderIds, [orderA.id]);
  assert.equal(state.orders.get(orderA.id).escrowStatus, 'COMPLETED');
  assert.ok(state.orders.get(orderA.id).cashfreePayoutId);
  assert.equal(state.orders.get(orderB.id).escrowStatus, 'DISPUTED');

  // Execute Cashfree refund on disputed Order B
  const refunded = engine.executeCashfreeRefund(state, disputed.dispute.id);
  assert.equal(refunded.order.escrowStatus, 'REFUNDED');
  assert.equal(refunded.order.platformFee, 0);
  assert.ok(refunded.dispute.cashfreeRefundId);
});
