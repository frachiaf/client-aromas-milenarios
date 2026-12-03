import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { pathToFileURL, fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const candidates = [process.env.LIQUIDJS_PATH, 'liquidjs', '/tmp/am-liquidjs/node_modules/liquidjs',
  path.join(process.env.APPDATA || '', 'npm/node_modules/@shopify/theme/node_modules/liquidjs'),
  path.join(path.dirname(process.execPath), 'node_modules/@shopify/cli/node_modules/liquidjs')].filter(Boolean);
let Liquid;
for (const candidate of candidates) {
  try { ({ Liquid } = require(candidate)); break; } catch {}
}
assert.ok(Liquid, 'Install liquidjs or set LIQUIDJS_PATH.');

const {
  createWithdrawalCode,
  withdrawalDate,
  withdrawalSuffix,
  withdrawalMessage,
  WITHDRAWAL_ALPHABET,
  WITHDRAWAL_CODE_KEY,
} = await import(pathToFileURL(path.join(root, 'assets/am--withdrawal.js')).href);

const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const json = (text) => JSON.parse(text.replace(/\/\*[\s\S]*?\*\//g, ''));
const translations = json(read('locales/es.json'));
const clean = (text) => text.replace(/{%-?\s*(doc|stylesheet|schema|javascript)\s*-?%}[\s\S]*?{%-?\s*end\1\s*-?%}/g, '');
const css = (file) => [...read(file).matchAll(/{% stylesheet %}([\s\S]*?){% endstylesheet %}/g)].map((match) => match[1]).join('\n');
let checks = 0;
const check = async (name, run) => { await run(); checks += 1; console.log('PASS', name); };

await check('the code uses the Argentina date and unambiguous characters', () => {
  assert.equal(withdrawalDate(new Date('2026-03-15T02:30:00.000Z')), '20260314');
  assert.equal(withdrawalDate(new Date('2026-03-15T03:00:00.000Z')), '20260315');
  assert.equal(WITHDRAWAL_ALPHABET.includes('0'), false);
  assert.equal(WITHDRAWAL_ALPHABET.includes('O'), false);
  assert.equal(WITHDRAWAL_ALPHABET.includes('1'), false);
  assert.equal(WITHDRAWAL_ALPHABET.includes('I'), false);
  assert.equal(WITHDRAWAL_ALPHABET.includes('L'), false);
  const bytes = Uint8Array.from([0, 31, 248, 249, 2, 3]);
  assert.equal(withdrawalSuffix(bytes), 'AACD');
  const code = createWithdrawalCode(new Date('2026-03-15T03:00:00.000Z'), () => bytes);
  assert.equal(code, 'ARR-20260315-AACD');
  assert.match(code, /^ARR-\d{8}-[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{4}$/);
  assert.throws(() => createWithdrawalCode(new Date(), () => Uint8Array.from([255, 255, 255, 255])));
});

await check('the email summary carries the code and the request fields', () => {
  const message = withdrawalMessage({
    name: 'Ana Pérez', email: 'ana@example.com', phone: '', order: '1001', products: 'Vela', comment: 'Quiero cancelar',
  }, 'ARR-20260315-AACD');
  assert.match(message, /Tipo: Arrepentimiento/);
  assert.match(message, /Codigo de solicitud: ARR-20260315-AACD/);
  assert.match(message, /Numero de pedido: 1001/);
  assert.match(message, /Comentario: Quiero cancelar/);
  assert.equal(WITHDRAWAL_CODE_KEY, 'am-withdrawal-code');
});

const engine = new Liquid({ root: path.join(root, 'snippets'), extname: '.liquid', strictFilters: false, strictVariables: false });
for (const name of ['doc', 'stylesheet', 'schema', 'javascript']) {
  engine.registerTag(name, { parse(_, tokens) { while (tokens.length && tokens.shift().name !== `end${name}`) {} }, render() { return ''; } });
}
engine.registerTag('form', {
  parse(token, tokens) {
    this.args = token.args;
    this.templates = [];
    const stream = this.liquid.parser.parseStream(tokens)
      .on('tag:endform', () => stream.stop())
      .on('template', (template) => this.templates.push(template));
    stream.start();
  },
  *render(context) {
    const idName = this.args.match(/\bid:\s*([\w.]+)/)?.[1];
    const className = this.args.match(/\bclass:\s*'([^']+)'/)?.[1] || '';
    const id = idName ? context.get(idName.split('.')) : '';
    const inner = yield this.liquid.renderer.renderTemplates(this.templates, context);
    return `<form method="post" action="/contact" id="${id}" class="${className}" data-am-withdrawal-form>${inner}</form>`;
  },
});
engine.registerFilter('t', (key) => key.split('.').reduce((value, part) => value?.[part], translations) || key);
engine.registerFilter('escape', (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char])));
engine.registerTag('content_for', { parse() {}, render(context) { return context.get(['fixtureBlocks']) || ''; } });
engine.registerFilter('asset_url', (name) => `/assets/${name}`);
const render = (file, context) => engine.parseAndRender(clean(read(file)), context, { globals: context });

const intro = translations.am_withdrawal.intro;
const sectionSettings = {
  color_scheme: 'scheme-1',
  intro: `<p>${intro}</p>`,
  'padding-block-start': 40,
  'padding-block-end': 64,
  'padding-inline-start': 0,
  'padding-inline-end': 0,
};
const sectionContext = (form, settings = sectionSettings) => ({
  section: { id: 'arrepentimiento', settings, shopify_attributes: '' },
  page: { title: 'Botón de arrepentimiento' },
  form,
});

const emptyForm = { 'posted_successfully?': false, errors: null };
const formHtml = await render('sections/am--withdrawal-form.liquid', sectionContext(emptyForm));

await check('the form collects the request without an account and names the contact fields', () => {
  assert.match(formHtml, /Botón de arrepentimiento/);
  assert.match(formHtml, /10 días corridos/);
  assert.match(formHtml, /lo que ocurra último/);
  assert.match(formHtml, /name="contact\[name\]"/);
  assert.match(formHtml, /name="contact\[email\]"/);
  assert.match(formHtml, /name="contact\[phone\]"/);
  assert.match(formHtml, /name="contact\[Numero de pedido\]"/);
  assert.match(formHtml, /name="contact\[Productos a devolver\]"/);
  assert.match(formHtml, /name="contact\[Comentario\]"/);
  assert.match(formHtml, /name="contact\[Codigo de solicitud\]"/);
  assert.match(formHtml, /name="contact\[Tipo\]" value="Arrepentimiento"/);
  assert.match(formHtml, /name="contact\[body\]"/);
  assert.match(formHtml, /Nombre y apellido/);
  assert.match(formHtml, /Enviar solicitud/);
  assert.equal((formHtml.match(/required/g) || []).length >= 3, true);
  assert.doesNotMatch(formHtml.match(/name="contact\[phone\]"[\s\S]*?>/)[0], /required/);
  assert.match(formHtml, /autocomplete="name"/);
  assert.match(formHtml, /autocomplete="email"/);
  assert.match(formHtml, /@theme\/am-withdrawal/);
  assert.doesNotMatch(formHtml, /customer_login|account\/login/);
});

await check('a blank introduction falls back to the translated explanation', async () => {
  const blank = await render('sections/am--withdrawal-form.liquid', sectionContext(emptyForm, { ...sectionSettings, intro: '' }));
  assert.match(blank, /No hace falta que te registres/);
});

await check('a server error is announced and a successful post reserves the code slot', async () => {
  const errors = ['email'];
  errors.translated_fields = { email: 'email' };
  errors.messages = { email: 'es inválido' };
  const invalid = await render('sections/am--withdrawal-form.liquid', sectionContext({ 'posted_successfully?': false, errors, email: 'ana@example.com', name: 'Ana' }));
  assert.match(invalid, /No pudimos enviar la solicitud/);
  assert.match(invalid, /es inválido/);
  assert.match(invalid, /role="alert"/);
  assert.match(invalid, /aria-invalid="true"/);
  const success = await render('sections/am--withdrawal-form.liquid', sectionContext({ 'posted_successfully?': true }));
  assert.match(success, /Recibimos tu solicitud de arrepentimiento/);
  assert.match(success, /dentro de las 24 horas/);
  assert.match(success, /data-am-withdrawal-code-value/);
  assert.match(success, /data-am-withdrawal-code-missing/);
  assert.doesNotMatch(success, /type="submit"/);
});

const schemaDefaults = Object.fromEntries(json(read('config/settings_schema.json')).flatMap((group) => group.settings || []).filter((setting) => setting.id).map((setting) => [setting.id, setting.default]));

await check('theme settings default to the exact legal link', () => {
  assert.equal(schemaDefaults.am_withdrawal_enabled, true);
  assert.equal(schemaDefaults.am_withdrawal_label, 'BOTÓN DE ARREPENTIMIENTO');
  assert.equal(schemaDefaults.am_withdrawal_url, '/pages/arrepentimiento');
  const template = json(read('templates/page.arrepentimiento.json'));
  assert.equal(template.sections.arrepentimiento.type, 'am--withdrawal-form');
  assert.doesNotMatch(read('sections/footer.liquid'), /am--withdrawal-link/);
  assert.equal((read('blocks/footer-policy-list.liquid').match(/render 'am--withdrawal-link'/g) || []).length, 1);
  assert.doesNotMatch(read('sections/footer-utilities.liquid'), /am--withdrawal-link/);
  assert.doesNotMatch(read('layout/theme.liquid'), /am--withdrawal-link/);
  assert.match(read('locales/es.schema.json'), /barra inferior del footer/);
});

async function linkHtml(settings) {
  return render('snippets/am--withdrawal-link.liquid', { settings });
}

await check('the footer link falls back when the label or URL is empty or unsafe', async () => {
  const defaults = await linkHtml(schemaDefaults);
  assert.match(defaults, />\s*BOTÓN DE ARREPENTIMIENTO\s*</);
  assert.match(defaults, /custom-typography custom-font-size/);
  assert.match(defaults, /--font-size: 0\.75rem/);
  assert.match(defaults, /--line-height: var\(--line-height--body\)/);
  assert.match(defaults, /--letter-spacing: var\(--letter-spacing--body\)/);
  assert.doesNotMatch(defaults, /am-withdrawal-link-bar|class="am-withdrawal-link"/);
  assert.match(defaults, /href="\/pages\/arrepentimiento"/);
  assert.equal((await linkHtml({ ...schemaDefaults, am_withdrawal_enabled: false })).trim(), '');
  const custom = await linkHtml({ ...schemaDefaults, am_withdrawal_label: 'BOTÓN DE ARREPENTIMIENTO', am_withdrawal_url: 'https://example.com/arrepentimiento' });
  assert.match(custom, /href="https:\/\/example\.com\/arrepentimiento"/);
  for (const url of ['', 'javascript:alert(1)', '//evil.example', 'data:text/html,hi']) {
    const html = await linkHtml({ ...schemaDefaults, am_withdrawal_url: url });
    assert.match(html, /href="\/pages\/arrepentimiento"/, url || 'blank');
  }
  const blankLabel = await linkHtml({ ...schemaDefaults, am_withdrawal_label: '   ' });
  assert.match(blankLabel, />\s*BOTÓN DE ARREPENTIMIENTO\s*</);
});

const policyContext = {
  settings: schemaDefaults,
  block: { settings: { font_size: '0.75rem', case: 'none' }, shopify_attributes: '' },
  shop: { policies: [{ title: 'Privacidad', url: '/policies/privacy-policy' }] },
};
const legalHtml = await render('blocks/footer-policy-list.liquid', policyContext);
await check('the utilities bar keeps the link beside the policy trigger', async () => {
  assert.match(legalHtml, /class="footer-utilities__legal"/);
  assert.match(legalHtml, /policy-list-trigger/);
  assert.match(legalHtml, /data-am-withdrawal-link/);
  assert.ok(legalHtml.indexOf('policy-list-trigger') < legalHtml.indexOf('data-am-withdrawal-link'));
  const hidden = await render('blocks/footer-policy-list.liquid', { ...policyContext, settings: { ...schemaDefaults, am_withdrawal_enabled: false } });
  assert.match(hidden, /policy-list-trigger/);
  assert.doesNotMatch(hidden, /data-am-withdrawal-link/);
  const alone = await render('blocks/footer-policy-list.liquid', { ...policyContext, shop: { policies: [] } });
  assert.match(alone, /data-am-withdrawal-link/);
  assert.doesNotMatch(alone, /policy-list-trigger/);
  const withPolicy = await render('sections/footer-utilities.liquid', {
    settings: schemaDefaults,
    section: { blocks: [{ type: 'footer-copyright' }, { type: 'footer-policy-list' }, { type: 'social-links' }], settings: {} },
    fixtureBlocks: `<div class="copyright">©</div>${legalHtml}<div class="social-icons__wrapper">●</div>`,
  });
  assert.match(withPolicy, /utilities--blocks-3/);
  assert.match(withPolicy, /data-testid="footer-utilities"/);
  assert.equal((withPolicy.match(/data-am-withdrawal-link/g) || []).length, 1);
  assert.equal((withPolicy.match(/BOTÓN DE ARREPENTIMIENTO/g) || []).length, 1);
  const hiddenBar = await render('sections/footer-utilities.liquid', {
    settings: { ...schemaDefaults, am_withdrawal_enabled: false },
    section: { blocks: [{ type: 'footer-copyright' }, { type: 'footer-policy-list' }, { type: 'social-links' }], settings: {} },
    fixtureBlocks: `<div class="copyright">©</div>${hidden}<div class="social-icons__wrapper">●</div>`,
  });
  assert.equal((hiddenBar.match(/data-am-withdrawal-link/g) || []).length, 0);
});

const chromePath = process.env.CHROME_PATH || ['/usr/bin/google-chrome', '/usr/local/bin/google-chrome', '/usr/bin/chromium'].find((candidate) => fs.existsSync(candidate));
assert.ok(chromePath, 'Set CHROME_PATH to a Chromium browser.');

const output = fs.mkdtempSync(path.join(os.tmpdir(), 'am-withdrawal-'));
const artifacts = '/opt/cursor/artifacts';
fs.mkdirSync(artifacts, { recursive: true });
const previewCss = `${css('sections/am--withdrawal-form.liquid')}\n${css('snippets/am--withdrawal-link.liquid')}\n${css('sections/footer-utilities.liquid')}\n${css('blocks/footer-policy-list.liquid')}`;
const successHtml = await render('sections/am--withdrawal-form.liquid', sectionContext({ 'posted_successfully?': true }));
const footerHtml = `<div class="utilities utilities--blocks-3" data-testid="footer-utilities" style="--gap: 24px; --border-width: 1px;">
  <div class="footer-utilities__group-copyright custom-typography custom-font-size" style="--font-size: 0.75rem;">© 2026 Aromas Milenarios</div>
  ${legalHtml}
  <div class="social-icons__wrapper">● ● ●</div>
</div>`;

function documentPage(body, { storage = '', extra = '', stay = false } = {}) {
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
${stay ? '<script>document.addEventListener("submit", (event) => event.preventDefault(), true);</script>' : ''}
<script type="importmap">{ "imports": { "@theme/am-withdrawal": "/assets/am--withdrawal.js" } }</script>
<style>:root { --color-primary-button-background: rgb(28, 28, 28); --color-primary-button-text: rgb(255, 255, 255); --color-primary-button-border: rgb(28, 28, 28); --color-primary-button-hover-background: rgb(51, 51, 51); --color-primary-button-hover-text: rgb(255, 255, 255); --color-primary-button-hover-border: rgb(51, 51, 51); --color-foreground: rgb(28, 28, 28); --color-foreground-heading: rgb(28, 28, 28); --color-background: rgb(246, 241, 234); --color-input-text: rgb(28, 28, 28); --color-input-background: rgb(255, 255, 255); --color-input-border: rgb(28, 28, 28); --style-border-radius-inputs: 4px; --style-border-radius-buttons-primary: 4px; --style-border-width-inputs: 1px; --style-border-width-primary: 1px; --font-heading--family: Georgia, serif; --font-heading--style: normal; --font-heading--weight: 600; } body { margin: 0; background: #f6f1ea; color: #1c1c1c; font-family: Arial, sans-serif; } main, footer { padding: 24px 16px 48px; } .visually-hidden:not(:focus, :active) { position: absolute !important; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0; } .custom-typography, .custom-typography > * { font-family: var(--font-family); font-weight: var(--font-weight); text-transform: var(--text-transform); line-height: var(--line-height); letter-spacing: var(--letter-spacing); } .custom-font-size, .custom-font-size > * { font-size: var(--font-size); } .button-unstyled { display: inline-block; padding: 0; background: none; color: inherit; border: 0; border-radius: 0; font: inherit; } :root { --color-foreground-muted: rgb(138, 129, 120); --font-body--family: Arial, sans-serif; --font-body--weight: 400; --line-height--body: 1.4; --letter-spacing--body: 0; } ${previewCss}</style>
<script>${storage}</script></head><body>${body}${extra}</body></html>`;
}

const pages = {
  '/form': documentPage(`<main>${formHtml}</main>`, { stay: true, extra: `<script type="module">
    const form = document.querySelector('form');
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(form);
      document.documentElement.dataset.code = data.get('contact[Codigo de solicitud]') || '';
      document.documentElement.dataset.tipo = data.get('contact[Tipo]') || '';
      document.documentElement.dataset.body = data.get('contact[body]') || '';
      document.documentElement.dataset.stored = sessionStorage.getItem('am-withdrawal-code') || '';
      document.documentElement.dataset.order = data.get('contact[Numero de pedido]') || '';
    });
    document.querySelector('#AmWithdrawal-name-arrepentimiento').value = 'Ana Pérez';
    document.querySelector('#AmWithdrawal-email-arrepentimiento').value = 'ana@example.com';
    document.querySelector('#AmWithdrawal-phone-arrepentimiento').value = '1112345678';
    document.querySelector('#AmWithdrawal-order-arrepentimiento').value = '1001';
    document.querySelector('#AmWithdrawal-products-arrepentimiento').value = 'Vela Oriente';
    document.querySelector('#AmWithdrawal-comment-arrepentimiento').value = 'Quiero cancelar';
    form.requestSubmit();
  </script>` }),
  '/invalid': documentPage(`<main>${formHtml}</main>`, { stay: true, storage: `sessionStorage.removeItem('am-withdrawal-code'); sessionStorage.removeItem('am-withdrawal-draft');`, extra: `<script type="module">
    const form = document.querySelector('form');
    document.documentElement.dataset.requiredCount = String(form.querySelectorAll('[required]').length);
    form.addEventListener('invalid', (event) => {
      if (document.documentElement.dataset.invalidName) return;
      document.documentElement.dataset.invalidName = event.target.id;
      document.documentElement.dataset.aria = event.target.getAttribute('aria-invalid') || '';
    }, true);
    form.addEventListener('submit', () => { document.documentElement.dataset.submitted = 'yes'; });
    document.documentElement.dataset.valid = String(form.checkValidity());
    if (form.checkValidity()) form.requestSubmit();
  </script>` }),
  '/success': documentPage(`<main>${successHtml}</main>`, {
    storage: `sessionStorage.setItem('am-withdrawal-code', 'ARR-20260315-AACD');`,
    extra: `<script type="module">
      document.documentElement.dataset.shown = document.querySelector('[data-am-withdrawal-code-value]')?.textContent || '';
      document.documentElement.dataset.missingHidden = document.querySelector('[data-am-withdrawal-code-missing]')?.hidden ? 'yes' : 'no';
    </script>`,
  }),
  '/footer': documentPage(`<footer>${footerHtml}</footer>`, { extra: `<script type="module">
    const link = document.querySelector('[data-am-withdrawal-link]');
    const style = getComputedStyle(link);
    const button = document.querySelector('.policy-list-trigger');
    const linkBox = link.getBoundingClientRect();
    const buttonBox = button.getBoundingClientRect();
    document.documentElement.dataset.fontSize = style.fontSize;
    document.documentElement.dataset.color = style.color;
    document.documentElement.dataset.bg = style.backgroundColor;
    document.documentElement.dataset.text = link.textContent.trim();
    document.documentElement.dataset.sameRow = Math.abs((linkBox.top + linkBox.height / 2) - (buttonBox.top + buttonBox.height / 2)) < 8 ? 'yes' : 'no';
    document.documentElement.dataset.linkAfter = linkBox.left > buttonBox.right - 2 ? 'yes' : 'no';
  </script>` }),
};

const server = http.createServer((request, response) => {
  const url = new URL(request.url, 'http://127.0.0.1');
  if (url.pathname === '/assets/am--withdrawal.js') {
    response.writeHead(200, { 'content-type': 'text/javascript' });
    response.end(read('assets/am--withdrawal.js'));
    return;
  }
  const html = pages[url.pathname];
  if (!html) {
    response.writeHead(404);
    response.end('missing');
    return;
  }
  response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
  response.end(html);
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const port = server.address().port;
const origin = `http://127.0.0.1:${port}`;

const chrome = spawn(chromePath, [
  '--headless=new', '--no-sandbox', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
  '--remote-debugging-port=0', `--user-data-dir=${path.join(output, 'chrome')}`, 'about:blank',
], { stdio: 'ignore' });
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
let devtoolsPort;
for (let attempt = 0; attempt < 100; attempt += 1) {
  try {
    devtoolsPort = fs.readFileSync(path.join(output, 'chrome/DevToolsActivePort'), 'utf8').split('\n')[0];
    break;
  } catch {
    await pause(100);
  }
}
assert.ok(devtoolsPort, 'Chrome CDP available');
const tabs = await (await fetch(`http://127.0.0.1:${devtoolsPort}/json/list`)).json();
const ws = new WebSocket(tabs.find((tab) => tab.type === 'page').webSocketDebuggerUrl);
await new Promise((resolve) => ws.addEventListener('open', resolve, { once: true }));
let serial = 0;
const pending = new Map();
ws.addEventListener('message', (event) => {
  const message = JSON.parse(event.data);
  if (!message.id) return;
  const task = pending.get(message.id);
  if (!task) return;
  pending.delete(message.id);
  if (message.error) task.reject(message.error);
  else task.resolve(message.result);
});
const cdp = (method, params = {}) => new Promise((resolve, reject) => {
  const id = ++serial;
  const timer = setTimeout(() => { pending.delete(id); reject(new Error(`CDP timeout: ${method}`)); }, 15000);
  pending.set(id, {
    resolve: (value) => { clearTimeout(timer); resolve(value); },
    reject,
  });
  ws.send(JSON.stringify({ id, method, params }));
});
await cdp('Runtime.enable');
await cdp('Page.enable');
const evaluate = async (expression) => {
  const result = await cdp('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
  return result.result.value;
};
const open = async (pathname, ready) => {
  await cdp('Page.navigate', { url: `${origin}${pathname}` });
  for (let attempt = 0; attempt < 50; attempt += 1) {
    if (await evaluate(ready)) return;
    await pause(100);
  }
  throw new Error(`${pathname}\n${await evaluate('document.documentElement.outerHTML.slice(0, 2000)')}`);
};
const state = () => evaluate(`JSON.stringify({
  code: document.documentElement.dataset.code || '',
  tipo: document.documentElement.dataset.tipo || '',
  body: document.documentElement.dataset.body || '',
  stored: document.documentElement.dataset.stored || '',
  order: document.documentElement.dataset.order || '',
  invalidName: document.documentElement.dataset.invalidName || '',
  requiredCount: document.documentElement.dataset.requiredCount || '',
  valid: document.documentElement.dataset.valid || '',
  aria: document.documentElement.dataset.aria || '',
  submitted: document.documentElement.dataset.submitted || '',
  shown: document.documentElement.dataset.shown || '',
  missingHidden: document.documentElement.dataset.missingHidden || '',
  fontSize: document.documentElement.dataset.fontSize || '',
  color: document.documentElement.dataset.color || '',
  bg: document.documentElement.dataset.bg || '',
  text: document.documentElement.dataset.text || '',
  sameRow: document.documentElement.dataset.sameRow || '',
  linkAfter: document.documentElement.dataset.linkAfter || '',
})`);
const shot = async (pathname, filename, width, height, ready) => {
  await cdp('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 750 });
  await open(pathname, ready);
  const image = await cdp('Page.captureScreenshot', { format: 'png' });
  const file = path.join(artifacts, filename);
  fs.writeFileSync(file, Buffer.from(image.data, 'base64'));
  assert.equal(fs.statSync(file).size > 1000, true, filename);
};

try {
  await open('/form', 'Boolean(document.documentElement.dataset.code)');
  const submitted = JSON.parse(await state());
  await check('submitting stores the code and puts it in the contact fields', () => {
    assert.equal(submitted.tipo, 'Arrepentimiento');
    assert.equal(submitted.order, '1001');
    assert.match(submitted.code, /^ARR-\d{8}-[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{4}$/);
    assert.equal(submitted.stored, submitted.code);
    assert.match(submitted.body, new RegExp(`Codigo de solicitud: ${submitted.code}`));
    assert.match(submitted.body, /Ana Pérez/);
    assert.match(submitted.body, /Quiero cancelar/);
    assert.match(submitted.body, /Vela Oriente/);
  });

  await open('/invalid', 'Boolean(document.documentElement.dataset.valid)');
  const invalid = JSON.parse(await state());
  await check('an empty submit stays on the form and marks the first required field', () => {
    assert.equal(invalid.valid, 'false', JSON.stringify(invalid));
    assert.equal(invalid.invalidName, 'AmWithdrawal-name-arrepentimiento');
    assert.equal(invalid.aria, 'true');
    assert.equal(invalid.submitted, '');
  });

  await open('/success', 'Boolean(document.documentElement.dataset.shown)');
  const confirmed = JSON.parse(await state());
  const successText = await evaluate('document.body.innerText');
  await check('the confirmation shows the stored code and the 24 hour note', () => {
    assert.equal(confirmed.shown, 'ARR-20260315-AACD');
    assert.equal(confirmed.missingHidden, 'yes');
    assert.match(successText, /dentro de las 24 horas/);
  });

  await cdp('Emulation.setDeviceMetricsOverride', { width: 1440, height: 500, deviceScaleFactor: 1, mobile: false });
  await open('/footer', 'Boolean(document.documentElement.dataset.fontSize)');
  const footer = JSON.parse(await state());
  await check('the utilities link matches the bar typography and sits beside policies', () => {
    assert.equal(footer.text, 'BOTÓN DE ARREPENTIMIENTO');
    assert.equal(footer.fontSize, '12px');
    assert.equal(footer.color, 'rgb(138, 129, 120)');
    assert.equal(footer.bg, 'rgba(0, 0, 0, 0)');
    assert.equal(footer.sameRow, 'yes');
    assert.equal(footer.linkAfter, 'yes');
  });

  await shot('/form', 'arrepentimiento-form-desktop.png', 1440, 1400, 'Boolean(document.querySelector("form"))');
  await shot('/form', 'arrepentimiento-form-mobile.png', 390, 1600, 'Boolean(document.querySelector("form"))');
  await shot('/success', 'arrepentimiento-success-desktop.png', 1440, 900, 'Boolean(document.documentElement.dataset.shown)');
  await shot('/success', 'arrepentimiento-success-mobile.png', 390, 1000, 'Boolean(document.documentElement.dataset.shown)');
  await shot('/footer', 'arrepentimiento-footer-desktop.png', 1440, 500, 'Boolean(document.querySelector("[data-am-withdrawal-link]"))');
  await shot('/footer', 'arrepentimiento-footer-mobile.png', 390, 500, 'Boolean(document.querySelector("[data-am-withdrawal-link]"))');
  console.log(`PASS screenshots in ${artifacts}`);
} finally {
  ws.close();
  chrome.kill();
  server.close();
}
console.log(`OK ${checks} checks`);
