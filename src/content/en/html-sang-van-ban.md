---
description: Convert HTML to plain text free: strip tags, scripts and styles, keep sensible line breaks for paragraphs and lists, and copy clean text in one click. Runs in your browser.
---
## Why convert HTML to plain text?

HTML is the language behind every web page. Besides the words readers see, HTML contains a lot of other material: opening and closing tags, attributes, JavaScript, CSS rules and hidden comments. When you only need the words, for counting, emailing, translating, archiving or importing into another system, all of that extra code becomes clutter.

The **HTML to plain text** tool on TiemTool cleans it up in one click. It removes every HTML tag, deletes the contents of `script`, `style` and `noscript` blocks entirely, and keeps the readable text with sensible line breaks for paragraphs, headings and lists. Everything runs in your browser; your code is never sent anywhere.

## How to use it

1. Copy the HTML you want to process. It could be the source of a whole page (Ctrl + U, then select all), the output of a blog editor, an email template or a snippet from your content management system.
2. Paste it into the **HTML code** box.
3. Click **Convert**. The clean text appears in the result area.
4. Click **Copy result** to paste it wherever you need it.

## How the tool processes HTML

Instead of simple find-and-replace rules that break easily, the tool uses the browser's own HTML parser to read the code exactly as it would when displaying a page. As a result:

- **Nested and unclosed tags**, and attributes containing angle brackets, are handled correctly.
- **Character entities** such as `&amp;`, `&nbsp;` and `&quot;` are turned back into the real characters.
- **JavaScript and CSS** are removed completely, so they never leak into the result as they do with some tools.
- **Line break tags** (`br`) become new lines; blocks such as paragraphs, headings, list items and table rows each go on their own line.
- **Extra whitespace** is collapsed and runs of blank lines are reduced, so the text is tidy.

Note that link addresses and attribute text such as image `alt` descriptions are not kept, since they are not part of the visible text.

## Typical uses

- **Counting words in web content**: take the content from your editor, convert it to plain text and paste it into the [word counter](/en/word-counter/) for an accurate length.
- **SEO analysis**: paste the plain text into the [keyword density checker](/en/keyword-density/) so tags do not skew the results.
- **Plain-text emails**: many email systems need both an HTML and a plain-text version; this gives you the second one in seconds.
- **Translation**: hand clean text to a translator or translation software, so tags are not mistranslated or broken.
- **Data import**: convert HTML product descriptions into plain text for spreadsheets, marketplaces or apps that do not accept HTML.
- **Archiving and quoting**: keep the content of a page for your notes without bulky markup.
- **Listening instead of reading**: send the clean text to [Text to speech](/en/text-to-speech/).

## Tips for cleaner results

- **Copy only the main content** when you can. Pasting the source of a whole page also brings in menus, footers and buttons. In your browser's developer tools you can select just the `article` element or content block and copy its inner HTML.
- **Check tables**: table content is split by row, with cells in the same row placed next to each other. If you need to keep the column structure, use a spreadsheet rather than plain text.
- **Tidy further with other tools**: once you have plain text, use [Convert case](/en/convert-case/) to normalise capitals, or the [slug generator](/en/slug-generator/) to turn a heading into a URL.

## Compared with copying from the browser

You can select text on a web page and copy it, but this often carries formatting (fonts, colours, links) when you paste into Word or an email, and selecting a long article accurately is fiddly. Converting from the HTML gives you precise control over the input, works with code that has not been published yet, such as drafts and email templates, and always produces plain text with no formatting attached.

## Limitations

The tool does not download a page from a URL, because browsers do not allow a page to read another domain's content without a server in between. You need to copy the HTML yourself. On pages whose content is created by JavaScript after loading, the original source may not contain the text; in that case copy the rendered HTML from developer tools. The tool outputs plain text only, not Markdown.

## A note on accessibility

If you find that important information only lives in image `alt` text or in link URLs, which this tool drops, consider whether that content should also appear in the visible text of your page. Visible, descriptive text helps every reader, including people using screen readers and search engines.

## Frequently asked questions

### Are links kept?

No. The result keeps the visible text of each link, but the URL is dropped. If you need a list of links, look at the source code directly.

### Is JavaScript in the HTML executed?

No. The code is parsed as a separate document and `script` elements are removed before the text is extracted, so nothing runs.

### Are accented characters handled correctly?

Yes. Accented letters are kept, and entities such as `&eacute;` are converted into the proper characters.

### Is there a size limit?

There is no fixed limit. The source of a typical web page is processed almost instantly; only extremely large files slow the browser down slightly.

### Is my code stored?

No. Everything stays in your browser and disappears when you close or reload the page.
