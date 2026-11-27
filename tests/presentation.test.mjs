import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { PRODUCT_SCREENS } from '../src/data/product-screens.ts';
import { SOLUCOES } from '../src/data/solucoes.ts';
const base = process.env.TEST_BASE_URL || 'http://localhost:3001';
async function page(path) {
  const response = await fetch(`${base}${path}`);
  assert.equal(response.status, 200, path);
  return response.text();
}

test('all 13 products have detailed personalized scenes', () => {
  assert.equal(SOLUCOES.length, 13);
  assert.equal(Object.keys(PRODUCT_SCREENS).length, 13);
  const sources = [];
  for (const product of SOLUCOES) {
    const scenes = PRODUCT_SCREENS[product.slug];
    assert.ok(scenes.length >= 3, product.slug);
    assert.equal(new Set(scenes.map(scene => scene.label)).size, scenes.length, product.slug);
    for (const scene of scenes) {
      assert.ok(scene.caption.length > 80, scene.src);
      assert.match(scene.src, /^\/screenshots\/municipal\//);
      assert.match(scene.source, /fictícios|fictício|público|simulad/);
      sources.push(scene.src);
    }
  }
  assert.equal(new Set(sources).size, 60);
});

for (const product of SOLUCOES) {
  test(`${product.slug}: gallery, all visible scenes and commercial contact`, async () => {
    const html = await page(`/solucoes/${product.slug}`);
    assert.match(html, /aria-controls=/);
    assert.match(html, /Ampliar tela/);
    assert.match(html, /Ver uma demonstração guiada/);
    for (const scene of PRODUCT_SCREENS[product.slug]) {
      assert.ok(html.includes(scene.src.split('/').at(-1)), scene.src);
      assert.ok(html.includes(scene.label), scene.label);
    }
    assert.doesNotMatch(html, /prefeitura\.lan|Zero perda de prazos|100% LGPD|Zero Multas/);
  });
}

test('60 screenshots exist, are distinct images, and are served', async () => {
  const crypto = await import('node:crypto');
  const hashes = new Set();
  for (const scene of Object.values(PRODUCT_SCREENS).flat()) {
    const bytes = await readFile(new URL(`../public${scene.src}`, import.meta.url));
    assert.ok(bytes.length > 10000, scene.src);
    hashes.add(crypto.createHash('sha256').update(bytes).digest('hex'));
    const response = await fetch(`${base}${scene.src}`);
    assert.equal(response.status, 200, scene.src);
    assert.match(response.headers.get('content-type'), /^image\//);
  }
  assert.equal(hashes.size, 60);
});

test('home illustrates workflows and the catalog retains product scenes', async () => {
  const home = await page('/');
  assert.match(home, /Produtora de sistemas/);
  assert.match(home, /Conhecer as 13 soluções/);
  assert.match(home, /Matrícula em uma turma/);
  assert.match(home, /Do alvará à publicação/);
  assert.doesNotMatch(home, /\/screenshots\//);
  for (const product of SOLUCOES) assert.ok(home.includes(`href="/solucoes/${product.slug}"`));
  const catalog = await page('/solucoes');
  for (const scenes of Object.values(PRODUCT_SCREENS)) assert.ok(catalog.includes(scenes[0].src.split('/').at(-1)));
});

test('public URLs use the configured deployment domain', async () => {
  const origin = 'https://ultimate.minhanuvem.dev.br';
  const [home, robots, sitemap] = await Promise.all([page('/'), page('/robots.txt'), page('/sitemap.xml')]);
  assert.ok(home.includes(`content="${origin}/brand/ultimate-logo.png"`));
  assert.ok(robots.includes(`Sitemap: ${origin}/sitemap.xml`));
  const locations = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => new URL(match[1]));
  assert.equal(locations.length, SOLUCOES.length + 4);
  assert.ok(locations.every((url) => url.origin === origin));
});

test('school scenes belong to the portal module and CRM states the prototype limitation', async () => {
  assert.match(PRODUCT_SCREENS['gerenciamento-turmas'][0].source, /integrado ao portal municipal/);
  assert.match(PRODUCT_SCREENS['gerenciamento-turmas'][0].caption, /144/);
  const html = await page('/solucoes/crm-publico');
  assert.match(html, /Protótipo navegável/);
  assert.match(html, /Respostas simuladas|respostas simuladas/);
  assert.match(html, /sem transferência real/);
  assert.ok(PRODUCT_SCREENS['crm-publico'].every(scene => scene.kind === 'prototype'));
});

test('contact labels all fields and explains actual mail handoff', async () => {
  const html = await page('/contato');
  assert.match(html, /Preparar e-mail de demonstração/);
  assert.match(html, /O envio será feito pelo seu aplicativo de e-mail/);
  assert.doesNotMatch(html, /Solicitação Recebida com Sucesso/);
  for (const field of ['nome', 'organizacao', 'email', 'telefone', 'solucaoInteresse', 'mensagem']) {
    assert.ok(html.includes(`for="contato-${field}"`));
    assert.ok(html.includes(`id="contato-${field}"`));
  }
});

test('dark default and persisted light toggle are available', async () => {
  const html = await page('/');
  assert.match(html, /Ativar tema claro/);
  assert.match(html, /ultimate-theme/);
});

 test('generic municipality, service booking and local history positioning', async () => {
  for (const product of SOLUCOES) {
    assert.doesNotMatch(JSON.stringify([product.nome,product.tagline,product.descricaoCurta,product.descricaoCompleta,product.beneficios,PRODUCT_SCREENS[product.slug]]), /Chapadão|\bCIN\b/);
    assert.ok(PRODUCT_SCREENS[product.slug].every(scene => scene.source.includes('Prefeitura Municipal')));
  }
  assert.equal(SOLUCOES.find(p => p.slug === 'agendamento-cin').nome, 'Agendamento de Serviços');
  for (const slug of ['gerenciamento-turmas','tramita','memorias-chapadao','ranking-xadrez','fila-creche','agendamento-cin']) assert.ok(PRODUCT_SCREENS[slug].length >= 5,slug);
  const html = await page('/contato?solucao=gerenciamento-turmas');
  assert.match(html, /value="gerenciamento-turmas" selected=""/);
  const fallback = await page('/contato?solucao=inexistente');
  assert.match(fallback, /value="todos" selected=""/);
});
