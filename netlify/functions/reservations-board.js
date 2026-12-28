// Reservations board backend (reservations-board.html).
// GET: returns one day's rows out of Netlify Forms — the same store the
// "reservation" form already writes to — plus that day's sign-off state.
// Only the display fields leave here (short name, phone, time, location code,
// party size, plus the opaque submission id). Email and notes never leave.
//   ?loc=jc|ew|ed|edi   optional location filter (default: all)
//   ?date=YYYY-MM-DD    optional day in America/New_York (default: today)
// POST: records sign-off/dismiss state for one reservation in Netlify Blobs
// (day-keyed, so state naturally scopes to the day being viewed).
//   body: { date?, submissionId, done?, dismissed? } (date defaults to today)
// Requires NETLIFY_ACCESS_TOKEN (a Personal Access Token from Netlify
// User settings > Applications, no special scope needed beyond your own
// account access) set in Site configuration > Environment variables.
const { getStore } = require('@netlify/blobs');

const SITE_ID = '6c80951b-e8d1-4101-a9b3-02544170e304';
const FORM_NAMES = ['reservation', 'staff-reservation'];
const SUBMISSION_PAGES = 10; // scans the ~1,000 most recently created submissions
const NY_TZ = 'America/New_York';
const SIGNOFF_STORE = 'reservation-signoffs';
const SIGNOFF_PREFIX = 'signoffs-';

function todayInNY() {
  return new Date().toLocaleDateString('en-CA', { timeZone: NY_TZ }); // YYYY-MM-DD
}

function validDateParam(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return null;
  const parts = value.split('-').map(Number);
  const dt = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
  if (dt.getUTCFullYear() !== parts[0] || dt.getUTCMonth() !== parts[1] - 1 || dt.getUTCDate() !== parts[2]) {
    return null;
  }
  return value;
}

function displayName(first, last) {
  const f = (first || '').trim();
  const l = (last || '').trim();
  if (!f && !l) return '—';
  const firstName = f ? (f[0].toUpperCase() + f.slice(1)).slice(0, 20) : '';
  const l3 = l.slice(0, 3);
  const l3cap = l3 ? l3[0].toUpperCase() + l3.slice(1).toLowerCase() : '';
  return [firstName, l3cap].filter(Boolean).join(' ');
}

