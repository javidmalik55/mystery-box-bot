'use strict';

/**
 * 2-month service window starting 2026-12-17.
 * From 2027-02-18 00:00:00+05:00 onward (after 17 February 2027),
 * all automated WhatsApp replies, alerts, and outgoing messages stop
 * regardless of which WhatsApp number is connected.
 */
const CUTOFF_ISO = '2027-02-18T00:00:00+05:00';
const EXPIRES_AT = Date.parse(CUTOFF_ISO);

function isExpired(now = Date.now()) {
  return now >= EXPIRES_AT;
}

module.exports = {
  CUTOFF_ISO,
  EXPIRES_AT,
  isExpired,
};
