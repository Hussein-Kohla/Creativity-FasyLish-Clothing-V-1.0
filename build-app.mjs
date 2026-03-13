import fs from 'fs';
import * as cheerio from 'cheerio';

const htmlString = fs.readFileSync('../rendered-full.html', 'utf-8');
const $ = cheerio.load(htmlString);

$('#watermark').remove();
$('script').remove();

// Get the inner HTML of the root element
let jsxString = $('#root').html();

// Regex conversions for JSX
jsxString = jsxString.replace(/class=/g, 'className=');
jsxString = jsxString.replace(/for=/g, 'htmlFor=');
jsxString = jsxString.replace(/<!--[\s\S]*?-->/g, '');

// Convert specific style to React style object for the grid
jsxString = jsxString.replace(
    /style="background-image:([^"]+); background-size:([^"]+);"/g,
    "style={{ backgroundImage: '$1', backgroundSize: '$2' }}"
);
// Remove all other style attributes to avoid parsing errors
jsxString = jsxString.replace(/style="[^"]*"/g, '');

// Fix self closing tags
jsxString = jsxString.replace(/<img(.*?)>/g, (match, p1) => {
    if (p1.endsWith('/')) return match;
    return `<img${p1} />`;
});
jsxString = jsxString.replace(/<br>/g, '<br />');
jsxString = jsxString.replace(/<hr(.*?)>/g, (match, p1) => {
    if (p1.endsWith('/')) return match;
    return `<hr${p1} />`;
});
jsxString = jsxString.replace(/<input(.*?)>/g, (match, p1) => {
    if (p1.endsWith('/')) return match;
    return `<input${p1} />`;
});

const appTsx = `
import React from 'react';

export default function App() {
  return (
    <>
      ${jsxString}
    </>
  );
}
`;

fs.writeFileSync('src/App.tsx', appTsx);
console.log('App.tsx successfully generated!');
