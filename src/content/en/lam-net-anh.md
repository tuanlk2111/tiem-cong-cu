---
description: Upscale images 2x or 4x and sharpen blurry or compressed photos with free AI. Compare before and after, save PNG or JPG, all processed on your device.
---
## How does AI upscaling work?

When you enlarge a small picture the ordinary way, the computer splits each pixel into several similar ones and smooths them. The image gets bigger, but it stays soft, and jagged edges and compression blocks are still there. The **AI image upscaler** uses a model that has learned from a large number of blurry and sharp image pairs. It estimates what the detail should look like, redraws edges, lettering and surfaces more clearly, and cleans up noise and compression marks along the way.

Everything runs in your browser. Your image is not sent anywhere, there is no watermark, and you can use it as often as you like.

## How to use it

1. Choose or drop a JPG, PNG or WebP image.
2. Pick the output size: **Sharpen only** keeps the same dimensions, while **2x** and **4x** multiply the width and height.
3. Wait while the AI works part by part. The page shows the seconds left, and the image sharpens in front of you.
4. Drag the slider on the image to compare **Before** and **After**.
5. Press **Download PNG** for the best quality, or **Download JPG** for a smaller file.

You can change the size at any time and the page runs again on the same image.

## Which size should you pick?

- **Sharpen only**: the image is big enough but soft or blocky, such as a photo saved from a social app.
- **2x**: a sensible choice for most jobs, including small product shots, profile pictures and screenshots.
- **4x**: very small images, icons and illustrations that need to go on a banner or into print.

For example, a 500 x 400 image at 4x becomes 2000 x 1600, enough for a print of about 17 x 13.5 cm at 300 dpi.

## Which images work best?

The model is strongest on images that are **small, compressed or slightly soft**: web downloads, photos from older phones, drawings, product shots and screenshots with text. These are harder:

- **Motion blur** or missed focus. The AI tidies the edges but cannot rebuild a moment that was smeared.
- **Tiny faces** in group photos. When a face is only a few dozen pixels wide, the added detail may not look like the real person.
- **Text you can no longer read.** The model may draw crisp letters that are simply wrong.

Because the new detail is an estimate, do not use an enhanced image as evidence, to identify someone or to read a number plate.

## How long does it take?

It depends on the size of the original and on your device. On a 4-core computer without a graphics card, a 340 x 280 image took about 9 seconds in our test, and a one-megapixel image can take close to a minute. If your browser supports **WebGPU**, the tool uses the graphics card automatically to go faster. If that is not available, it falls back to the regular processor.

Images over 4 megapixels are scaled down before processing so your device is not overloaded. On iPhone and iPad the output is capped lower, because Apple's browser cannot draw very large images.

## PNG or JPG for the result?

**PNG** keeps every pixel exactly as the AI drew it and preserves transparency, so it is the right choice for logos, illustrations, screenshots and anything you will edit again. The files can be large: a 4x photo may come to tens of megabytes. **JPG** is much smaller and looks the same to most eyes for ordinary photos, which makes it better for websites, email and marketplace listings that limit upload size. If you are not sure, keep the PNG as your master copy and share the JPG.

## Tips for better results

- **Crop first, enlarge later.** Keep only the part you need and it will finish sooner.
- **Find the original.** A slightly soft original beats a screenshot of the same picture.
- **Do not run it over and over.** Enhancing an already enhanced image tends to make skin and surfaces look like plastic.
- **Need a cut-out?** Sharpen first, then use the [background remover](/en/remove-background/) for a smoother edge.

## The technology behind it

The tool uses the compact version of **Real-ESRGAN** (general x4v3), which is open source under the BSD licence. The model itself is only about 5 MB. The first run also downloads the engine that runs AI in the browser, which is then cached.

## Frequently asked questions

### Is it free?

Yes. There are no usage limits, no account and no watermark on the result.

### Is my image uploaded to a server?

No. Every step happens on your own device.

### Why does skin look a little too smooth?

The model removes noise while it sharpens, so skin can lose some natural texture. Try **Sharpen only** or **2x**, which look more natural than **4x**.

### Does it work with transparent PNGs?

Yes. Transparency is kept when you download a PNG. In a JPG the transparent areas become white.

### Can I process several images at once?

The tool handles one image at a time for now. If you need batches, send a request from the [About and contact](/en/about/#request) page.
