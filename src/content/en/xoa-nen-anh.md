---
description: Remove image backgrounds with AI, free and in your browser. Cut out people, products and pets, save a transparent PNG or change the background colour.
---
## What does an AI background remover do?

Removing a background means separating the subject of a photo, such as a person, a product or a pet, from everything behind it. It used to take an image editor and a lot of patience: trace the outline with a pen tool, clean up the hair, then export a transparent file. The TiemTool **Background remover** hands that job to an AI model. Choose an image, the model works out what the subject is, and a few seconds later you have a clean cut-out.

Unlike most background removal sites, your photo is **never uploaded to a server**. The page downloads the AI model to your browser and runs it on your own device. That is why there is no limit on the number of images, no watermark and no charge for the full-size result.

## How to remove a background

1. Choose or drop a JPG, PNG or WebP image in the box at the top.
2. The first time, wait for the AI model to download. It is about 90 MB, and your browser keeps it so later runs start much faster.
3. Check the result on the checkerboard. The checkered area is transparent.
4. Keep the background **transparent**, or choose **white**, **black**, **ID photo blue** or any other colour.
5. Press **Download PNG**. The file keeps the original dimensions, except for very large photos over 16 megapixels, which are scaled down a little.

The **Show original** button lets you compare before and after, which is handy for checking tricky areas such as hair, straps and handles.

## What can you use the cut-out for?

- **Online selling**: put products on a plain white background for a marketplace listing or your own shop.
- **ID and profile photos**: switch the backdrop to white or blue. Check the rules first, since some documents require a photo taken against a real backdrop.
- **Covers, banners and thumbnails**: place a person on a designed background in Canva, PowerPoint or a video editor.
- **Your own logo or signature**: lift it off the paper so you can place it in a document.
- **Stickers**: turn pictures of pets and friends into stickers for chat apps.

## Tips for a cleaner result

- **Start with a clear subject.** One well-lit subject in focus gives the neatest edge.
- **Separate the colours.** A white shirt against a white wall is hard. If you can retake the photo, pick a backdrop in a different colour.
- **Crop first.** When the subject fills only a small corner, crop closer so the model can see more detail.
- **Use the original file.** Images that have been shared through social apps are compressed and have rougher edges. You can run them through the [image upscaler](/en/image-upscaler/) first.
- **Try a coloured background.** Leftover edges are easier to spot on a dark or strong colour, so click through a few before downloading.

## Why is the download a PNG?

JPG cannot store transparency, so empty areas would be filled with white or black. **PNG** stores how transparent every pixel is, which lets soft edges such as hair blend into a new background. If you need a JPG, choose the white background first and convert the file afterwards.

## Limits to know about

- The model keeps whatever it considers prominent. With several people or objects it may keep the whole group, or drop something in the foreground.
- Transparent things such as glass, veils, smoke and water are still difficult.
- There is no brush yet for adding or erasing areas by hand.
- Older phones and slower computers take longer and can run out of memory. If that happens, close some tabs and try again.

## Checking a cut-out before you publish it

A cut-out that looks fine at thumbnail size can still show small flaws on a product page. Take half a minute to check it:

- Look at the **outline** on both a white and a dark background. A thin halo in the old background colour is the most common flaw.
- Check **gaps** that should be see-through, such as the space between an arm and the body, or inside a bag handle.
- Make sure nothing that belongs to the subject is **missing**, such as shoelaces, earrings or a cable.
- If something is off, crop the photo closer to the subject and run it again. A tighter crop often fixes it.

## The technology behind it

The tool uses **ISNet**, an open-source segmentation model released under the Apache 2.0 licence, running on ONNX Runtime Web. The model file is downloaded from Hugging Face, which receives an ordinary file request and nothing about your image.

## Frequently asked questions

### Is it free?

Yes. There is no charge, no limit on the number of images, no sign-up and no watermark.

### Are my photos uploaded?

No. Your image is opened and processed inside the browser. The only download is the AI model, which travels from the internet to your device.

### Why is the first run slow?

The page has to fetch a model of about 90 MB. On a typical home connection that takes from a few seconds to about a minute. After that the browser reuses its saved copy.

### Does it work on a phone?

Yes, in an up-to-date browser on a phone with enough free memory. Use Wi-Fi for the first run to save mobile data.

### How do I put another picture behind the subject?

Download the transparent PNG, then place it over your background picture in Canva, PowerPoint or any photo app you like.
