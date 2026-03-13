import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

const pages = [
    { name: 'home', url: 'https://readdy.cc/preview/e4b07f48-862e-42b3-8381-4366a484b124/6957566' },
    { name: 'clothes', url: 'https://readdy.cc/preview/e4b07f48-862e-42b3-8381-4366a484b124/6957566/clothes' },
    { name: 'design', url: 'https://readdy.cc/preview/e4b07f48-862e-42b3-8381-4366a484b124/6957566/design' },
    { name: 'about', url: 'https://readdy.cc/preview/e4b07f48-862e-42b3-8381-4366a484b124/6957566/about' },
    { name: 'settings', url: 'https://readdy.cc/preview/e4b07f48-862e-42b3-8381-4366a484b124/6957566/settings' },
    { name: 'account', url: 'https://readdy.cc/preview/e4b07f48-862e-42b3-8381-4366a484b124/6957566/account' }
];

(async () => {
    console.log('Launching browser...');
    const browser = await chromium.launch();
    const page = await browser.newPage();

    // Create extracted directory
    const outputDir = path.join(process.cwd(), 'extracted_pages');
    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir);
    }

    for (const p of pages) {
        console.log(`Getting ${p.name} from ${p.url}...`);
        await page.goto(p.url, { waitUntil: 'networkidle' });
        await page.waitForTimeout(1000); // Give it a sec to run animations/effects
        const html = await page.content();
        const filename = path.join(outputDir, `${p.name}.html`);
        fs.writeFileSync(filename, html);
        console.log(`Saved ${p.name}`);
    }

    await browser.close();
    console.log('All pages saved successfully.');
})();
