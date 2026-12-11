import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const require = createRequire(import.meta.url);
const engines = [
  process.env.LIQUIDJS_PATH,
  'liquidjs',
  path.join(process.env.APPDATA || '', 'npm/node_modules/@shopify/theme/node_modules/liquidjs'),
  path.join(path.dirname(process.execPath), 'node_modules/@shopify/cli/node_modules/liquidjs'),
].filter(Boolean);
let Liquid;
for (const candidate of engines) {
  try {
    ({ Liquid } = require(candidate));
    break;
  } catch {}
}
assert.ok(Liquid, 'Install LiquidJS or set LIQUIDJS_PATH.');

const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const readJson = (file) => JSON.parse(read(file).replace(/^\s*\/\*[\s\S]*?\*\//, '').replace(/^\s*\/\/.*$/gm, ''));
const translations = readJson('locales/es.json');
const settings = readJson('config/settings_data.json').current;
const faq = readJson('templates/page.faq.json').sections.main;
const section = { settings: faq.settings, blocks: faq.block_order.map((key) => faq.blocks[key]) };
const engine = new Liquid({ root: path.join(root, 'snippets'), extname: '.liquid', strictFilters: false });
for (const name of ['doc', 'stylesheet', 'schema']) {
  engine.registerTag(name, {
    parse(_, tokens) {
      while (tokens.length && tokens.shift().name !== 'end' + name) {}
    },
    render() { return ''; },
  });
}
engine.registerFilter('t', (key) => key.split('.').reduce((value, part) => value?.[part], translations) ?? key);
engine.registerFilter('image_url', (image) => image.src);
engine.registerFilter('inline_asset_content', (file) => read('assets/' + file));
const render = (file, context) => engine.parseAndRender(read(file), context, { globals: context });
const origin = 'https://aromasmilenarios.com.ar';

function fixture(name, currentPath, additions = {}) {
  return {
    canonical_url: origin + currentPath,
    template: { name },
    request: { locale: { iso_code: 'es' } },
    routes: { root_url: '/', search_url: '/search' },
    settings: { ...settings, logo: { src: '//cdn.example.com/logo.png' } },
    cart: { currency: { iso_code: 'ARS' } },
    shop: { currency: 'ARS', refund_policy: { url: '/policies/refund-policy' }, shipping_policy: { url: '/policies/shipping-policy' } },
    ...additions,
  };
}

const shopAll = { handle: 'todos', title: 'Todos', url: '/collections/todos' };
const candles = { handle: 'velas', title: 'Velas', url: '/collections/velas' };
const homeCandles = { handle: 'velas-hogar', title: 'Velas Hogar', url: '/collections/velas-hogar' };
const collectionLink = (collection, links = []) => ({ type: 'collection_link', object: collection, links });
const linklists = { 'main-menu': { links: [collectionLink(shopAll), collectionLink(candles, [collectionLink(homeCandles)])] } };
const page = { title: 'Preguntas frecuentes', handle: 'preguntas-frecuentes', url: '/pages/preguntas-frecuentes' };
const faqContext = fixture('page', page.url, { page, section, template: { name: 'page', suffix: 'faq' } });
const product = {
  id: 5001,
  title: 'Vela "Costa" & Sal',
  description: '<p>Aromática &amp; artesanal.</p><p>Hecha en Argentina.</p>',
  url: '/products/vela-de-prueba',
  images: [{ src: '//cdn.example.com/front.png' }, { src: '//cdn.example.com/back.png' }],
  featured_image: { src: '//cdn.example.com/front.png' },
  collections: [shopAll, candles, homeCandles],
  options: ['Tamaño', 'Aroma'],
  variants: [
    { id: 501, title: '100 ml / Cedro', options: ['100 ml', 'Cedro'], sku: 'C-100', price: 5250050, available: true, requires_shipping: true },
    { id: 502, title: '200 ml / Lavanda', options: ['200 ml', 'Lavanda'], sku: '', price: 8800000, available: false, requires_shipping: false },
  ],
};
const productContext = fixture('product', product.url, { product, linklists });
const blog = { title: 'Guías', url: '/blogs/guias' };
const article = {
  title: 'Cómo elegir una vela',
  url: '/blogs/guias/como-elegir',
  excerpt_or_content: '<p>Una guía de velas.</p>',
  author: 'Aromas Milenarios',
  image: { src: '//cdn.example.com/guide.png' },
  published_at: '2026-11-29T13:00:00-03:00',
  updated_at: '2026-12-10T12:25:00-03:00',
};

function schemaScripts(html) {
  return [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((script) => JSON.parse(script[1]));
}
async function graph(context) {
  const scripts = schemaScripts(await render('snippets/am--structured-data.liquid', context));
  assert.equal(scripts.length, 1);
  assert.equal(scripts[0]['@context'], 'https://schema.org');
  const nodes = scripts[0]['@graph'];
  assert.equal(new Set(nodes.map((node) => node['@id'])).size, nodes.length);
  return Object.fromEntries(nodes.map((node) => [node['@type'], node]));
}

if (!process.argv.includes('--preview')) {
  test('Organización, búsqueda de inicio y políticas compartidas', async () => {
    const nodes = await graph(fixture('index', '/'));
    const organization = nodes.Organization;
    assert.deepEqual(Object.keys(nodes), ['Organization', 'WebSite']);
    assert.equal(organization['@id'], origin + '/#organization');
    assert.equal(organization.url, origin);
    assert.equal(organization.logo, 'https://cdn.example.com/logo.png');
    assert.equal(organization.address.addressCountry, 'AR');
    assert.equal(organization.hasMerchantReturnPolicy.merchantReturnDays, 10);
    assert.equal(organization.hasMerchantReturnPolicy.returnFees, 'https://schema.org/FreeReturn');
    assert.equal(organization.hasMerchantReturnPolicy.merchantReturnLink, origin + '/policies/refund-policy');
    const shipping = organization.hasShippingService.shippingConditions;
    const shippingSlot = [1, 2, 3].find((slot) =>
      settings['am_progress_' + slot + '_enabled']
      && settings['am_progress_' + slot + '_label']?.trim().toLowerCase() === 'envío gratis'
    );
    assert.ok(shippingSlot, 'El carrito tiene un hito habilitado para envío gratis');
    assert.equal(shipping.orderValue.minValue, settings['am_progress_' + shippingSlot + '_threshold']);
    assert.equal(shipping.orderValue.currency, 'ARS');
    assert.equal(shipping.shippingRate.value, 0);
    assert.equal(nodes.WebSite.publisher['@id'], organization['@id']);
    assert.equal(nodes.WebSite.potentialAction.target.urlTemplate, origin + '/search?q={search_term_string}');
    assert.deepEqual(Object.keys(await graph(fixture('search', '/search'))), ['Organization']);
  });

  test('Productos, variantes, fotos y precios efectivos del contexto ARS', async () => {
    const nodes = await graph(productContext);
    const group = nodes.ProductGroup;
    const [available, soldOut] = group.hasVariant;
    assert.deepEqual(group.image, ['https://cdn.example.com/front.png', 'https://cdn.example.com/back.png']);
    assert.equal(group.description, 'Aromática & artesanal. Hecha en Argentina.');
    assert.deepEqual(group.variesBy, ['https://schema.org/size']);
    assert.equal(available.isVariantOf['@id'], group['@id']);
    assert.equal(available.sku, 'C-100');
    assert.equal(available.size, '100 ml');
    assert.deepEqual(available.additionalProperty, [{ '@type': 'PropertyValue', name: 'Aroma', value: 'Cedro' }]);
    assert.equal(available.offers.price, 52500.5);
    assert.equal(available.offers.priceCurrency, 'ARS');
    assert.equal(available.offers.availability, 'https://schema.org/InStock');
    assert.equal(available.offers.url, origin + product.url + '?variant=501');
    assert.equal(available.offers.itemCondition, 'https://schema.org/NewCondition');
    assert.equal(available.offers.hasMerchantReturnPolicy['@id'], nodes.Organization.hasMerchantReturnPolicy['@id']);
    assert.equal(available.offers.shippingDetails['@id'], nodes.OfferShippingDetails['@id']);
    assert.equal(nodes.OfferShippingDetails.hasShippingService['@id'], nodes.Organization.hasShippingService['@id']);
    assert.equal(soldOut.offers.availability, 'https://schema.org/OutOfStock');
    assert.ok(!('sku' in soldOut));
    assert.ok(!('shippingDetails' in soldOut.offers));
    assert.ok(!('review' in group) && !('aggregateRating' in group));

    const onlyVariant = { ...product.variants[0], title: 'Default Title', sku: 'Comillas " y </script>' };
    const standalone = { ...product, variants: [onlyVariant] };
    const single = await graph({ ...productContext, product: standalone });
    assert.equal(single.Product.name, product.title);
    assert.equal(single.Product.sku, onlyVariant.sku);
    assert.deepEqual(single.Product.image, group.image);
    assert.ok(!('ProductGroup' in single));

    const photos = Array.from({ length: 55 }, (_, index) => ({ src: '//cdn.example.com/' + index + '.png' }));
    const variants = photos.map((_, index) => ({ ...product.variants[0], id: 600 + index }));
    const larger = await graph({ ...productContext, product: { ...product, images: photos, variants } });
    assert.equal(larger.ProductGroup.hasVariant.length, 55);
    assert.equal(larger.ProductGroup.image.length, 55);
    assert.equal(new Set(larger.ProductGroup.hasVariant.map((item) => item['@id'])).size, 55);

    for (const extra of [
      { cart: { currency: { iso_code: 'USD' } } },
      { settings: { ...productContext.settings, am_progress_1_product: { id: product.id } } },
      { settings: { ...productContext.settings, am_gift_block_direct_add: true, am_gift_note_product: { id: product.id } } },
    ]) {
      const restricted = await graph({ ...productContext, ...extra });
      assert.deepEqual(Object.keys(restricted), ['Organization', 'BreadcrumbList']);
    }
  });

  test('Rutas de navegación canónicas y autoría editorial', async () => {
    const trail = async (context) => (await graph(context)).BreadcrumbList.itemListElement.map(({ name }) => name);
    assert.deepEqual(await trail(productContext), ['Inicio', 'Velas Hogar', product.title]);
    assert.deepEqual(await trail({ ...productContext, collection: candles }), ['Inicio', 'Velas', product.title]);
    assert.deepEqual(await trail({ ...productContext, product: { ...product, collections: [shopAll] } }), ['Inicio', product.title]);
    assert.deepEqual(await trail(fixture('collection', candles.url, { collection: candles })), ['Inicio', 'Velas']);
    assert.deepEqual(await trail(fixture('blog', blog.url, { blog })), ['Inicio', 'Guías']);
    assert.deepEqual(await trail(faqContext), ['Inicio', page.title]);
    const articleContext = fixture('article', article.url, { blog, article });
    assert.deepEqual(await trail(articleContext), ['Inicio', 'Guías', article.title]);
    const posting = (await graph(articleContext)).BlogPosting;
    assert.equal(posting.author['@id'], origin + '/#organization');
    assert.deepEqual(posting.publisher, posting.author);
    assert.equal(posting.headline, article.title);
    assert.equal(posting.description, 'Una guía de velas.');
    assert.equal(Date.parse(posting.datePublished), Date.parse(article.published_at));
    assert.equal(Date.parse(posting.dateModified), Date.parse(article.updated_at));
    assert.match(posting.dateModified, /(?:[+-]\d{2}:\d{2}|Z)$/);
    const guest = (await graph({ ...articleContext, article: { ...article, author: 'Autora invitada' } })).BlogPosting;
    assert.deepEqual(guest.author, { '@type': 'Person', name: 'Autora invitada' });
  });

  test('FAQ con los bloques publicados en HTML y en JSON-LD desde la misma fuente', async () => {
    const html = await render('sections/am--faq.liquid', faqContext);
    const [schema] = schemaScripts(html);
    assert.equal(schema['@type'], 'FAQPage');
    assert.equal(schema.breadcrumb['@id'], (await graph(faqContext)).BreadcrumbList['@id']);
    assert.equal(schema.mainEntity.length, 15);
    assert.equal((html.match(/<details\b/g) ?? []).length, 15);
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
    assert.match(html, /aria-current="page">Preguntas frecuentes/);
    assert.match(html, /href="https:\/\/aromasmilenarios\.com\.ar\/blogs\/guias\//);
    assert.doesNotMatch(html, /\[COMPLETAR/i);
    assert.deepEqual(schema.mainEntity.map((item) => item.name), section.blocks.map((block) => block.settings.heading));
  });

  test('FAQ no emite entidades de bloques incompletos, ni de otras páginas', async () => {
    const valid = { settings: { heading: '¿“Rosa” & cedro?', answer: '<p>Uno &amp; dos.</p><p>Tres&nbsp;&lt; cuatro.</p>' } };
    const placeholder = { settings: { heading: 'Falta la respuesta', answer: '<p>[COMPLETAR: pendiente]</p>' } };
    const blank = { settings: { heading: 'Texto sin respuesta', answer: '<p> </p>' } };
    const html = await render('sections/am--faq.liquid', { ...faqContext, section: { ...section, blocks: [placeholder, valid, blank] } });
    const [schema] = schemaScripts(html);
    assert.deepEqual(schema.mainEntity, [{
      '@type': 'Question',
      name: valid.settings.heading,
      acceptedAnswer: { '@type': 'Answer', text: 'Uno & dos. Tres < cuatro.' },
    }]);
    for (const additions of [
      { section: { ...section, blocks: [] } },
      { section: { ...section, blocks: [placeholder, blank] } },
      { page: { ...page, handle: 'otra-pagina', content: '<p>Contenido normal</p>' } },
      { template: { name: 'page' } },
    ]) {
      const output = await render('sections/am--faq.liquid', { ...faqContext, ...additions });
      assert.equal(schemaScripts(output).length, 0);
      assert.doesNotMatch(output, /<details\b|\[COMPLETAR/i);
    }
  });
} else {
  const styles = ['snippets/accordion-custom-component.liquid', 'sections/am--faq.liquid']
    .map((file) => read(file).match(/{% stylesheet %}([\s\S]*?){% endstylesheet %}/)?.[1] ?? '').join('\n');
  const palette = settings.color_schemes['scheme-1'].settings;
  const port = Number(process.env.AM_SEO_PREVIEW_PORT || 4397);
  createServer(async (request, response) => {
    try {
      const { pathname } = new URL(request.url, 'http://127.0.0.1');
      if (pathname === '/base.css') {
        response.writeHead(200, { 'Content-Type': 'text/css; charset=utf-8' });
        response.end(read('assets/base.css'));
        return;
      }
      if (pathname !== page.url && pathname !== product.url && pathname !== article.url && pathname !== '/') {
        response.writeHead(404).end();
        return;
      }
      const context = pathname === page.url ? faqContext : pathname === product.url ? productContext
        : pathname === article.url ? fixture('article', article.url, { blog, article }) : fixture('index', '/');
      const head = await render('snippets/am--structured-data.liquid', context);
      const main = pathname === page.url ? await render('sections/am--faq.liquid', faqContext)
        : '<h1>Vista de prueba de datos estructurados</h1><a href="' + page.url + '">Preguntas frecuentes</a>';
      response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      response.end('<!doctype html><html lang="es-AR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
        '<title>Aromas Milenarios · vista de prueba</title><link rel="stylesheet" href="/base.css"><style>' +
        ':root{--color-background:' + palette.background + ';--color-foreground:' + palette.foreground + ';--color-foreground-heading:' + palette.foreground_heading +
        ';--color-primary:' + palette.primary + ';--color-border:' + palette.border + ';--style-border-width:1px;--minimum-touch-target:44px;' +
        '--font-body--family:Liter,system-ui,sans-serif;--font-paragraph--family:Liter,system-ui,sans-serif;--font-paragraph--size:14px;' +
        '--font-h2--family:"Abril Fatface",Georgia,serif;--font-h2--size:clamp(32px,5vw,48px);--font-h2--weight:400;--font-h2--line-height:1.1;' +
        '--font-h6--family:Liter,system-ui,sans-serif;--font-h6--size:14px;--font-h6--weight:600;--font-h6--line-height:1.4;' +
        '--gap-xs:8px;--gap-sm:12px;--padding-sm:12px;--padding-lg:24px;--icon-size-xs:12px;--page-margin:clamp(16px,4vw,48px);' +
        '--normal-content-width:900px;--page-width:1200px}body{margin:0;background:var(--color-background);color:var(--color-foreground)}' +
        '.am-preview-header{padding:18px max(16px,5vw);border-bottom:1px solid var(--color-border);font-family:system-ui;font-size:14px}' +
        '.am-preview-header span{margin-inline-start:16px;color:inherit;opacity:.65}' +
        '.section-content-wrapper{padding-block:var(--padding-block-start) var(--padding-block-end);gap:var(--gap,32px)}' +
        styles + '</style>' + head + '</head><body><header class="am-preview-header"><a href="/">Aromas Milenarios</a><span>Vista de prueba local</span></header>' +
        '<main class="content-for-layout"><div class="shopify-section section-wrapper">' + main + '</div></main></body></html>');
    } catch (error) {
      console.error(error);
      response.writeHead(500).end('Error de renderizado');
    }
  }).listen(port, '127.0.0.1', () => console.log('http://127.0.0.1:' + port + page.url));
}
