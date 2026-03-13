import fs from 'fs';
import * as cheerio from 'cheerio';

const htmlContent = fs.readFileSync('extracted_pages/clothes.html', 'utf-8');
const $ = cheerio.load(htmlContent);

const nav = $('.navbar-container');

const contentNode = nav.siblings().filter((i, el) => {
    const $el = $(el);
    return !$el.hasClass('sidebar-container') &&
        !$el.hasClass('absolute') &&
        $el.prop('tagName') !== 'STYLE' &&
        $el.prop('tagName') !== 'SCRIPT' &&
        !$el.hasClass('pointer-events-none');
});

// Since cheero .html() on a selection might not return the outerHTML of the matched elements,
// we map it correctly. Or better yet:
const extractedHtml = cheerio.load('<div></div>')('div').append(contentNode.clone()).html();

console.log(extractedHtml.substring(0, 100)); // Should print the outerHTML
