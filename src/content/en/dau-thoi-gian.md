---
description: Convert Unix timestamps (epoch time) to dates and back, see the current timestamp in seconds, and view local time, UTC and ISO 8601. Detects seconds or milliseconds automatically.
---
## What is a Unix timestamp?

A **Unix timestamp** (also called epoch time or POSIX time) is the number of seconds that have passed since **00:00:00 on 1 January 1970, UTC**. For example, `1767225600` is midnight UTC on 1 January 2026.

Representing time as a single number is very convenient for computers: it is easy to store, easy to compare and easy to subtract to find durations, and it does not depend on time zones or each country's date format. That is why timestamps are everywhere: databases, server logs, APIs, login tokens and file systems.

The **Unix timestamp converter** on TiemTool shows the current timestamp and converts in both directions between timestamps and human-readable dates.

## How to use it

**See the current timestamp:** the top box shows the current number of seconds, updating every second, along with your local time. Click **Copy timestamp** to grab the number.

**Convert a timestamp to a date:**

1. Paste the number into the **Timestamp to date** box.
2. The result appears below in five forms: local time, UTC, ISO 8601, seconds and milliseconds.

The tool detects the unit automatically: numbers below 100 billion are treated as **seconds**, larger ones as **milliseconds**. So you can paste a 10-digit timestamp from PHP or Python, or a 13-digit one from JavaScript or Java, and get the right answer.

**Convert a date to a timestamp:**

1. Pick a date and time in the **Date to timestamp** box.
2. The result appears in every form; the **Seconds** line is the Unix timestamp you need.

The date and time you pick are interpreted in **your device's time zone**.

## Seconds or milliseconds?

This is the most common source of confusion when working with timestamps:

- **Seconds (10 digits)**: used by Unix and Linux, PHP (`time()`), Python (`time.time()`, integer part), MySQL (`UNIX_TIMESTAMP()`) and many web APIs.
- **Milliseconds (13 digits)**: used by JavaScript (`Date.now()`), Java (`System.currentTimeMillis()`) and many logging systems.

If you pass a millisecond timestamp to a function expecting seconds, you land tens of thousands of years in the future; the other way round, you get a date in January 1970. If you see a strange result like that, check the unit.

## Time zones and timestamps

A timestamp always identifies **one single instant worldwide**. The same number shows 2 pm in Bangkok and 7 am in London in winter. Time zones only affect how it is displayed, never the number itself. This is why systems should store times as timestamps or in UTC and convert to local time only when showing them to users.

Daylight saving time adds another wrinkle: in regions that use it, local clocks jump forward or back an hour, so some local times happen twice and others never happen at all. Timestamps avoid this problem entirely, which is another reason to store them rather than local times.

## The ISO 8601 format

Besides timestamps, ISO 8601 is the international standard for writing dates as text, for example `2026-01-01T00:00:00.000Z`. The `T` separates date and time, and the `Z` means UTC. The format is widely used in JSON, APIs, sitemaps and structured data. The tool shows the ISO form ready to copy.

## Practical uses

- **Debugging**: read time columns in databases, error logs and JSON from APIs. If the JSON is hard to read, beautify it first with the [JSON formatter](/en/json-formatter/).
- **Checking expiry**: login tokens (JWT) have an `exp` field holding the expiry timestamp. Convert it to a date to see whether the token is still valid.
- **Scheduling**: create a timestamp for a future moment to schedule notifications, launches or timers.
- **Measuring durations**: subtract two timestamps and divide by 86,400 to get the number of days.
- **Unique file names**: add a timestamp to backup file names so they never clash.

## The year 2038 problem

Many older systems store timestamps as signed 32-bit integers, whose maximum value of 2,147,483,647 corresponds to 19 January 2038. After that moment the number overflows and wraps around to 1901. Most modern systems have moved to 64-bit numbers, but it remains something to watch for in embedded devices and legacy software.

## Timestamps in code

Getting the current timestamp is a one-liner in most languages: `Math.floor(Date.now() / 1000)` in JavaScript, `int(time.time())` in Python, `time()` in PHP, `date +%s` in a Linux or macOS terminal, and `UNIX_TIMESTAMP()` in MySQL. Converting back is just as simple, but each language has its own rules about time zones, so this tool is a handy way to double-check results while you work.

## Quick reference

- One minute is 60 seconds, one hour 3,600, one day 86,400 and one week 604,800.
- A 30-day month is 2,592,000 seconds and a 365-day year is 31,536,000.
- Timestamp 1,000,000,000 was reached on 9 September 2001, and 2,000,000,000 will arrive in May 2033.

These numbers make it easy to add or subtract time from a timestamp in your head or in a spreadsheet formula.

## Frequently asked questions

### Do timestamps include leap seconds?

No. Unix time ignores leap seconds; every day is counted as exactly 86,400 seconds.

### What does a negative timestamp mean?

A negative timestamp represents a moment before 1970. For example, `-86400` is 31 December 1969 UTC.

### Why does my local time differ from a colleague's abroad?

The tool displays times in each device's own time zone. Compare the UTC or ISO 8601 lines, which are identical everywhere.

### Is the clock accurate?

The tool uses your device's clock. If that clock is wrong, the current timestamp will be wrong too. Most devices synchronise their time over the internet, so the error is tiny.
