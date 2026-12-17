'use strict';

/**
 * Pings the service's own public /health endpoint every 4 minutes when
 * PUBLIC_URL is configured, to help prevent idle sleep on free hosts.
 */

const axios = require('axios');
const { config, isHalted } = require('../config');

const EVERY_MS = 4 * 60 * 1000;

async function pingOnce() {
  if (!config.publicUrl || isHalted()) return;
  try {
    await axios.get(`${config.publicUrl}/health`, { timeout: 10000 });
  } catch (err) {
    console.warn('[keep-alive] ping failed:', err.message);
  }
}

function start() {
  if (!config.publicUrl) return null;
  const timer = setInterval(pingOnce, EVERY_MS);
  timer.unref();
  console.log(`[keep-alive] pinging ${config.publicUrl}/health every ${EVERY_MS / 60000}m`);
  return timer;
}

module.exports = { start, pingOnce };
