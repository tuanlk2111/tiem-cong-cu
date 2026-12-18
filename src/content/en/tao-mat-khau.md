---
description: Free strong password generator using your browser's cryptographically secure random generator. Choose length 6–64, uppercase, lowercase, digits, symbols and avoid look-alike characters.
---
## Why you need strong passwords

Millions of accounts are taken over every day, and most of the time it is not because of brilliant hackers but because passwords are easy to guess: birthdays, pet names, "123456", or one password reused everywhere. When one website leaks its data, criminals immediately try the same email and password on email providers, social networks and banks.

The **password generator** on TiemTool creates long, truly random passwords that are hard to crack even for powerful computers. Passwords are generated with the **cryptographically secure random number generator** built into your browser, right on your device. No password is ever sent or stored anywhere.

## How to generate a password

1. Drag the **Length** slider to choose between 6 and 64 characters. At least 16 is recommended.
2. Choose the character sets: **A–Z** (uppercase), **a–z** (lowercase), **0–9** (digits) and **Symbols** such as `! @ # $ %`.
3. Tick **Avoid look-alikes (O0Il1)** if you will need to read or type the password by hand.
4. Set **How many** if you want several passwords at once, up to 20.
5. Check the estimated **strength** shown under the password.
6. Regenerate until you are happy, then **Copy** it and save it in your password manager.

## How strength is estimated

The tool estimates strength in **bits of entropy**: the number of guesses needed, expressed as a power of two. The formula is the length multiplied by the base-2 logarithm of the number of possible characters. For example, a 16-character password using all four sets (about 85 characters) has roughly 103 bits of strength.

- **Below 50 bits: weak.** Could be cracked quickly if an attacker obtains the password hash.
- **50 to 80 bits: good.** Enough for many everyday accounts.
- **Above 80 bits: very strong.** Suitable for your main email, banking, password manager and admin accounts.

This figure only holds for randomly generated passwords. Passwords people invent, even long ones, usually follow patterns and are much weaker than the formula suggests.

## Rules for using passwords safely

- **A different password for every account.** This is the single most important rule. One leaked site then cannot unlock your other accounts.
- **Length beats complexity.** Adding four characters increases strength more than adding a symbol.
- **Use a password manager** to store and autofill passwords. You only need to remember one strong master password. Most browsers and phones now include one.
- **Turn on two-factor authentication** for email, social media and banking. Even if a password leaks, an attacker still needs the code from your phone.
- **Never send passwords** by text message or email, or keep them in unencrypted notes.
- **Change a password immediately** when a service you use reports a data breach.

## When to drop symbols or look-alike characters

Some older systems reject special characters or accept only a few. In that case, turn off symbols and **increase the length** to compensate. For Wi-Fi passwords you read out to guests or type on a TV remote, avoiding look-alikes prevents confusing zero with the letter O or one with lowercase L. Better still, make a Wi-Fi QR code with the [QR code generator](/en/qr-code-generator/) so guests can simply scan to connect.

## How the passwords are generated

The tool uses the browser's `crypto.getRandomValues` function, the same source of randomness security applications use to create encryption keys. Unlike the ordinary random functions in programming languages, it is designed to be unpredictable. Each character is chosen independently from the character sets you enabled. The whole process happens in the browser, and keeps working even if you disconnect from the internet after the page has loaded.

## Passphrases: an alternative

A passphrase made of four to six random, unrelated words, such as "copper-lantern-orbit-pickle-meadow", is also very strong and much easier to remember and type than a jumble of symbols. The key is that the words must be chosen at random, not taken from a song lyric, quote or phrase that means something to you. Passphrases are a great choice for the few passwords you must actually memorise, such as your password manager's master password or your computer login.

## What makes a password weak

- **Personal information** such as names, birthdays, phone numbers or addresses, which can often be found on social media.
- **Dictionary words with predictable tweaks**, like "Password1!" or "Summer2026", which cracking tools try early.
- **Keyboard patterns** such as "qwerty" or "1qaz2wsx".
- **Reuse**, which turns one breach into many.

## Where to store your new password

The safest place is a password manager: those built into modern browsers and phones, or a dedicated app. Avoid sticky notes, spreadsheets and messages to yourself. If you must write a password down, keep it somewhere physically secure and never alongside the account name.

## Frequently asked questions

### Does TiemTool know the password I just generated?

No. Passwords are created and displayed on your device, never sent to a server and not saved in the browser. When you reload the page, the old password is gone.

### How long should a password be?

At least 12 characters for ordinary accounts, and 16 or more for your main email, banking and other important accounts.

### Do I need to change passwords regularly?

Modern security guidance no longer requires periodic changes if a password is strong and has not been exposed. Change it when something looks suspicious or a service reports a breach.

### How can I check whether my password has been leaked?

Many password managers and browsers include a breached-password check. If you get a warning, change that password everywhere you used it.
