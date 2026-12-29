'use strict';

const https = require('https');
const { parseRequestBody, sendJson } = require('../lib/upsc-engine');

function callGemini(apiKey, prompt) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.3,
        responseMimeType: 'application/json'
      }
    });
    const req = https.request(
      {
        hostname: 'generativelanguage.googleapis.com',
        path: `/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) },
        timeout: 25000
      },
      (res) => {
        let data = '';
        res.on('data', (c) => (data += c));
        res.on('end', () => {
          if (res.statusCode !== 200) {
            return reject(new Error(`Gemini API HTTP ${res.statusCode}`));
          }
          try {
            const parsed = JSON.parse(data);
            const text = parsed.candidates?.[0]?.content?.parts?.[0]?.text || '';
            resolve(JSON.parse(text));
          } catch (e) {
            reject(new Error('Failed to parse AI structured response'));
          }
        });
      }
    );
    req.on('timeout', () => { req.destroy(); reject(new Error('AI request timed out')); });
    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') return sendJson(res, 405, { ok: false, error: 'Method Not Allowed' });
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return sendJson(res, 200, {
      ok: false,
      needsKey: true,
      error: 'Add GEMINI_API_KEY in Vercel Environment Variables to enable 1-click AI deep analysis, or paste article notes in the Custom Analyzer.'
    });
  }

  try {
    const { title, context, subject } = await parseRequestBody(req);
    if (!title || String(title).trim().length < 8) {
      return sendJson(res, 400, { ok: false, error: 'Headline is required.' });
    }
    const prompt = `You are a senior UPSC Civil Services mentor. Write a sharp, factual, zero-filler exam note on the following ${subject || 'current affairs'} topic/editorial:
Headline: ${String(title).trim()}
Context: ${String(context || '').trim()}

Return ONLY valid JSON with these exact keys:
{
  "whatsGoingOn": "2-3 sentences explaining concretely what is happening right now",
  "whyHappening": ["3-4 crisp root causes"],
  "challenges": ["3-4 specific governance/structural/technical challenges"],
  "govtShouldDo": ["4 concrete actionable policy/way-forward steps the government should take"],
  "prelimsTraps": [{"trap": "wrong UPSC-style statement", "reality": "correct factual correction"}],
  "yearTimeline": [{"period": "YYYY", "event": "milestone"}],
  "mnemonic": "short recall hook",
  "mainsQuestion": "150/250-word UPSC Mains question",
  "answerStructure": "Intro -> Body -> Way Forward",
  "staticTopic": "static syllabus chapter title",
  "staticSummary": "concise textbook concept explanation",
  "staticKeyPoints": ["3-4 core static points"],
  "referenceBooks": "standard NCERT/reference book"
}`;
    const result = await callGemini(apiKey, prompt);
    return sendJson(res, 200, { ok: true, analysis: result });
  } catch (err) {
    return sendJson(res, 500, { ok: false, error: err.message });
  }
};
