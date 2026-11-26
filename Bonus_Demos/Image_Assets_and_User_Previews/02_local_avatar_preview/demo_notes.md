# Demo Notes: Local Avatar Preview

**Lecture placement:** After image efficiency and before real-upload architecture  
**Estimated time:** 14-18 minutes  
**Starting state:** Profile editor with a developer-provided default avatar

## Purpose

Demonstrate a safe beginner front-end pattern for selecting, validating,
previewing, replacing, and clearing a local image. Establish repeatedly that the
selected file is not copied into `assets/`, uploaded, or persisted.

## Recorded Build Sequence

1. Run the page with the default application-owned avatar.
2. Identify the disclosure that the feature is preview-only.
3. Add the file input and `accept="image/*"`.
4. Listen for the input's `change` event.
5. Read the first selected `File`.
6. Validate the MIME type and a 4 MB size limit.
7. Create an object URL and assign it to the preview image.
8. Update the image alternative text and visible status.
9. Select a second valid image and revoke the first object URL.
10. Clear the preview and restore the developer-provided default.
11. Select an invalid or oversized file and inspect the visible error.
12. Refresh the page to prove the selected preview was not persisted.

## Code To Explain

```js
const [file] = fileInput.files;
```

* The browser provides a `FileList`.
* This demonstration handles only the first selected file.

```js
if (!file.type.startsWith("image/")) {
  return "Choose an image file.";
}
```

* This is a useful front-end check, not a security guarantee.
* A production backend must independently validate uploaded content.

```js
currentObjectUrl = URL.createObjectURL(file);
preview.src = currentObjectUrl;
```

* The object URL gives the browser temporary access to the selected file.
* It is not a permanent public URL.

```js
URL.revokeObjectURL(currentObjectUrl);
```

* Revoke an object URL when it is replaced or no longer needed.

## Tests To Perform

* Select a valid PNG or JPEG under 4 MB.
* Select a second valid image and confirm replacement.
* Select a non-image file.
* Select an image larger than 4 MB.
* Clear the preview.
* Refresh after a successful preview.
* Navigate using only the keyboard.
* Test at desktop and narrow widths.
* Confirm no unexpected console errors.

## Misconceptions To Address

* `accept="image/*"` guides the file picker; it does not prove safety.
* A `File` object is not an image path inside the project.
* An object URL is temporary and browser-managed.
* A visible preview is not an upload.
* The browser cannot write the selected file into `assets/` or `public/`.
* Storing large base64 image strings in `localStorage` is not the next step.
* Real persistence requires a backend or upload service and storage.

## Transition Back To Lecture

```text
The browser can preview what the user selected.
Permanent storage requires a different system boundary.
```

## Optional Time Compression

Paste the finished HTML and CSS. Manually type the `change` listener, validation,
object URL creation, revocation helper, and visible preview-only status.
