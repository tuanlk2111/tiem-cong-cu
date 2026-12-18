---
description: Free Base64 encoder and decoder with full Unicode (UTF-8) support. Convert files and images to Base64 data URLs right in your browser, without uploading anything.
---
## What is Base64?

**Base64** is a way of representing binary data, such as images, files or text encoded as bytes, using 64 safe characters: uppercase A–Z, lowercase a–z, digits 0–9 and the two symbols `+` and `/`, plus `=` for padding at the end. Because it only uses "harmless" characters, Base64 data can travel through email, URLs, JSON files, HTML and CSS without getting corrupted.

The trade-off is size: Base64-encoded data is about **33% larger** than the original, since every 3 bytes become 4 characters.

The **Base64 tool** on TiemTool encodes text to Base64, decodes Base64 back to text, and converts files and images into Base64 strings, all inside your browser.

## How to use it

**Encode text:**

1. Type or paste text into the **Input** box.
2. Click **Encode**. The Base64 string appears in the result area.
3. Click **Copy result**.

**Decode:**

1. Paste a Base64 string into the **Input** box.
2. Click **Decode** to see the original text.

**Convert a file to Base64:**

1. Click **Choose file** and select an image, document or any file.
2. The result is a **data URL** such as `data:image/png;base64,…`, ready to paste into the `src` attribute of an image tag or into CSS.

The file is read by your browser on your device and is not uploaded to any server.

## Correct Unicode handling

The browser's built-in Base64 functions only handle basic Latin characters and throw an error on letters like "é", "ü" or any emoji. Many online tools therefore give wrong results for non-English text. This tool converts text to **UTF-8 bytes** before encoding and decodes back as UTF-8, so "Héllo wörld" produces a string that matches the output of PHP, Python, Java or Node.js.

## Where Base64 is used

- **Embedding small images in HTML, CSS and email**: icons and small logos can be embedded as data URLs to save separate requests. Good for images of a few kilobytes; larger images should stay as separate files.
- **Sending files through APIs**: many web services accept attachments as Base64 strings inside JSON.
- **HTTP Basic authentication**: the username and password are joined and Base64-encoded in a request header.
- **JWT tokens**: the header and payload of a JSON Web Token are JSON encoded in URL-safe Base64. Decoding them helps when debugging. (That variant swaps `+` and `/` for `-` and `_`, which you may need to switch back before decoding.)
- **Email attachments**: attachments inside email messages are Base64-encoded.
- **Storing binary data** in configuration files or text-based databases.

## Base64 is not security

This is one of the most common misunderstandings. Base64 is **just a way of rewriting data**; there is no secret key. Anyone with a Base64 string can decode it in a second. Never use Base64 to "hide" passwords, API keys or personal information.

To check data integrity, use a hash from the [hash generator](/en/hash-generator/). For strong passwords, use the [password generator](/en/password-generator/). And if you only need to put special characters into a URL, [URL encoding](/en/url-encode-decode/) is a lighter option than Base64.

## Tips and gotchas

- **Whitespace and line breaks**: some systems split Base64 into lines of 76 characters. The tool trims spaces at the start and end, but if a string with line breaks in the middle fails to decode, remove those line breaks.
- **The `=` signs at the end** are padding; do not delete them.
- **Data URLs**: if you paste a full `data:…;base64,` string to decode, remove everything up to and including the comma first.
- **Large files**: the Base64 string of a file of several megabytes is very long and can make the browser sluggish when displayed. Base64 is best suited to small files.

## How Base64 works, briefly

Base64 takes the input three bytes (24 bits) at a time and splits them into four groups of six bits. Each six-bit group is a number from 0 to 63, which maps to one of the 64 characters in the alphabet. If the input length is not a multiple of three, the output is padded with one or two `=` characters so that its length is always a multiple of four. This is why Base64 output is predictable in size and why the padding matters when decoding.

## Base64 variants

Standard Base64 uses `+` and `/`. The **URL-safe** variant replaces them with `-` and `_` so the string can sit in a URL without encoding, and often drops the `=` padding. MIME Base64, used in email, inserts a line break every 76 characters. This tool uses the standard alphabet; convert URL-safe strings by swapping `-` for `+` and `_` for `/` before decoding.

## Frequently asked questions

### Why does decoding say "Invalid Base64 string"?

The string may contain characters outside the Base64 alphabet, be cut off at the end, contain line breaks in the middle, or use the URL-safe variant with `-` and `_`. Fix those points and try again.

### Why does decoding show strange characters?

The original data may not be text but an image or binary file, or the original text may have used an encoding other than UTF-8. The tool shows the result as UTF-8 text.

### Is the file I choose uploaded?

No. Your browser reads the file on your device and creates the Base64 string locally.

### Can I turn a Base64 string back into an image file?

You can paste a full data URL into your browser's address bar to view the image and then save it. A direct download option for decoded files is planned.
