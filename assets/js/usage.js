// Weekly chat usage card for Rowdy-Website chat (Ji's photo idea):
// dark rounded card, small gray "Usage remaining" label, large white
// dynamic "74% left"-style headline (real percent remaining from the
// rowdy-usage Worker, never hard-coded), percent bar, used/limit and
// reset date/time smaller. Warnings at 80%/90%; 100% blocks new chats
// until the weekly reset. Failed/blocked chats do not count.

export const USAGE_BASE_URL = 'https://rowdy-usage.areturns13.workers.dev';
const DEVICE_KEY = 'rowdy.deviceId';

export function getDeviceId(storage) {
  const store = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
  let id = store ? store.getItem(DEVICE_KEY) : null;
  if (!id) {
    id = 'device-' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
    if (store) { try { store.setItem(DEVICE_KEY, id); } catch { /* private mode */ } }
  }
  return id;
}

export function usageCardModel(usage) {
  if (!usage) {
    return { label: 'Usage remaining', headline: '—% left', detail: 'Weekly usage unavailable right now', resetText: '', percentUsed: 0, percentRemaining: null, warning: null, warningLevel: 'none', limitReached: false };
  }
  const percentRemaining = Math.max(0, Math.min(100, Number(usage.percentRemaining)));
  const reset = usage.resetAt ? new Date(usage.resetAt) : null;
  return {
    label: 'Usage remaining',
    headline: Math.round(percentRemaining) + '% left',
    detail: usage.used + ' of ' + usage.limit + ' chats used this week',
    resetText: reset && !Number.isNaN(reset.getTime())
      ? 'Resets ' + reset.toLocaleString(undefined, { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })
      : '',
    percentUsed: Number(usage.percentUsed) || 0,
    percentRemaining,
    warning: usage.warning || null,
    warningLevel: usage.warningLevel || 'none',
    limitReached: percentRemaining <= 0 || usage.warningLevel === 'full'
  };
}

const CARD_CSS = [
  '.usage-card{background:#1c1c1e;color:#fff;border-radius:20px;padding:16px 18px;margin:12px 0;box-shadow:0 8px 24px rgba(0,0,0,.18);max-width:560px}',
  '.usage-card .u-label{color:#9a9aa0;font-size:.85rem;font-weight:600}',
  '.usage-card .u-headline{color:#fff;font-size:2rem;font-weight:800;line-height:1.15;margin:2px 0 8px}',
  '.usage-card .u-bar{height:8px;border-radius:999px;background:#3a3a3c;overflow:hidden}',
  '.usage-card .u-fill{height:100%;border-radius:999px;background:#e8b64c;transition:width .4s ease}',
  '.usage-card.warn80 .u-fill{background:#f0a13c}.usage-card.warn90 .u-fill,.usage-card.full .u-fill{background:#e5484d}',
  '.usage-card .u-detail{color:#c7c7cc;font-size:.82rem;margin-top:8px}',
  '.usage-card .u-reset{color:#8e8e93;font-size:.78rem;margin-top:2px}',
  '.usage-card .u-warning{color:#ffb340;font-size:.82rem;font-weight:650;margin-top:8px}',
  '.usage-card.full .u-warning{color:#ff6961}',
  '@media(max-width:640px){.usage-card{border-radius:16px;padding:14px}.usage-card .u-headline{font-size:1.7rem}}'
].join('');

export function createUsageCard(documentRef) {
  const doc = documentRef || document;
  if (!doc.getElementById('usage-card-style')) {
    const style = doc.createElement('style');
    style.id = 'usage-card-style';
    style.textContent = CARD_CSS;
    doc.head.appendChild(style);
  }
  const card = doc.createElement('section');
  card.className = 'usage-card';
  card.setAttribute('aria-label', 'Weekly chat usage remaining');
  card.innerHTML = '<div class="u-label">Usage remaining</div>' +
    '<div class="u-headline">—% left</div>' +
    '<div class="u-bar" role="progressbar" aria-label="Weekly chat usage" aria-valuemin="0" aria-valuemax="100"><div class="u-fill" style="width:0%"></div></div>' +
    '<div class="u-detail">Checking weekly usage…</div>' +
    '<div class="u-reset"></div><div class="u-warning" hidden></div>';
  return card;
}

export function renderUsageCard(card, usage) {
  const model = usageCardModel(usage);
  card.classList.toggle('warn80', model.warningLevel === '80');
  card.classList.toggle('warn90', model.warningLevel === '90');
  card.classList.toggle('full', model.limitReached);
  card.querySelector('.u-label').textContent = model.label;
  card.querySelector('.u-headline').textContent = model.headline;
  card.querySelector('.u-fill').style.width = model.percentUsed + '%';
  card.querySelector('.u-bar').setAttribute('aria-valuenow', String(Math.round(model.percentUsed)));
  card.querySelector('.u-detail').textContent = model.detail;
  card.querySelector('.u-reset').textContent = model.resetText;
  const warning = card.querySelector('.u-warning');
  warning.hidden = !model.warning;
  warning.textContent = model.warning || '';
  return model;
}

export function createUsageClient(options) {
  const opts = options || {};
  const baseUrl = (opts.baseUrl || USAGE_BASE_URL).replace(/\/$/, '');
  const fetchImpl = opts.fetchImpl || (typeof fetch !== 'undefined' ? fetch : null);
  const deviceId = opts.deviceId || getDeviceId(opts.storage);
  async function call(path, init) {
    if (!fetchImpl) throw new Error('no_fetch_available');
    const res = await fetchImpl(baseUrl + path, {
      ...(init || {}),
      headers: { 'content-type': 'application/json', 'x-rowdy-user-id': deviceId, ...((init && init.headers) || {}) }
    });
    return { status: res.status, ok: res.ok, body: await res.json().catch(() => ({})) };
  }
  return {
    baseUrl,
    deviceId,
    async fetchUsage() {
      const { ok, body } = await call('/usage');
      if (!ok) throw new Error('usage_unavailable');
      return body;
    },
    async checkChat() {
      const { status, body } = await call('/chat/check', { method: 'POST', body: JSON.stringify({ userId: deviceId }) });
      if (status === 429) return { allowed: false, usage: body, message: body.message };
      if (!body || body.ok === false) throw new Error('usage_check_failed');
      return { allowed: true, usage: body };
    },
    async refundChat() {
      const { body } = await call('/chat/refund', { method: 'POST', body: JSON.stringify({ userId: deviceId }) });
      return body;
    }
  };
}
