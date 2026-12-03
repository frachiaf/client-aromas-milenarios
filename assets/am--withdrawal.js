const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const BIAS_LIMIT = ALPHABET.length * Math.floor(256 / ALPHABET.length);

export const WITHDRAWAL_ALPHABET = ALPHABET;
export const WITHDRAWAL_CODE_KEY = 'am-withdrawal-code';
export const WITHDRAWAL_DRAFT_KEY = 'am-withdrawal-draft';

export function withdrawalDate(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Argentina/Buenos_Aires',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);
  const pick = (type) => parts.find((part) => part.type === type)?.value;
  const year = pick('year');
  const month = pick('month');
  const day = pick('day');
  if (!year || !month || !day) throw new Error('date');
  return `${year}${month}${day}`;
}

export function withdrawalSuffix(bytes) {
  let suffix = '';
  for (const byte of bytes) {
    if (suffix.length === 4) break;
    if (byte < BIAS_LIMIT) suffix += ALPHABET[byte % ALPHABET.length];
  }
  return suffix;
}

function randomBytes(size) {
  const bytes = new Uint8Array(size);
  crypto.getRandomValues(bytes);
  return bytes;
}

export function createWithdrawalCode(now = new Date(), fillRandom = randomBytes) {
  let suffix = '';
  for (let attempt = 0; attempt < 4 && suffix.length < 4; attempt += 1) {
    suffix += withdrawalSuffix(fillRandom(16));
  }
  if (suffix.length < 4) throw new Error('code');
  return `ARR-${withdrawalDate(now)}-${suffix.slice(0, 4)}`;
}

export function withdrawalMessage(fields, code) {
  return [
    'Tipo: Arrepentimiento',
    `Codigo de solicitud: ${code}`,
    `Nombre y apellido: ${fields.name || ''}`,
    `Email: ${fields.email || ''}`,
    `Telefono: ${fields.phone || ''}`,
    `Numero de pedido: ${fields.order || ''}`,
    `Productos a devolver: ${fields.products || ''}`,
    `Comentario: ${fields.comment || ''}`,
  ].join('\n');
}

function readFields(form) {
  const fields = {};
  form.querySelectorAll('[data-am-withdrawal-field]').forEach((field) => {
    fields[field.dataset.amWithdrawalField] = field.value.trim();
  });
  return fields;
}

function restoreDraft(form) {
  let draft = null;
  try {
    draft = JSON.parse(sessionStorage.getItem(WITHDRAWAL_DRAFT_KEY) || 'null');
  } catch {
    sessionStorage.removeItem(WITHDRAWAL_DRAFT_KEY);
    return;
  }
  if (!draft || typeof draft !== 'object') return;
  form.querySelectorAll('[data-am-withdrawal-field]').forEach((field) => {
    const value = draft[field.dataset.amWithdrawalField];
    if (typeof value === 'string' && value && !field.value) field.value = value;
  });
}

function showClientError(form) {
  const alert = form.querySelector('[data-am-withdrawal-client-error]');
  if (!alert) return;
  alert.hidden = false;
  alert.focus();
}

function showSuccess(root) {
  const panel = root.querySelector('[data-am-withdrawal-success]');
  if (!panel) return;
  const code = sessionStorage.getItem(WITHDRAWAL_CODE_KEY) || '';
  const slot = panel.querySelector('[data-am-withdrawal-code-value]');
  const line = panel.querySelector('[data-am-withdrawal-code-line]');
  const missing = panel.querySelector('[data-am-withdrawal-code-missing]');
  if (code && slot) {
    slot.textContent = code;
    if (line) line.hidden = false;
    if (missing) missing.hidden = true;
    sessionStorage.removeItem(WITHDRAWAL_DRAFT_KEY);
  } else if (missing) {
    missing.hidden = false;
  }
  panel.focus();
}

