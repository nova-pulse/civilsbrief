'use strict';

const { discoverFeeds, parseRequestBody, sendJson } = require('../lib/upsc-engine');

module.exports = async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'POST') {
    return sendJson(res, 405, { ok: false, error: 'Method Not Allowed' });
  }
  try {
    const urlObj = new URL(req.url || '/api/discover', 'http://localhost');
    const force = urlObj.searchParams.get('force') === '1';
    const body = req.method === 'POST' ? await parseRequestBody(req) : {};
    const payload = await discoverFeeds({ customFeeds: body.customFeeds || [], force });
    return sendJson(res, 200, payload);
  } catch (err) {
    return sendJson(res, err.statusCode || 500, { ok: false, error: err.message });
  }
};
