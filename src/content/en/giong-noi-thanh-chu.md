---
description: Free AI speech to text in your browser. Transcribe meetings, lectures and voice notes from MP3, M4A, WAV or MP4, or record live. Audio stays on your device.
---
## Why turn speech into text?

Typing up an hour of audio by hand can take several hours. The **Speech to text** tool writes that first draft for you. Give it a recording, the AI listens part by part and writes down what it hears, and all that is left for you is to read it through and fix the mistakes.

What makes it different is that your audio is **never uploaded to a server**. Internal meetings, interviews and private notes are processed inside your browser. It is free, there are no minute quotas and you do not need an account.

## How to use it

1. Choose an audio or video file, or press **Record now** and allow the page to use your microphone.
2. Pick the **spoken language**. English is selected by default.
3. For Vietnamese you can also choose between the **Fast** and **More careful** models.
4. Press **Transcribe**. The first time, the page downloads the AI model, then the text appears part by part.
5. Review and edit the text in the box, then **Copy** it or **Download .txt**.

Tick **Show timestamps** if you want each part to begin with its start time, which makes it easier to check against the recording. Switching this option rebuilds the text, so choose it before you start editing.

## Which languages are supported?

English, Vietnamese, Chinese, Japanese, Korean, French, German, Spanish, Portuguese, Italian, Russian, Indonesian and Thai. All of them except Vietnamese share one multilingual **Whisper** model of about 80 MB. Accuracy varies: widely spoken languages with plenty of training data, such as English and Spanish, usually do better than Thai or Indonesian.

Vietnamese uses **PhoWhisper**, a version of Whisper that VinAI trained further on Vietnamese speech. In a small test of ours with read-aloud Vietnamese sentences, it made about half as many errors as the multilingual model of the same size. The careful version is a larger 250 MB download and runs about two to three times slower.

## How fast is it?

It depends on your device. In our test on a 4-core computer, one minute of audio took about 15 seconds with the fast model. Phones and older laptops take longer. The page shows how many parts are done and roughly how much time is left, and you can cancel at any point and keep what has been written so far.

## Tips for a more accurate transcript

- **Keep the microphone close.** Distance and echo matter more than the quality of the recorder.
- **Cut the noise.** Turn off music, fans and the TV before recording.
- **Take turns.** When two people talk over each other, the model usually catches only one of them.
- **Split very long files.** For recordings of several hours, cut them into parts of under an hour so your device does not run out of memory.
- **Keep the tab open.** Browsers can slow down hidden tabs, especially on phones.

## What to check afterwards

Treat an AI transcript as a **draft**. Look closely at:

- **Names** of people, companies and places.
- **Numbers**, dates and amounts. The Vietnamese model often writes numbers out in words.
- **Technical terms** and words borrowed from another language.
- **Quiet or noisy passages**, where the model may skip words or guess.

The tool does not tell speakers apart yet, and it does not export .srt subtitles.

## If the text looks wrong

- **The same phrase or nonsense appears.** Check the spoken language first. Picking the wrong one is the most common cause of a useless transcript.
- **Whole sentences are missing.** That part may be too quiet. Raise the volume in an audio editor, or move the microphone closer next time.
- **The page stops with an error.** The device has probably run out of memory. Close other tabs, or cut the file into shorter parts.
- **Nothing is found.** Play the file to make sure it really contains sound, since some screen recordings are saved without audio.

## What people use it for

- Writing **meeting minutes** from a recording.
- Turning **lectures and talks** into study notes.
- Turning a **podcast or video** into an article.
- Capturing ideas by voice instead of typing.
- Checking how long a speech is with the [word counter](/en/word-counter/).

You can also go the other way and have text read aloud with [text to speech](/en/text-to-speech/). If you record other people, ask for their permission first.

## Frequently asked questions

### Which file types can I use?

MP3, M4A, WAV, OGG, WebM, MP4 and anything else your browser can play. If a file gives an error, convert it to MP3 or M4A and try again.

### Is my recording sent anywhere?

No. The audio is decoded and processed on your device. The page only downloads the AI model from Hugging Face.

### Is there a length limit?

There is no hard limit, but long files need a lot of memory. Under an hour per run is safe on most computers. Use shorter clips on a phone.

### Does it work on a phone?

Yes, in a recent browser, though more slowly than on a computer. Use Wi-Fi for the first download.

### Can it transcribe song lyrics?

Results are usually poor, because the music covers the voice. The models were trained for ordinary speech.
