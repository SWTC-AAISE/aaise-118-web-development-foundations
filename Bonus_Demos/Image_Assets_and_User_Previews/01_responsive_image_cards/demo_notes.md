# Demo Notes: Responsive Image Cards

**Lecture placement:** After folder conventions, paths, and image-source distinctions  
**Estimated time:** 14-18 minutes  
**Starting state:** `initial.html` with three application-owned images in a responsive grid  
**Finished reference:** `index.html` with controlled responsive media regions

## Purpose

Demonstrate one reliable beginner workflow for developer-provided image assets:
organized storage, predictable paths, meaningful alternative text, reserved
dimensions, controlled media regions, responsive display, stable cropping, and
selective lazy loading. This is a useful default pattern, not a catalog of every
responsive-image technique.

## Recorded Build Sequence

1. Open `assets/images/products/` and identify the three developer-provided files.
2. Open `initial.html` and resize through its three-, two-, and one-column grid.
3. Identify the problem: the grid responds, but changing image width alone does
   not neutralize the `height="800"` presentation hint or create useful framing.
4. Explain why this is a responsive grid with unsuccessful responsive media.
5. Open `index.html` or begin applying the correction manually.
6. Wrap each image in a `.product-media` container.
7. Give the media container a deliberate aspect ratio and `overflow: hidden`.
8. Set the image to `width: 100%` and `height: 100%` so it fills that region.
9. Demonstrate `object-fit: cover` on the daypack and journal.
10. Use `object-fit: contain` on the bottle and explain the product-photo reason.
11. Add small `object-position` adjustments only where the subject needs them.
12. Add breakpoint-specific media ratios: `4 / 3`, `3 / 2`, and `16 / 9`.
13. Resize again and verify the card grid and the image subjects at each breakpoint.
14. Add `loading="lazy"` to the second and third images only.

## Code To Explain

```html
<img
  class="product-image"
  src="assets/images/products/daypack.webp"
  alt="Forest green daypack with tan straps on a light studio background"
  width="1200"
  height="800"
>
```

* `src` points to a developer-provided project asset.
* `alt` communicates the image's useful content in this catalog context.
* `width` and `height` reserve the intrinsic ratio before the image finishes loading.

```css
.product-media {
  aspect-ratio: 4 / 3;
  overflow: hidden;
}

.product-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
```

* The wrapper defines the visible media region.
* `width` and `height` make the image fill that region instead of retaining an
  unsuitable rendered height.
* `object-fit` controls how the image fills the region without distortion.

```css
@media (max-width: 52rem) {
  .product-media {
    aspect-ratio: 3 / 2;
  }
}

@media (max-width: 36rem) {
  .product-media {
    aspect-ratio: 16 / 9;
  }
}
```

These ratios are a sample design decision, not universal required values.

## Tests To Perform

* Open both pages directly from the filesystem.
* Confirm all three image paths resolve.
* Confirm `initial.html` visibly demonstrates the height/framing problem.
* Resize the corrected version from desktop to tablet to mobile width.
* Confirm each media region changes ratio at the expected breakpoint.
* Compare bottle behavior using `cover` and `contain`.
* Temporarily misspell one filename and inspect the broken-image result.
* Inspect the accessibility tree or image alternative text.
* Confirm no unexpected console errors.
* Compare actual image file size with its displayed dimensions.

## Misconceptions To Address

* `assets/` is the course convention, not a browser requirement.
* `public/` is still valid in projects that define that convention.
* CSS resizing does not reduce downloaded bytes.
* A responsive grid does not guarantee responsive image presentation.
* `width: 100%` by itself does not define a useful media region.
* `cover` may crop; `contain` may leave unused space.
* CSS cannot automatically understand the important subject in every image.
* `loading="lazy"` should not be added blindly to a first-viewport hero image.
* Filename organization is part of maintainability, not visual decoration.

## Parked For Later

* `<picture>` art direction
* `srcset` and density selection
* automated image-cropping or focal-point services
* framework-specific optimized-image components
* server-generated thumbnails and CDN transformations

## Transition Back To Lecture

```text
These images were selected by the developer and shipped with the application.
The architecture changes when a user selects a file while the application runs.
```

## Optional Time Compression

Paste the card HTML and base layout. Manually type one `<img>` element, the
responsive image rules, the `object-fit` variation, and one lazy-loading
attribute.
