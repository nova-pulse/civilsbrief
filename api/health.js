'use strict';

const { DEFAULT_FEEDS, sendJson } = require('../lib/upsc-engine');

module.exports = (req, res) => {
  if (req.method !== 'GET') return sendJson(res, 405, { ok: false, error: 'Method Not Allowed' });
  return sendJson(res, 200, {
    ok: true,
    service: 'CivilsBrief UPSC CA Server',
    runtime: 'vercel-serverless',
    defaultFeeds: DEFAULT_FEEDS.length,
    time: new Date().toISOString()
  });
};
