---
description: Free hash generator: create MD5, SHA-1, SHA-256 and SHA-512 hashes from text with UTF-8 encoding. Updates as you type, optional uppercase output, one-click copy.
---
## What is a hash?

A **hash** is a fixed-length string calculated from input data by an algorithm called a hash function. Whether the input is a single letter or an entire book, the output always has the same length for a given algorithm. Change just one character of the input and the hash changes completely. And crucially, you cannot work backwards from a hash to the original data.

Those properties make hashes useful all over computing: checking that a downloaded file is intact and untampered, creating identifiers for data, digital signatures, storing passwords safely and comparing large blocks of data quickly.

The **hash generator** on TiemTool calculates the four most common hashes, **MD5, SHA-1, SHA-256 and SHA-512**, for any text you enter, right in your browser.

## How to generate a hash

1. Type or paste text into the **Text** box.
2. All four hashes appear below and update with every character you type.
3. Tick **Uppercase** if the system you are working with expects hashes in capital letters.
4. Click **Copy** next to the hash you need.

Text is encoded as **UTF-8** before hashing, the same way most programming languages and web systems handle it. So strings with accented letters or emoji give results that match PHP, Python, Node.js or command-line tools using UTF-8.

## Comparing the hash algorithms

**MD5** produces a 32-character hexadecimal string (128 bits). It is old, very fast and still widely used to check file integrity or generate identifiers. However, MD5 is **no longer secure** for security purposes, because researchers have found ways to create two different inputs with the same hash.

**SHA-1** produces a 40-character string (160 bits). It was once used widely in certificates and version control, but collisions have also been demonstrated. Do not use SHA-1 for new signatures or security features.

**SHA-256** produces a 64-character string (256 bits) and belongs to the SHA-2 family. It is today's standard choice for most needs: file verification, digital signatures, certificates and blockchains.

**SHA-512** produces a 128-character string (512 bits), also from the SHA-2 family, with a bigger safety margin and sometimes faster than SHA-256 on 64-bit machines.

If you are not sure which to choose, use **SHA-256**.

## Practical uses

- **Verifying downloads**: many software sites publish the SHA-256 hash of their installers. Compare it with the hash of the file you downloaded to make sure it is not corrupted or tampered with. (This tool hashes text; for files, use your operating system's built-in commands such as `certutil -hashfile` on Windows or `shasum -a 256` on macOS and Linux.)
- **Creating identifiers**: developers hash email addresses, URLs or content to create short, stable keys for caches or databases.
- **Comparing data**: instead of comparing two long texts character by character, compare their hashes.
- **Testing and debugging**: check that signatures and authentication codes produced by an application are what you expect.
- **Learning**: computer science students can see the "change one character, change the whole hash" effect for themselves.

## Hashes and passwords

A common misconception is that "a password hashed with MD5 is safe". In reality, common passwords have already been hashed and stored in huge lookup tables, so the MD5 or SHA hash of a weak password can be reversed in an instant. When building a system that stores passwords, developers should use slow, salted algorithms designed for the purpose, such as **bcrypt, scrypt or Argon2**, not MD5 or SHA directly.

For everyday users, the best protection is still a long, random, unique password for every account. You can create one with the [password generator](/en/password-generator/).

## Hashing versus encoding and encryption

Encryption (such as AES) is **two-way**: data is transformed and can be restored with the right key. Encoding (such as Base64) is also reversible, and needs no key at all. Hashing is **one-way**: there is no way to "unhash". Base64 is not even security, just a way of representing data that anyone can decode; try it in the [Base64 tool](/en/base64/).

## Why the same text can give different hashes

If your hash does not match the one you expected, the inputs are almost certainly different in some invisible way:

- **A trailing newline**: the command `echo "text" | md5sum` hashes the text plus a newline character. Use `echo -n` or `printf` to avoid it.
- **Extra spaces** at the start or end of the text.
- **Different line endings**: Windows uses two characters for a new line, macOS and Linux use one.
- **A different character encoding** than UTF-8 for accented letters.
- **Upper or lower case input**: "Hello" and "hello" give completely different hashes.

## Frequently asked questions

### Can an MD5 hash be decrypted?

In principle, no, because hashing is one-way. "MD5 decrypt" websites actually look up common strings in a database of precomputed hashes, so they only succeed with simple inputs.

### Why does my hash differ from another tool's?

Usually because the input differs: a trailing newline, extra spaces, different line endings or an encoding other than UTF-8. Check carefully for hidden characters.

### Is my text sent anywhere?

No. SHA hashes are calculated with the browser's built-in cryptography library, and MD5 is calculated with JavaScript running on your device.

### Is an uppercase hash different from a lowercase one?

No. They are two ways of writing the same hexadecimal value. Some systems expect uppercase and others lowercase, so the tool lets you choose.

### Can I hash a file?

The current version hashes text only. File hashing is on the list of planned improvements.
