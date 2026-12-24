(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.ShowSwapEngine = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const MIN_ORIGINAL_PRICE = 60;
  const BUYER_DISCOUNT_PER_TICKET = 20;
  const PLATFORM_FEE_PER_TICKET = 20;
  const SELLER_DEDUCTION_PER_TICKET = 40;

  const LISTING_MIN_LEAD_MS = 30 * 60 * 1000;
  const CHECKOUT_LOCK_MS = 5 * 60 * 1000;
  const DISPUTE_WINDOW_MS = 20 * 60 * 1000;
  const PAYOUT_DELAY_MS = 30 * 60 * 1000;

  const LISTING_STATUS = Object.freeze({
    AVAILABLE: 'AVAILABLE',
    LOCKED: 'LOCKED',
    SOLD: 'SOLD',
    EXPIRED: 'EXPIRED'
  });

  const ESCROW_STATUS = Object.freeze({
    IN_ESCROW: 'IN_ESCROW',
    DISPUTED: 'DISPUTED',
    REFUNDED: 'REFUNDED',
    COMPLETED: 'COMPLETED'
  });

  const ALLOWED_LISTING_TRANSITIONS = Object.freeze({
    AVAILABLE: new Set(['LOCKED', 'EXPIRED']),
    LOCKED: new Set(['AVAILABLE', 'SOLD']),
    SOLD: new Set([]),
    EXPIRED: new Set([])
  });

  const ALLOWED_ESCROW_TRANSITIONS = Object.freeze({
    IN_ESCROW: new Set(['DISPUTED', 'COMPLETED']),
    DISPUTED: new Set(['REFUNDED']),
    REFUNDED: new Set([]),
    COMPLETED: new Set([])
  });

  const UPI_REGEX = /^[a-zA-Z0-9._-]{2,}@[a-zA-Z0-9.-]{2,}$/;

  function isValidUpiId(upiId) {
    return UPI_REGEX.test(String(upiId || '').trim());
  }

  function calculatePricing(originalPrice, quantity = 1) {
    const p = Number(originalPrice);
    const q = Number(quantity);

    if (!Number.isFinite(p) || p < MIN_ORIGINAL_PRICE) {
      throw new Error(`Original price must be at least ₹${MIN_ORIGINAL_PRICE} per ticket.`);
    }
    if (!Number.isInteger(q) || q < 1) {
      throw new Error('Ticket quantity must be a whole number of at least 1.');
    }

    const buyerUnit = p - BUYER_DISCOUNT_PER_TICKET;
    const sellerUnit = p - SELLER_DEDUCTION_PER_TICKET;

    return {
      originalUnit: p,
      quantity: q,
      buyerUnit,
      commissionUnit: PLATFORM_FEE_PER_TICKET,
      sellerUnit,
      originalTotal: p * q,
      buyerPrice: buyerUnit * q,
      buyerTotal: buyerUnit * q,
      platformFee: PLATFORM_FEE_PER_TICKET * q,
      commissionTotal: PLATFORM_FEE_PER_TICKET * q,
      sellerPayout: sellerUnit * q,
      sellerTotal: sellerUnit * q,
      savingsTotal: BUYER_DISCOUNT_PER_TICKET * q
    };
  }

  function createEngineState(options = {}) {
    const baseNowMs = typeof options.baseNowMs === 'number' ? options.baseNowMs : Date.now();
    return {
      baseNowMs,
      simulatedTimeOffsetMs: Number(options.simulatedTimeOffsetMs) || 0,
      useRealClock: options.useRealClock !== undefined ? Boolean(options.useRealClock) : true,
      clockAnchorMs: Date.now(),
      users: new Map(),
      listings: new Map(),
      listingSecrets: new Map(),
      orders: new Map(),
      disputes: new Map(),
      auditLogs: []
    };
  }

  function getNowMs(state) {
    if (!state) return Date.now();
    const realElapsed = state.useRealClock ? Date.now() - state.clockAnchorMs : 0;
    return state.baseNowMs + realElapsed + (state.simulatedTimeOffsetMs || 0);
  }

  function setSimulatedTimeOffsetMs(state, offsetMs) {
    if (!Number.isFinite(Number(offsetMs))) {
      throw new Error('Simulated time offset must be a finite number in milliseconds.');
    }
    state.simulatedTimeOffsetMs = Number(offsetMs);
    return getNowMs(state);
  }

  function advanceTimeToMs(state, targetTimestampMs) {
    const target = Number(targetTimestampMs);
    if (!Number.isFinite(target)) {
      throw new Error('Target timestamp must be a finite number.');
    }
    const currentRealBase = state.baseNowMs + (state.useRealClock ? Date.now() - state.clockAnchorMs : 0);
    state.simulatedTimeOffsetMs = target - currentRealBase;
    return getNowMs(state);
  }

  function upsertUser(state, user) {
    if (!user || !user.uid) {
      throw new Error('User uid is required.');
    }
    const existing = state.users.get(user.uid);
    const next = {
      uid: user.uid,
      name: String(user.name || existing?.name || 'ShowSwap User').trim(),
      phone: String(user.phone || existing?.phone || '').trim(),
      email: String(user.email || existing?.email || '').trim(),
      state: String(user.state || existing?.state || '').trim(),
      city: String(user.city || existing?.city || '').trim(),
      upiId: user.upiId !== undefined ? String(user.upiId || '').trim() : String(existing?.upiId || '').trim(),
      createdAt: existing?.createdAt || getNowMs(state)
    };
    if (next.upiId && !isValidUpiId(next.upiId)) {
      throw new Error('Invalid UPI ID format. Expected name@bank.');
    }
    state.users.set(next.uid, next);
    return { ...next };
  }

  function assertListingTransition(fromStatus, toStatus) {
    const allowed = ALLOWED_LISTING_TRANSITIONS[fromStatus];
    if (!allowed || !allowed.has(toStatus)) {
      throw new Error(`Invalid listing state transition: ${fromStatus} -> ${toStatus}`);
    }
  }

  function assertEscrowTransition(fromStatus, toStatus) {
    const allowed = ALLOWED_ESCROW_TRANSITIONS[fromStatus];
    if (!allowed || !allowed.has(toStatus)) {
      throw new Error(`Invalid escrow state transition: ${fromStatus} -> ${toStatus}`);
    }
  }

  function sanitizePublicListing(listing) {
    if (!listing) return null;
    const copy = { ...listing };
    delete copy.bookingId;
    delete copy.ticketFileUrl;
    return copy;
  }

  function createListing(state, sellerUid, payload) {
    const seller = state.users.get(sellerUid);
    if (!seller) {
      throw new Error('Authenticated user profile not found.');
    }
    if (!isValidUpiId(seller.upiId)) {
      throw new Error('Seller prerequisite failed: Save a valid UPI ID (name@bank) in your profile before listing.');
    }

    const nowMs = getNowMs(state);
    const showTimeMs = Number(payload.showTimeMs);
    if (!Number.isFinite(showTimeMs)) {
      throw new Error('Valid showTimeMs timestamp is required.');
    }
    if (showTimeMs <= nowMs) {
      throw new Error('Showtime cannot be in the past.');
    }
    if (showTimeMs - nowMs < LISTING_MIN_LEAD_MS) {
      throw new Error('Listings must be created at least 30 minutes before showtime.');
    }

    const pricing = calculatePricing(payload.originalPrice, payload.quantity);
    const bookingId = String(payload.bookingId || '').trim();
    const ticketFileUrl = String(payload.ticketFileUrl || '').trim();
    if (!bookingId) {
      throw new Error('Booking ID is required.');
    }
    if (!ticketFileUrl) {
      throw new Error('Ticket file (QR screenshot/PDF) is required.');
    }

    const seats = String(payload.seats || '').trim();
    for (const existing of state.listings.values()) {
      const existingSecret = state.listingSecrets.get(existing.id);
      if (
        existing.status !== LISTING_STATUS.EXPIRED &&
        existingSecret &&
        existingSecret.bookingId.toLowerCase() === bookingId.toLowerCase() &&
        existing.seats.toLowerCase() === seats.toLowerCase()
      ) {
        throw new Error('Duplicate lock: This Booking ID and seat selection is already listed.');
      }
    }

    const listingId = payload.id || `LST-${Math.floor(100000 + Math.random() * 900000)}`;
    const publicRecord = {
      id: listingId,
      sellerId: sellerUid,
      movieName: String(payload.movieName || '').trim() || 'Feature Film',
      theaterName: String(payload.theaterName || '').trim() || 'City Multiplex',
      state: String(payload.state || '').trim(),
      city: String(payload.city || '').trim(),
      screen: String(payload.screen || 'Screen 1').trim(),
      row: String(payload.row || '').trim(),
      seats,
      quantity: pricing.quantity,
      originalPrice: pricing.originalUnit,
      buyerPrice: pricing.buyerPrice,
      sellerPayout: pricing.sellerPayout,
      showTime: String(payload.showTime || new Date(showTimeMs).toISOString()),
      showTimeMs,
      status: LISTING_STATUS.AVAILABLE,
      lockExpiresAt: null,
      lockedBy: null,
      soldOrderId: null,
      buyerId: null,
      createdAt: nowMs
    };

    const secretRecord = {
      listingId,
      bookingId,
      ticketFileUrl
    };

    state.listings.set(listingId, publicRecord);
    state.listingSecrets.set(listingId, secretRecord);
    state.auditLogs.push({ type: 'LISTING_CREATED', listingId, sellerUid, at: nowMs });

    return sanitizePublicListing(publicRecord);
  }

  function getPublicListings(state, filters = {}) {
    const results = [];
    for (const listing of state.listings.values()) {
      if (filters.status && listing.status !== filters.status) continue;
      if (!filters.includeAllStatuses && !filters.status && listing.status !== LISTING_STATUS.AVAILABLE) continue;
      if (filters.state && filters.state !== 'All' && listing.state !== filters.state) continue;
      if (filters.city && filters.city !== 'All' && listing.city !== filters.city) continue;
      results.push(sanitizePublicListing(listing));
    }
    return results;
  }

  function getProtectedListingSecret(state, listingId, requesterUid) {
    if (!requesterUid) return null;
    const listing = state.listings.get(listingId);
    const secret = state.listingSecrets.get(listingId);
    if (!listing || !secret) return null;

    if (listing.sellerId === requesterUid) {
      return { ...secret };
    }

    if (listing.status === LISTING_STATUS.SOLD && listing.soldOrderId) {
      const order = state.orders.get(listing.soldOrderId);
      if (order && order.listingId === listingId && order.buyerId === requesterUid) {
        return { ...secret };
      }
    }

    return null;
  }

  function initiateCheckoutLock(state, listingId, buyerUid) {
    if (!buyerUid || !state.users.has(buyerUid)) {
      throw new Error('Buyer must be authenticated.');
    }
    const listing = state.listings.get(listingId);
    if (!listing) {
      throw new Error('Listing not found.');
    }
    if (listing.sellerId === buyerUid) {
      throw new Error('Sellers cannot purchase their own listing.');
    }

    const nowMs = getNowMs(state);
    if (nowMs >= listing.showTimeMs) {
      if (listing.status === LISTING_STATUS.AVAILABLE) {
        assertListingTransition(listing.status, LISTING_STATUS.EXPIRED);
        listing.status = LISTING_STATUS.EXPIRED;
      }
      throw new Error('This showtime has already passed.');
    }

    if (listing.status === LISTING_STATUS.LOCKED && listing.lockExpiresAt && nowMs >= listing.lockExpiresAt) {
      assertListingTransition(listing.status, LISTING_STATUS.AVAILABLE);
      listing.status = LISTING_STATUS.AVAILABLE;
      listing.lockExpiresAt = null;
      listing.lockedBy = null;
    }

    if (listing.status !== LISTING_STATUS.AVAILABLE) {
      throw new Error(`Listing is currently ${listing.status} and cannot be locked.`);
    }

    assertListingTransition(listing.status, LISTING_STATUS.LOCKED);
    listing.status = LISTING_STATUS.LOCKED;
    listing.lockExpiresAt = nowMs + CHECKOUT_LOCK_MS;
    listing.lockedBy = buyerUid;

    state.auditLogs.push({ type: 'LISTING_LOCKED', listingId, buyerUid, lockExpiresAt: listing.lockExpiresAt, at: nowMs });
    return sanitizePublicListing(listing);
  }

  function releaseCheckoutLock(state, listingId, requesterUid) {
    const listing = state.listings.get(listingId);
    if (!listing || listing.status !== LISTING_STATUS.LOCKED) return null;
    if (requesterUid && listing.lockedBy !== requesterUid) {
      throw new Error('Only the locking buyer can release this checkout lock early.');
    }
    assertListingTransition(listing.status, LISTING_STATUS.AVAILABLE);
    listing.status = LISTING_STATUS.AVAILABLE;
    listing.lockExpiresAt = null;
    listing.lockedBy = null;
    state.auditLogs.push({ type: 'LISTING_UNLOCKED', listingId, at: getNowMs(state) });
    return sanitizePublicListing(listing);
  }

  function confirmCashfreePaymentWebhook(state, { listingId, buyerUid, cashfreeOrderId }) {
    const listing = state.listings.get(listingId);
    if (!listing) {
      throw new Error('Listing not found.');
    }

    const nowMs = getNowMs(state);
    if (listing.status !== LISTING_STATUS.LOCKED) {
      throw new Error(`Payment confirmation requires LOCKED listing; current status is ${listing.status}.`);
    }
    if (listing.lockedBy !== buyerUid) {
      throw new Error('Listing is locked by another buyer.');
    }
    if (listing.lockExpiresAt && nowMs > listing.lockExpiresAt) {
      assertListingTransition(listing.status, LISTING_STATUS.AVAILABLE);
      listing.status = LISTING_STATUS.AVAILABLE;
      listing.lockExpiresAt = null;
      listing.lockedBy = null;
      throw new Error('Checkout lock expired before payment confirmation.');
    }

    const pricing = calculatePricing(listing.originalPrice, listing.quantity);
    const orderId = `ORD-${Math.floor(10000 + Math.random() * 90000)}`;

    assertListingTransition(listing.status, LISTING_STATUS.SOLD);
    listing.status = LISTING_STATUS.SOLD;
    listing.lockExpiresAt = null;
    listing.lockedBy = null;
    listing.soldOrderId = orderId;
    listing.buyerId = buyerUid;

    const order = {
      id: orderId,
      listingId,
      buyerId: buyerUid,
      sellerId: listing.sellerId,
      quantity: listing.quantity,
      amountPaid: pricing.buyerPrice,
      platformFee: pricing.platformFee,
      sellerPayout: pricing.sellerPayout,
      cashfreeOrderId: cashfreeOrderId || `CF_ORD_${Date.now()}`,
      cashfreePayoutId: null,
      escrowStatus: ESCROW_STATUS.IN_ESCROW,
      showTimeMs: listing.showTimeMs,
      disputeDeadline: listing.showTimeMs + DISPUTE_WINDOW_MS,
      payoutReleaseTime: listing.showTimeMs + PAYOUT_DELAY_MS,
      payoutCompletedAt: null,
      createdAt: nowMs
    };

    state.orders.set(orderId, order);
    state.auditLogs.push({ type: 'PAYMENT_CONFIRMED_IN_ESCROW', orderId, listingId, buyerUid, at: nowMs });

    return {
      order: { ...order },
      listing: sanitizePublicListing(listing),
      secret: getProtectedListingSecret(state, listingId, buyerUid)
    };
  }

  function submitGateDenialDispute(state, { orderId, buyerUid, reason, proofUrl }) {
    const order = state.orders.get(orderId);
    if (!order) {
      throw new Error('Order not found.');
    }
    if (order.buyerId !== buyerUid) {
      throw new Error('Only the paying buyer can submit a gate-denial dispute.');
    }
    if (order.escrowStatus !== ESCROW_STATUS.IN_ESCROW) {
      throw new Error(`Cannot dispute order in status ${order.escrowStatus}.`);
    }

    const nowMs = getNowMs(state);
    if (nowMs < order.showTimeMs) {
      throw new Error('Gate-denial disputes open at showtime (T+0).');
    }
    if (nowMs > order.disputeDeadline) {
      throw new Error('Dispute window closed (past T+20 minutes after showtime).');
    }

    const cleanReason = String(reason || '').trim();
    const cleanProofUrl = String(proofUrl || '').trim();
    if (!cleanReason) {
      throw new Error('A dispute reason is required.');
    }
    if (!cleanProofUrl) {
      throw new Error('Gate proof (photo/video URL) is required.');
    }

    assertEscrowTransition(order.escrowStatus, ESCROW_STATUS.DISPUTED);
    order.escrowStatus = ESCROW_STATUS.DISPUTED;

    const disputeId = `DSP-${Math.floor(10000 + Math.random() * 90000)}`;
    const dispute = {
      id: disputeId,
      orderId,
      buyerId: order.buyerId,
      sellerId: order.sellerId,
      reason: cleanReason,
      proofUrl: cleanProofUrl,
      status: 'OPEN',
      cashfreeRefundId: null,
      createdAt: nowMs
    };

    state.disputes.set(disputeId, dispute);
    state.auditLogs.push({ type: 'DISPUTE_SUBMITTED_PAYOUT_FROZEN', disputeId, orderId, at: nowMs });

    return { order: { ...order }, dispute: { ...dispute } };
  }

  function executeCashfreeRefund(state, disputeId) {
    const dispute = state.disputes.get(disputeId);
    if (!dispute) {
      throw new Error('Dispute not found.');
    }
    const order = state.orders.get(dispute.orderId);
    if (!order) {
      throw new Error('Order not found.');
    }

    assertEscrowTransition(order.escrowStatus, ESCROW_STATUS.REFUNDED);
    const nowMs = getNowMs(state);
    order.escrowStatus = ESCROW_STATUS.REFUNDED;
    order.platformFee = 0;
    dispute.status = 'REFUNDED';
    dispute.cashfreeRefundId = `CF_REF_${Math.floor(100000 + Math.random() * 900000)}`;
    dispute.refundedAt = nowMs;

    state.auditLogs.push({ type: 'ORDER_REFUNDED', orderId: order.id, disputeId, refundId: dispute.cashfreeRefundId, at: nowMs });
    return { order: { ...order }, dispute: { ...dispute } };
  }

  function runScheduledTick(state) {
    const nowMs = getNowMs(state);
    const expiredListingIds = [];
    const unlockedListingIds = [];
    const completedOrderIds = [];

    for (const listing of state.listings.values()) {
      if (listing.status === LISTING_STATUS.LOCKED && listing.lockExpiresAt && nowMs >= listing.lockExpiresAt) {
        assertListingTransition(listing.status, LISTING_STATUS.AVAILABLE);
        listing.status = LISTING_STATUS.AVAILABLE;
        listing.lockExpiresAt = null;
        listing.lockedBy = null;
        unlockedListingIds.push(listing.id);
        state.auditLogs.push({ type: 'LOCK_EXPIRED_REVERTED', listingId: listing.id, at: nowMs });
      }

      if (listing.status === LISTING_STATUS.AVAILABLE && nowMs >= listing.showTimeMs) {
        assertListingTransition(listing.status, LISTING_STATUS.EXPIRED);
        listing.status = LISTING_STATUS.EXPIRED;
        expiredListingIds.push(listing.id);
        state.auditLogs.push({ type: 'LISTING_AUTO_EXPIRED', listingId: listing.id, at: nowMs });
      }
    }

    for (const order of state.orders.values()) {
      if (order.escrowStatus !== ESCROW_STATUS.IN_ESCROW) continue;
      if (nowMs < order.payoutReleaseTime) continue;

      const seller = state.users.get(order.sellerId);
      if (!seller || !isValidUpiId(seller.upiId)) {
        state.auditLogs.push({ type: 'PAYOUT_SKIPPED_INVALID_UPI', orderId: order.id, at: nowMs });
        continue;
      }

      assertEscrowTransition(order.escrowStatus, ESCROW_STATUS.COMPLETED);
      order.escrowStatus = ESCROW_STATUS.COMPLETED;
      order.cashfreePayoutId = `CF_PAY_${Math.floor(100000 + Math.random() * 900000)}`;
      order.payoutCompletedAt = nowMs;
      completedOrderIds.push(order.id);

      state.auditLogs.push({
        type: 'ESCROW_PAYOUT_COMPLETED',
        orderId: order.id,
        sellerId: order.sellerId,
        upiId: seller.upiId,
        amount: order.sellerPayout,
        cashfreePayoutId: order.cashfreePayoutId,
        at: nowMs
      });
    }

    return { nowMs, unlockedListingIds, expiredListingIds, completedOrderIds };
  }

  return {
    MIN_ORIGINAL_PRICE,
    BUYER_DISCOUNT_PER_TICKET,
    PLATFORM_FEE_PER_TICKET,
    SELLER_DEDUCTION_PER_TICKET,
    LISTING_MIN_LEAD_MS,
    CHECKOUT_LOCK_MS,
    DISPUTE_WINDOW_MS,
    PAYOUT_DELAY_MS,
    LISTING_STATUS,
    ESCROW_STATUS,
    isValidUpiId,
    calculatePricing,
    createEngineState,
    getNowMs,
    setSimulatedTimeOffsetMs,
    advanceTimeToMs,
    upsertUser,
    createListing,
    getPublicListings,
    getProtectedListingSecret,
    initiateCheckoutLock,
    releaseCheckoutLock,
    confirmCashfreePaymentWebhook,
    submitGateDenialDispute,
    executeCashfreeRefund,
    runScheduledTick
  };
});