function bindFieldErrors(form) {
  const announcer = form.querySelector('[data-am-withdrawal-live]');
  let announceTimer = 0;
  let announcedField = null;
  const flagged = new WeakSet();
  const announced = new WeakSet();

  const linkError = (field, shown) => {
    const errorId = field.dataset.error;
    if (!errorId) return;
    const ids = (field.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) field.setAttribute('aria-describedby', ids.join(' '));
    else field.removeAttribute('aria-describedby');
  };

  const spokenText = (node) => {
    const copy = node.cloneNode(true);
    copy.querySelectorAll('[aria-hidden="true"]').forEach((hidden) => hidden.remove());
    return copy.textContent.replace(/\s+/g, ' ').trim();
  };

  const announceError = (field) => {
    if (!announcer || !field.dataset.error) return;
    const error = form.querySelector(`#${CSS.escape(field.dataset.error)}`);
    if (!error) return;
    const label = field.labels?.[0] ? `${spokenText(field.labels[0])}: ` : '';
    clearTimeout(announceTimer);
    announcer.textContent = '';
    announcedField = field;
    announceTimer = setTimeout(() => {
      announcer.textContent = label + spokenText(error);
    }, 500);
  };

  const syncAria = (field, announce = false) => {
    if (!field.matches?.('input, textarea') || field.type === 'hidden') return;
    const invalid = field.matches(':user-invalid');
    if (invalid) {
      if (announce && !announced.has(field)) {
        announceError(field);
        announced.add(field);
      }
      field.setAttribute('aria-invalid', 'true');
      linkError(field, true);
      flagged.add(field);
      return;
    }
    if (flagged.has(field) || field.getAttribute('aria-invalid') !== 'true') {
      field.setAttribute('aria-invalid', 'false');
      linkError(field, false);
      flagged.delete(field);
      announced.delete(field);
      if (announcedField === field) {
        clearTimeout(announceTimer);
        if (announcer) announcer.textContent = '';
      }
    }
  };

  form.querySelectorAll('input, textarea').forEach((field) => {
    if (field.type === 'hidden') return;
    if (!field.hasAttribute('aria-invalid')) field.setAttribute('aria-invalid', 'false');
  });

  form.addEventListener('blur', (event) => syncAria(event.target, true), true);
  form.addEventListener('input', (event) => {
    if (event.target?.hasAttribute?.('aria-invalid')) syncAria(event.target);
  });
  form.addEventListener('invalid', (event) => {
    const field = event.target;
    if (!field.matches?.('input, textarea') || field.type === 'hidden') return;
    announced.add(field);
    field.setAttribute('aria-invalid', 'true');
    linkError(field, true);
    flagged.add(field);
  }, true);
}

function onSubmit(event) {
  const form = event.currentTarget;
  const codeInput = form.querySelector('[data-am-withdrawal-code]');
  const bodyInput = form.querySelector('[data-am-withdrawal-body]');
  const clientError = form.querySelector('[data-am-withdrawal-client-error]');
  if (clientError) clientError.hidden = true;
  try {
    const code = createWithdrawalCode();
    const fields = readFields(form);
    sessionStorage.setItem(WITHDRAWAL_CODE_KEY, code);
    sessionStorage.setItem(WITHDRAWAL_DRAFT_KEY, JSON.stringify(fields));
    if (codeInput) codeInput.value = code;
    if (bodyInput) bodyInput.value = withdrawalMessage(fields, code);
    const button = form.querySelector('[type="submit"]');
    if (button) button.disabled = true;
  } catch {
    event.preventDefault();
    if (codeInput) codeInput.value = '';
    showClientError(form);
  }
}

function bindWithdrawal(root) {
  if (!(root instanceof Element) || root.dataset.amWithdrawalBound === 'true') return;
  root.dataset.amWithdrawalBound = 'true';
  showSuccess(root);
  const form = root.querySelector('form');
  if (!form) return;
  form.setAttribute('data-am-withdrawal-form', '');
  const title = root.querySelector('.am-withdrawal__title');
  if (title?.id && !form.hasAttribute('aria-labelledby')) form.setAttribute('aria-labelledby', title.id);
  restoreDraft(form);
  bindFieldErrors(form);
  form.addEventListener('submit', onSubmit);
}

let watching = false;

export function initWithdrawal(root = document) {
  const nodes = [];
  if (root instanceof Document) nodes.push(...root.querySelectorAll('[data-am-withdrawal]'));
  else if (root?.matches?.('[data-am-withdrawal]')) nodes.push(root);
  else if (root?.querySelectorAll) nodes.push(...root.querySelectorAll('[data-am-withdrawal]'));
  nodes.forEach(bindWithdrawal);
  if (watching || typeof document === 'undefined' || !document.body) return;
  watching = true;
  const observer = new MutationObserver((records) => {
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (!(node instanceof Element)) continue;
        if (node.matches('[data-am-withdrawal]')) bindWithdrawal(node);
        node.querySelectorAll('[data-am-withdrawal]').forEach(bindWithdrawal);
      }
    }
  });
  observer.observe(document.body, { childList: true, subtree: true });
}
