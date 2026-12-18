---
description: Free meta tags checker: paste a page's HTML source to list title, description, canonical, robots, viewport, Open Graph, H1 and lang, with warnings for missing or overlong tags.
---
## What are meta tags?

Meta tags are lines of code in the `head` of a web page. Visitors do not see them on screen, but search engines like Google, social networks and browsers all read them to understand what the page is about, how to display it and whether they are allowed to index it. A page with great content but missing meta tags is like a book without a cover: it is hard to tell what is inside before opening it.

The **meta tags checker** on TiemTool reads the HTML source you paste in, lists the tags that matter for SEO and social sharing, and highlights any that are **missing** or **too long**. Everything happens in your browser, so you can check pages still under development on your own machine or internal pages that are not public yet.

## How to check a page's meta tags

1. Open the page you want to check in a desktop browser.
2. Press **Ctrl + U** (on a Mac, **Cmd + Option + U**) to view the page source. You can also right-click and choose "View page source".
3. Press **Ctrl + A** to select everything, then **Ctrl + C** to copy it.
4. Paste it into the HTML source box and click **Check**.
5. Read the results table. Tags that pass are marked **OK**; missing or overlong tags are clearly labelled so you can fix them.

Note: on pages built entirely with JavaScript, the original source may not contain all the tags because they are added after the page runs. In that case, open your browser's developer tools, copy the rendered `html` element and paste that instead.

## Which tags does it check?

- **title**: the page title, shown as the large blue link in Google results and on the browser tab. The checker warns when it is over 60 characters, since Google usually truncates the rest.
- **description**: the snippet shown under the title in search results. The checker warns when it exceeds 160 characters.
- **canonical**: the preferred URL of the page, telling Google which version is the main one when the same content is reachable at several addresses.
- **robots**: instructions for search crawlers, for example `noindex` to keep the page out of search results.
- **viewport**: essential for the page to display properly on phones.
- **og:title, og:description, og:image**: the Open Graph tags that control share cards on Facebook, LinkedIn and messaging apps.
- **twitter:card**: the card style used when the page is shared on X.
- **h1**: the main visible heading. The checker lists every H1 it finds so you can see whether the page has exactly one.
- **lang**: the language declared on the `html` element, such as `en`.

## How to fix common meta tag problems

**Missing description.** Google will pick some random text from the page as the snippet, which is rarely compelling. Write one sentence of 120 to 160 characters that naturally includes the main keyword and tells readers what they will get.

**Title too long or duplicated.** Put the important keyword first, cut filler words and make sure every page has its own title. A reliable pattern is "Main topic | Brand name".

**No H1, or several.** Each page should have exactly one H1 describing its main content. Use H2 and H3 for subheadings.

**Missing canonical.** If a page can be reached at several addresses (with or without a trailing slash, with tracking parameters), declare a canonical URL pointing to a single address.

**Accidental noindex.** Many new sites forget to remove a `robots` tag set to `noindex` from their staging phase, so Google never indexes them. It is the first tag to check when a page does not appear on Google.

**Missing Open Graph image.** Prepare a 1200 × 630 image and draft the tags with the [Open Graph preview](/en/open-graph-preview/).

## Writing meta tags that work

Meta tags are not a magic trick that puts a page at the top, but they directly influence whether people click your result. Write for humans first: a clear title and a description that answers exactly what the searcher wants to know. Check lengths with the [word counter](/en/word-counter/), choose a short URL with the [slug generator](/en/slug-generator/), and make sure keywords are not stuffed with the [keyword density checker](/en/keyword-density/).

## Limitations

The checker analyses the code you paste rather than fetching a URL itself, because loading a page from another domain requires a server in the middle. That has an upside: you can check unpublished pages, and nobody knows which pages you are looking at. The tool focuses on the most common tags; it does not yet validate structured data (JSON-LD), hreflang or page speed.

## Frequently asked questions

### Why does Google show a different title from my title tag?

Google sometimes rewrites titles it finds too long, stuffed with keywords or out of step with the content. A concise title that matches the page and its H1 makes rewrites less likely.

### Do I still need a meta keywords tag?

No. Google has ignored the meta keywords tag for many years, so you do not need it and the checker does not look for it.

### Is a description longer than 160 characters penalised?

It is not penalised, but the extra text is usually cut off with an ellipsis. Put the most important information at the start of the sentence.

### Is the source code I paste stored?

No. It is analysed in your browser and disappears when you close the page.

### Can I check a page on my phone?

Yes, although viewing and copying source on a phone is fiddly. In Chrome on Android you can add `view-source:` in front of the URL to see the source, then copy it.
