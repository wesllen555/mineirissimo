import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';

const browser = await chromium.launch({ channel: 'chrome' });
try {
  for (const [width, height] of [[320,568],[390,844],[430,932],[1366,768]]) {
    const page = await browser.newPage({viewport:{width,height}, reducedMotion:'reduce'});
    page.setDefaultTimeout(6000);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const base = 'https://preview.test/mineirissimo/';
    await page.route('**/*', route => {
      const url = route.request().url();
      if (!url.startsWith(base)) return route.abort();
      const path = fileURLToPath(new URL('../../dist/' + (url.slice(base.length) || 'index.html'), import.meta.url));
      return route.fulfill({path});
    });
    await page.goto(base);
    const button = name => page.getByRole('button',{name}).first();
    const logo = await button(/Voltar para o começo/).boundingBox();
    assert(width < 1024 ? logo.x < 32 : Math.abs(logo.x + logo.width/2 - width/2) < 2);
    if (width < 1024) {
      await button(/Abrir menu/).click();
      await page.getByRole('navigation',{name:'Menu móvel'}).waitFor();
      await button(/Fechar menu/).click();
    }
    await page.waitForTimeout(600);
    if (process.env.CAPTURE) await page.screenshot({path:'node_modules/home-'+width+'.png'});
    if (width === 390) {
      await button(/Como é feito/i).click();
      await page.waitForTimeout(950);
      await button(/^Queijo$/i).click();
      await page.getByText('Ralado na hora').waitFor();
      await button(/Abrir menu/).click();
      await button(/Como assar/i).click();
      await page.waitForTimeout(950);
      await page.locator('#t3').getByRole('button',{name:'Forno'}).click();
      await page.locator('#t3').getByText('200°C').waitFor();
      await page.waitForTimeout(450); if (process.env.CAPTURE) await page.screenshot({path:'node_modules/preparo.png'});
    }
    await page.locator(width === 390 ? '#t3' : '#t1').getByRole('button',{name:/Ver sabores e preços/i}).click();
    await page.waitForTimeout(1700);
    await button(/^Outros$/).click();
    assert.equal(await page.getByRole('button',{name:/Ver detalhes de/}).count(),3);
    await button(/^Todos$/).click();
    await button(/Ver detalhes de Tradicional/).click();
    await button(/Fechar detalhes/).click();
    await button(/Adicionar ao carrinho.*Tradicional/i).click();
    if (process.env.CAPTURE) await page.screenshot({path:'node_modules/menu-'+width+'.png'});
    await button(/Ver carrinho/).waitFor();
    await button(/Abrir carrinho com 1 item/).click();
    await page.locator('button[aria-label="Fechar carrinho"]:focus').waitFor();
    await page.keyboard.press('Shift+Tab');
    assert(await page.locator('[role=dialog] :focus').count());
    await button(/Aumentar quantidade/).click();
    await page.locator('#cart-notes').fill('Retirada à tarde');
    const link = new URL(await page.locator('[role=dialog] a').getAttribute('href'));
    assert.equal(link.hostname,'wa.me');
    assert.match(link.searchParams.get('text'),/Retirada à tarde/);
    await page.keyboard.press('Escape');
    await page.locator('header button[aria-label*="2 itens"]:focus').waitFor();
    await button(/Escolher sabor da pizza/).click();
    await page.getByRole('radio',{name:/Calabresa/}).check();
    await page.getByRole('dialog').getByRole('button',{name:/Adicionar ao carrinho/}).click();
    await button(/Ver carrinho/).click();
    const order = new URL(await page.locator('[role=dialog] a').getAttribute('href'));
    assert.match(order.searchParams.get('text'),/Calabresa/);
    assert.match(order.searchParams.get('text'),/84,90/);
    assert.deepEqual(errors,[]);
    console.log(width, 'OK');
    await page.close();
  }
} finally {
  await browser.close();
}