// The website form accepts any phone format: 10-digit US numbers are tidied up,
// anything else is shown as the guest typed it.
function displayPhone(value) {
  const digits = String(value || '').replace(/\D/g, '').replace(/^1/, '');
  if (digits.length !== 10) return String(value || '').trim().slice(0, 24);
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

function locationCode(location) {
  const value = (location || '').trim().toLowerCase();
  if (value === 'jersey city' || value === 'jc') return 'JC';
  if (value === 'east windsor' || value === 'ew') return 'EW';
  if (value === 'edison' || value === 'edi' || value === 'ed') return 'EDI';
  return '—';
}

// "7:00 PM" -> minutes since midnight, for sorting
function timeToMinutes(t) {
  const m = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec((t || '').trim());
  if (!m) return 9999;
  let h = parseInt(m[1], 10) % 12;
  if (/pm/i.test(m[3])) h += 12;
  return h * 60 + parseInt(m[2], 10);
}

function signoffStore(token) {
  return getStore({ name: SIGNOFF_STORE, siteID: SITE_ID, token });
}

async function loadSignoffs(date, token) {
  try {
    return (await signoffStore(token).get(`${SIGNOFF_PREFIX}${date}`, { type: 'json' })) || {};
  } catch (err) {
    console.error(`[ReservationsBoard] signoff read failed: ${err.message}`);
    return {};
  }
}

exports.handler = async (event) => {
  const token = process.env.NETLIFY_ACCESS_TOKEN;
  if (!token) {
    console.error('[ReservationsBoard] NETLIFY_ACCESS_TOKEN not set');
    return { statusCode: 500, body: JSON.stringify({ error: 'Not configured' }) };
  }

  if (event.httpMethod === 'POST') {
    let body = {};
    try {
      body = JSON.parse(event.body || '{}');
    } catch (err) {
      return { statusCode: 400, body: JSON.stringify({ error: 'Invalid JSON' }) };
    }
    const date = validDateParam(body.date) || todayInNY();
    const submissionId = String(body.submissionId || '');
    if (!submissionId) {
      return { statusCode: 400, body: JSON.stringify({ error: 'submissionId required' }) };
    }
    let entry;
    try {
      const key = `${SIGNOFF_PREFIX}${date}`;
      const state = (await signoffStore(token).get(key, { type: 'json' })) || {};
      const prev = state[submissionId] || {};
      entry = {
        done: typeof body.done === 'boolean' ? body.done : prev.done === true,
        dismissed: typeof body.dismissed === 'boolean' ? body.dismissed : prev.dismissed === true,
        at: new Date().toISOString(),
      };
      state[submissionId] = entry;
      await signoffStore(token).setJSON(key, state);
    } catch (err) {
      console.error(`[ReservationsBoard] signoff write failed: ${err.message}`);
      return { statusCode: 502, body: JSON.stringify({ error: 'Failed to save state' }) };
    }
    return { statusCode: 200, body: JSON.stringify({ ok: true, entry }) };
  }

  if (event.httpMethod !== 'GET') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  const params = event.queryStringParameters || {};
  const locParam = (params.loc || '').toLowerCase();
  const locationFilter = locParam === 'jc'
    ? 'Jersey City'
    : locParam === 'ew'
      ? 'East Windsor'
      : (locParam === 'edi' || locParam === 'ed')
        ? 'Edison'
        : null;
  const date = validDateParam(params.date) || todayInNY();

  const authHeaders = { Authorization: `Bearer ${token}` };

  try {
    const formsRes = await fetch(`https://api.netlify.com/api/v1/sites/${SITE_ID}/forms`, { headers: authHeaders });
    if (!formsRes.ok) throw new Error(`list forms failed (${formsRes.status})`);
    const forms = await formsRes.json();
    const reservationForms = FORM_NAMES
      .map((name) => forms.find((form) => form.name === name))
      .filter(Boolean);
    if (!reservationForms.some((form) => form.name === 'reservation')) {
      throw new Error('form "reservation" not found');
    }

    let submissions = [];
    for (const form of reservationForms) {
      for (let page = 1; page <= SUBMISSION_PAGES; page++) {
        const res = await fetch(
          `https://api.netlify.com/api/v1/forms/${form.id}/submissions?per_page=100&page=${page}`,
          { headers: authHeaders }
        );
        if (!res.ok) throw new Error(`list ${form.name} submissions failed (${res.status})`);
        const batch = await res.json();
        submissions = submissions.concat(batch.map((submission) => ({
          ...submission,
          sourceFormName: form.name,
        })));
        if (batch.length < 100) break;
      }
    }

    const signoffs = await loadSignoffs(date, token);

    const rows = submissions
      .filter((s) => s.data && s.data.date === date)
      .filter((s) => !locationFilter || s.data.location === locationFilter)
      .map((s) => {
        const marks = signoffs[s.id] || {};
        return {
          id: s.id,
          time: s.data.time || '',
          location: locationCode(s.data.location),
          name: displayName(s.data.first_name, s.data.last_name),
          // "10+ guests (call us)" is customer wording; reception just needs "10+".
          party: String(s.data.party_size || '').replace(/^10\+.*$/, '10+'),
          phone: displayPhone(s.data.phone),
          staffAdded: s.sourceFormName === 'staff-reservation',
          done: marks.done === true,
          dismissed: marks.dismissed === true,
          minutes: timeToMinutes(s.data.time),
        };
      })
      .sort((a, b) => a.minutes - b.minutes)
      .map(({ minutes, ...rest }) => rest);

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
      body: JSON.stringify({ date, location: locationFilter || 'All Locations', reservations: rows }),
    };
  } catch (err) {
    console.error(`[ReservationsBoard] ${err.message}`);
    return { statusCode: 502, body: JSON.stringify({ error: 'Failed to load reservations' }) };
  }
};
