---
description: Free developer and security tools: MD5 and SHA-256 hash generator, strong password generator, Base64 encoder, JSON formatter and Unix timestamp converter. Runs locally in your browser.
---
## Tools for developers and security-minded users

In a typical working day, a developer needs a handful of small operations: beautify a JSON string to read it, see which date a timestamp represents, decode a Base64 value, hash something to compare it, or generate a random password for a test account. Opening an editor or typing a command for each one can take longer than the task itself.

The **developer and security** tools on TiemTool bring those utilities together, ready the moment you open the page. More importantly, all processing happens **in your browser**: tokens, configuration keys and customer data inside your JSON are never sent to a server. That is something you should expect from any online tool you use with real data.

## The tools in this group

### MD5 and SHA hash generator

[Hash generator](/en/hash-generator/) calculates MD5, SHA-1, SHA-256 and SHA-512 at once for any text, encoded as UTF-8 so results match common programming languages. Includes an uppercase option and a copy button for each hash.

### Password generator

[Password generator](/en/password-generator/) creates random passwords with the browser's cryptographically secure random generator. Choose a length from 6 to 64, character sets, whether to avoid look-alike characters, up to 20 passwords at a time, and see the estimated strength.

### Base64 encode and decode

[Base64](/en/base64/) encodes and decodes text as UTF-8 with full Unicode support, and converts files or images into data URLs for embedding in HTML and CSS.

### JSON formatter

[JSON formatter](/en/json-formatter/) beautifies with 2 spaces, 4 spaces or tabs, minifies to a single line, and reports syntax errors with their position.

### Unix timestamp converter

[Unix timestamp converter](/en/unix-timestamp/) shows the current timestamp and converts timestamps in seconds or milliseconds to local time, UTC and ISO 8601, and back again.

## Common scenarios

**Debugging an API.** The response is one long line of JSON: paste it into the formatter. A `created_at` field is a number: convert it with the timestamp tool. A field is Base64-encoded: decode it to see the content.

**Inspecting a JWT.** The middle part of a JWT is JSON encoded in URL-safe Base64. Decode and format it to see the claims, and convert the `exp` field to a date to see when it expires.

**Checking integrity.** Compare the SHA-256 hash of a configuration string across two environments to make sure they match.

**Preparing test data.** Generate passwords for test accounts, create timestamps for future moments and minify JSON to paste into environment variables.

**Web work.** Encode URL parameters with [URL encode and decode](/en/url-encode-decode/), create permalinks with the [slug generator](/en/slug-generator/) and check page tags with the [meta tags checker](/en/meta-tags-checker/).

## Encoding, hashing and passwords: know the difference

These ideas are often confused, which leads to avoidable security mistakes:

- **Base64 is an encoding**, with no key; anyone can decode it. Use it to transport data, never to hide information.
- **Hashing is one-way**; the original data cannot be recovered. Use it for integrity checks and identifiers. MD5 and SHA-1 are no longer safe for security purposes; use SHA-256 or stronger.
- **Storing passwords** in a system requires slow, salted algorithms built for the job, such as bcrypt, scrypt or Argon2, not plain MD5 or SHA.
- **User passwords** should be long, random and unique per service, kept in a password manager and paired with two-factor authentication.

## Why local processing matters for developers

Many data leaks begin with someone pasting an API key or customer records into a convenient online tool. These tools use browser APIs such as Web Crypto, JSON, TextEncoder and FileReader to do the work locally. You can verify it yourself in the Network tab of your browser's developer tools: as you type, no requests are sent.

## Handy habits

- Keep a **separate browser profile** or private window for tools you use with sensitive data, so nothing is autofilled or remembered.
- Strip **secrets and personal data** from JSON before sharing it with colleagues or in support tickets.
- Prefer **SHA-256** whenever you choose a hash for something new.
- Store **timestamps in UTC** and convert to local time only when displaying.
- Generate **unique passwords** for every test account and rotate them when a project ends.

## Built on web standards

Every tool in this group relies on standard browser features rather than custom server code. The hash generator uses the Web Crypto API for SHA algorithms. The password generator uses the same secure random source. The Base64 tool uses TextEncoder and TextDecoder for correct UTF-8 handling and FileReader to read local files. The JSON formatter uses the browser's native JSON parser, which is fast and strictly follows the specification. The timestamp converter relies on the JavaScript Date object and your device's time zone settings. Because these are standard, well-tested parts of every modern browser, the results are consistent with what your own code would produce, and the tools keep working for years without depending on any external service.

## Frequently asked questions

### Do the tools work offline?

Once the page has loaded, the tools keep working even if you disconnect, because no server is involved.

### Are the generated passwords random enough?

Yes. The tool uses `crypto.getRandomValues`, the secure randomness source security software uses to create keys.

### Will the hashes match the commands on my machine?

Yes, as long as the input is identical and UTF-8 encoded. Note that `echo` usually adds a trailing newline, which changes the hash; use `echo -n` or `printf`.

### Can I suggest more developer tools?

We add new tools regularly based on real needs. Utilities such as a JWT decoder, UUID generator and colour converter are on the list being considered.
