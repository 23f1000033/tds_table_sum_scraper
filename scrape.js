const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const seeds = [82, 83, 84, 85, 86, 87, 88, 89, 90, 91];
  let grandTotal = 0;

  for (const seed of seeds) {
    const page = await browser.newPage();
    const url = `https://sanand0.github.io/tdsdata/js_table/?seed=${seed}`;
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.waitForSelector('table', { timeout: 15000 });

    const seedTotal = await page.evaluate(() => {
      let total = 0;
      const cells = document.querySelectorAll('table td, table th');
      cells.forEach(cell => {
        const num = parseFloat(cell.textContent.trim());
        if (!isNaN(num)) total += num;
      });
      return total;
    });

    console.log(`Seed ${seed}: ${seedTotal}`);
    grandTotal += seedTotal;
    await page.close();
  }

  await browser.close();
  console.log(`\nGrand Total (seeds 82-91): ${grandTotal}`);
})();
