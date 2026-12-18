---
description: Preview your Open Graph share card before posting to Facebook, LinkedIn, X or WhatsApp. Write the title and description, add an image and copy ready-made og and twitter meta tags.
---
## What is Open Graph and why does it matter?

Whenever you paste a link into Facebook, LinkedIn, X, WhatsApp, Slack or Telegram, the app shows a "card" with a large image, a title and a line or two of description. That card does not appear by magic: it comes from the **Open Graph** tags (OG for short) in the `head` of the web page. If a page has no OG tags, the platform has to guess, and the result is often a truncated title, a random sentence as the description, or a tiny logo blown up into a blurry image.

A good-looking share card can decide whether people click your post or scroll past. For online shops, news sites and personal blogs, getting Open Graph right is the simplest way to earn more clicks from social media without spending anything on ads.

The **Open Graph preview** tool on TiemTool lets you write the title and description, choose an image, see the share card instantly, and copy the meta tags to paste into your page.

## How to use the Open Graph preview

1. Enter the **title** you want people to see. The counter below shows how long it is against a 60-character guideline.
2. Enter the **page URL**. The domain appears in the corner of the card, just as it does on social networks.
3. Write a short, compelling **description**. The counter compares it with a 160-character guideline.
4. Click to choose a **share image** from your device and see it inside the card. The image is only read by your browser and is never uploaded.
5. Review the preview and adjust the wording until you are happy.
6. Copy the generated **meta tag code** and paste it into the `head` of your page.

The code includes `og:type`, `og:url`, `og:title`, `og:description`, `og:image` and a set of `twitter:card` tags so that X shows a large image card too. Remember to replace the image path in `og:image` with the real address of the image on your server.

## The Open Graph tags that matter most

- **og:title**: the headline on the card. Write it like a news headline that states the benefit, roughly 40 to 60 characters.
- **og:description**: one or two sentences that summarise the content and spark curiosity. Many platforms show only the first 100 to 160 characters.
- **og:image**: the picture shown when the link is shared. It is the most eye-catching part of the card and has the biggest effect on clicks.
- **og:url**: the canonical address of the page, so shares are counted in one place.
- **og:type**: the kind of content, usually `website` for a home page and `article` for a post.
- **twitter:card**: set to `summary_large_image` so X shows a big image rather than a small square thumbnail.

## The right share image size

The most widely recommended size is **1200 × 630 pixels**, an aspect ratio of about 1.91 : 1. Images in this ratio look good on Facebook, LinkedIn, X and most messaging apps. When designing the image:

- Keep text and key details in the **centre**, because some apps crop the sides or show a square version.
- Use **large text and few words**. On a phone the card is small and tiny lettering is unreadable.
- Keep the file reasonably small, under about 1 MB, so platforms fetch it quickly and do not skip it.
- Use **JPG or PNG** to be safe, as not every platform handles WebP well.

To work out new dimensions while keeping the same ratio, try the [proportion calculator](/en/proportion-calculator/).

## Writing titles and descriptions that get clicks

Your card competes with hundreds of other posts in the feed. A few principles help it stand out:

- **Lead with the benefit**: "Convert PDF to Word free, formatting kept" is clearer than "Document conversion tool".
- **Use specific numbers**: "7 tips", "in 30 seconds", "save 50%" help readers picture the value immediately.
- **Do not repeat the title in the description**: add new information, such as who it is for or what they will learn.
- **Avoid ALL CAPS** and strings of exclamation marks, which look like spam.
- **Match the page**: a card that over-promises leads to quick exits and less trust next time.

The [Convert case](/en/convert-case/) tool helps tidy up capitalisation, and the [emoji picker](/en/emoji/) is handy if you want one small symbol to add some personality.

## Why is Facebook still showing the old card?

After updating your Open Graph tags, you may find that Facebook or LinkedIn still shows the old title and image. That is because platforms **cache** page information for a while. To refresh it, use the official sharing debugger each platform provides for developers: enter your URL and ask it to scrape the page again. Also check that the `og:image` URL is **absolute**, starting with `https://`, and that the image can be fetched without logging in.

To confirm the tags are really in your page, open the page source and paste it into the [meta tags checker](/en/meta-tags-checker/). It lists the tags it finds and flags what is missing.

## Limitations

The preview imitates a typical share card layout rather than reproducing every platform pixel for pixel. Each network trims text and rounds corners slightly differently, and they change their designs from time to time. The tool also does not fetch tags from an existing URL, because that requires a server in the middle; instead you write the tags here or paste your page source into the meta tags checker.

## Frequently asked questions

### Is the image I choose uploaded?

No. Your browser reads it only to show the preview on your device. For real use, upload the image to your website hosting and put its address in the `og:image` tag.

### Should og:title match my page title?

Not necessarily. The `title` tag serves search results, while `og:title` serves social media. You can make `og:title` a little more conversational, as long as it stays true to the page.

### Does Open Graph improve Google rankings?

Open Graph is not a direct ranking factor. But attractive cards earn more clicks and shares, which brings more readers and more chances of being mentioned by other sites.

### Does every page need its own share image?

Ideally, yes. A specific image for each article or product helps people recognise the content instantly. Until you have one, set a branded default image for the whole site so platforms do not pick a random picture.
