import fs from 'fs';
import path from 'path';
import * as cheerio from 'cheerio';

const pagesDir = path.join(process.cwd(), 'extracted_pages');
const srcDir = path.join(process.cwd(), 'src');
const componentsDir = path.join(srcDir, 'components');
const pagesOutDir = path.join(srcDir, 'pages');

if (!fs.existsSync(componentsDir)) fs.mkdirSync(componentsDir, { recursive: true });
if (!fs.existsSync(pagesOutDir)) fs.mkdirSync(pagesOutDir, { recursive: true });

function jsxify(html) {
  let jsx = html;

  // Cleanup artifacts
  jsx = jsx.replace(/<!--[\s\S]*?-->/g, '');
  jsx = jsx.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
  jsx = jsx.replace(/crossorigin=""/g, '');

  // React properties and syntax
  jsx = jsx.replace(/class=/g, 'className=');
  jsx = jsx.replace(/for=/g, 'htmlFor=');

  // Convert style strings to objects properly
  jsx = jsx.replace(/style="([^"]*)"/g, (match, p1) => {
    const styleObj = {};
    p1.split(';').forEach(rule => {
      const [key, value] = rule.split(':');
      if (key && value) {
        let camelKey = key.trim().replace(/-([a-z])/g, (g) => g[1].toUpperCase());
        styleObj[camelKey] = value.trim();
      }
    });
    return `style={{ ${Object.entries(styleObj).map(([k, v]) => `${k}: "${v}"`).join(', ')} }}`;
  });

  // Self closing tags
  jsx = jsx.replace(/<(img|hr|input|br|source|meta|link)([^>]*?)>/g, (match, tag, attrs) => {
    if (attrs.endsWith('/')) return match;
    return `<${tag}${attrs} />`;
  });

  return jsx;
}

const pagesFiles = fs.readdirSync(pagesDir).filter(f => f.endsWith('.html'));
let layoutSaved = false;

for (const file of pagesFiles) {
  const name = file.replace('.html', '');
  const ComponentName = name.charAt(0).toUpperCase() + name.slice(1);
  const htmlContent = fs.readFileSync(path.join(pagesDir, file), 'utf-8');
  const $ = cheerio.load(htmlContent);

  $('#watermark').remove();
  $('script').remove();

  // Extract content dynamically: find navbar-container, get its siblings that are NOT absolute elements or sidebars
  const contentNode = $('.navbar-container').siblings().filter((i, el) => {
    const $el = $(el);
    return !$el.hasClass('sidebar-container') &&
      !$el.hasClass('absolute') &&
      $el.prop('tagName') !== 'STYLE' &&
      $el.prop('tagName') !== 'SCRIPT' &&
      !$el.hasClass('pointer-events-none');
  });

  const mainContent = jsxify($.html(contentNode) || '');

  const pageTsx = `import React from 'react';

export default function ${ComponentName}() {
  return (
    <>
      ${mainContent}
    </>
  );
}
`;

  fs.writeFileSync(path.join(pagesOutDir, `${ComponentName}.tsx`), pageTsx);
  console.log(`Generated pages/${ComponentName}.tsx`);

  // Extract layout from the first page (home)
  if (!layoutSaved && name === 'home') {
    const rootClone = cheerio.load($('#root').html());

    const layoutContentNode = rootClone('.navbar-container').siblings().filter((i, el) => {
      const $el = rootClone(el);
      return !$el.hasClass('sidebar-container') &&
        !$el.hasClass('absolute') &&
        $el.prop('tagName') !== 'STYLE' &&
        $el.prop('tagName') !== 'SCRIPT' &&
        !$el.hasClass('pointer-events-none');
    });

    layoutContentNode.replaceWith('{children}');

    let layoutHtml = rootClone.html();

    // Replace anchor links with React Router links
    layoutHtml = layoutHtml.replace(/href="\/preview\/e4b07f48-862e-42b3-8381-4366a484b124\/6957566"/g, 'to="/"');
    layoutHtml = layoutHtml.replace(/href="\/preview\/e4b07f48-862e-42b3-8381-4366a484b124\/6957566\/(.*?)"/g, 'to="/$1"');

    // Switch <a> tags that use "to=" to <Link> tags
    layoutHtml = layoutHtml.replace(/<a([^>]*)to="([^"]*)"([^>]*)>([\s\S]*?)<\/a>/g, '<Link$1to="$2"$3>$4</Link>');

    let layoutJsx = jsxify(layoutHtml);
    // Fix the string replacing trick since {children} will be quoted if it got wrapped
    layoutJsx = layoutJsx.replace(/'{children}'/g, '{children}').replace(/"{children}"/g, '{children}');

    const layoutTsx = `import React from 'react';
import { Link } from 'react-router-dom';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      ${layoutJsx}
    </>
  );
}
`;
    fs.writeFileSync(path.join(componentsDir, 'Layout.tsx'), layoutTsx);
    console.log('Generated components/Layout.tsx');
    layoutSaved = true;
  }
}

// Generate App.tsx router setup
const appTsx = `import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Clothes from './pages/Clothes';
import Design from './pages/Design';
import About from './pages/About';
import Settings from './pages/Settings';
import Account from './pages/Account';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/clothes" element={<Clothes />} />
          <Route path="/design" element={<Design />} />
          <Route path="/about" element={<About />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/account" element={<Account />} />
        </Routes>
      </Layout>
    </Router>
  );
}
`;

fs.writeFileSync(path.join(srcDir, 'App.tsx'), appTsx);
console.log('App.tsx configured with router!');
