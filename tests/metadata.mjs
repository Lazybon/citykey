import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync('dist/' + path, 'utf8');
const html = read('index.html');
const url = 'https://citykeytlt.ru/';
const [head, body] = html.split('</head>');
const tags = new Map(Array.from(head.matchAll(/<meta (?:name|property)="([^"]+)" content="([^"]+)"/g), m => [m[1], m[2]]));
assert.equal(tags.get('og:url'), url);
assert.ok(head.includes(`<link rel="canonical" href="${url}"`));
assert.equal(tags.get('og:title'), head.match(/<title>(.+?)<\/title>/)[1]);
assert.equal(tags.get('description'), tags.get('og:description'));
assert.equal(tags.get('og:image'), url + 'logo.png');
const logo = readFileSync('dist/logo.png');
assert.equal(logo.readUInt32BE(16), Number(tags.get('og:image:width')));
assert.equal(logo.readUInt32BE(20), Number(tags.get('og:image:height')));
assert.match(head, /script-src 'self'/);
const graph = JSON.parse(head.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])['@graph'];
const shop = graph.find(record => record['@type'] === 'Locksmith');
assert.equal(shop.url, url);
assert.equal(shop.openingHoursSpecification.dayOfWeek.length, 7);
for (const part of [shop.address.addressLocality, shop.address.streetAddress,
  shop.openingHoursSpecification.opens, shop.openingHoursSpecification.closes, 'Лента']) {
  assert.ok(tags.get('og:description').includes(part) && body.includes(part), part);
}
assert.equal(body.match(/<h1\b/g)?.length, 1);
assert.match(body, /<h1[^>]*>.*Тольятти<\/h1>/);
assert.ok(body.includes('tel:' + shop.telephone));
assert.ok(body.includes('method="post"'));
for (const service of graph.filter(record => record['@type'] === 'Service')) {
  assert.ok(body.includes(service.name));
}
for (const item of graph.find(record => record['@type'] === 'FAQPage').mainEntity) {
  assert.ok(body.includes(item.name) && body.includes(item.acceptedAnswer.text));
}
assert.ok(read('robots.txt').includes('Sitemap: ' + url + 'sitemap.xml'));
assert.ok(read('sitemap.xml').includes('<loc>' + url + '</loc>'));
console.log('Public HTML, schema, preview and crawl files OK');
