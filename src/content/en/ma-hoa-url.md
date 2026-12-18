---
description: URL encode (percent-encoding) and decode %XX strings back to readable text free. Full Unicode support, runs in your browser, one-click copy of the result.
---
## What is URL encoding?

Web addresses may only contain a limited set of characters: unaccented Latin letters, digits and a few symbols such as `-`, `_`, `.` and `~`. Anything else, including spaces, accented letters, non-Latin scripts, and characters like `&`, `?`, `#` or `/` when they appear inside a parameter value, must be converted to **percent-encoding**. Each character is replaced by a `%` followed by the hexadecimal code of its bytes. A space becomes `%20`, and the letter "é" becomes `%C3%A9`.

The **URL encode and decode** tool on TiemTool converts between the two forms in an instant: it turns any string into a form that is safe to put in a URL, or turns a hard-to-read `%XX` string back into normal text.

## How to use it

1. Paste the string into the **Input** box.
2. Click **Encode** to convert it to percent-encoding, or **Decode** to turn `%XX` sequences back into readable text.
3. Click **Copy result** to use it.

When decoding, a `+` sign is also treated as a space, because many web forms and search engines use plus signs for spaces in query strings.

## When do you need to encode a URL?

- **Building URLs with parameters**: when you add a search term, product name or any free text after the `?`, encode the value so it does not break the URL. A search for "shoes & bags" must become `shoes%20%26%20bags`; otherwise the `&` is read as the start of a new parameter.
- **Adding campaign tracking parameters**: campaign names, sources and ad content containing spaces or accents need encoding before going into a link.
- **Programming and API calls**: every user-supplied value sent in a query string should be encoded.
- **Creating share links**: social sharing buttons and `mailto:` email links usually take their content through parameters that need encoding.

## When do you need to decode a URL?

- **Reading non-English URLs**: when you copy the address of a page in another language, you often get a long string full of `%` signs. Decoding shows the original words.
- **Analysing logs and reports**: URLs in server logs and analytics tools are often encoded.
- **Debugging**: check that the parameters your application receives are what you expect.
- **Inspecting suspicious links**: decode a long link to see where it really points before clicking.

## Which characters are encoded?

The tool uses the encoding meant for **URL components** (the same as JavaScript's `encodeURIComponent`). Every character except unaccented letters, digits and the symbols `- _ . ! ~ * ' ( )` is encoded, including `:`, `/`, `?`, `&`, `=` and `#`. Text is encoded as UTF-8, so an accented letter usually becomes two `%XX` groups and many other scripts and emoji become three or four.

This means that if you paste a full address such as `https://example.com/search?q=web tools` and click Encode, the `https://` and slashes also become `%3A%2F%2F`. That is exactly right when you want to put the whole address inside **another URL as a parameter value**, for example in a redirect link. If you just want a valid link to open, encode only the individual values (the search term, the file name) and then assemble the URL.

## Tips to avoid common mistakes

- **Do not encode twice**: if a string already contains `%20` and you encode it again, it becomes `%2520` and the application receives the wrong data. When in doubt, decode first to see.
- **Use slugs for permanent URLs**: rather than letting accented titles become long encoded strings, create a clean slug with the [slug generator](/en/slug-generator/).
- **URL encoding is not Base64**: URL encoding only replaces unsafe characters and the rest stays readable, while Base64 turns all the data into a completely different string. Try it in the [Base64 tool](/en/base64/).
- **Encoding is not security**: anyone can decode `%XX` strings. Never put passwords or sensitive information in URLs.

## A quick reference of common codes

- Space: `%20`
- `&`: `%26`
- `=`: `%3D`
- `?`: `%3F`
- `/`: `%2F`
- `#`: `%23`
- `+`: `%2B`
- `@`: `%40`

Knowing a handful of these makes it much easier to read encoded URLs at a glance.

## Reserved and unreserved characters

The URL standard divides characters into two groups. **Unreserved** characters (letters, digits, `-`, `.`, `_` and `~`) can appear anywhere without encoding. **Reserved** characters such as `:`, `/`, `?`, `#`, `[`, `]`, `@`, `!`, `$`, `&`, `'`, `(`, `)`, `*`, `+`, `,`, `;` and `=` have special meanings in a URL, so they must be encoded when they appear as part of data rather than as structure.

## Frequently asked questions

### Why did my URL turn into strange characters when I copied it?

That is percent-encoding. Browsers display readable characters in the address bar, but when you copy the link it is converted to the standard encoded form. Paste it here and click Decode to read it.

### What does "This string cannot be decoded" mean?

The string contains a `%` that is not followed by two valid hexadecimal characters, or the bytes do not form valid UTF-8. Check that the string was not cut off when you copied it.

### What is the difference between %20 and +?

Both can represent a space. `%20` works anywhere in a URL, while `+` is mainly used in form query strings. The tool encodes spaces as `%20` and understands both when decoding.

### Is my data sent anywhere?

No. Encoding and decoding both run in your browser.
