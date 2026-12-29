'use strict';

const { synthesizeCustomBrief, parseRequestBody, sendJson } = require('../lib/upsc-engine');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return sendJson(res, 405, { ok: false, error: 'Method Not Allowed' });
  try {
    const body = await parseRequestBody(req);
    const brief = synthesizeCustomBrief(body);
    return sendJson(res, 200, { ok: true, brief });
  } catch (err) {
    return sendJson(res, err.statusCode || 500, { ok: false, error: err.message });
  }
};
