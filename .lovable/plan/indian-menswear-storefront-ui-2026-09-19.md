# Indian Menswear Storefront UI

## Goal
Replace the blank homepage with a polished, presentation-only men’s Indian clothing storefront inspired by the supplied Suta page. The screenshot will guide composition only and will not appear in the website.

## Page structure
- Slim promotional strip and compact store header with brand, category navigation, search, account, wishlist, and bag controls.
- Full-width campaign banner introducing the current men’s ethnic collection.
- Circular category row for kurtas, kurta sets, Nehru jackets, sherwanis, bottoms, festive wear, and accessories.
- Alternating product grids and editorial campaign bands, following the reference’s long-form storefront rhythm.
- Dedicated sections for new arrivals, shop by size, bestsellers, festive dressing, shop by occasion, and complete-the-look accessories.
- Compact service highlights and a dark, information-rich footer.

## Visual direction
- Use the selected Paper & Ink palette: `#F5F3EE`, `#E8E4DD`, `#2D2D2D`, and `#0D0D0D`, translated into semantic theme tokens.
- Use the requested Jota typography direction, with a compatible fallback if the exact font is unavailable.
- Keep styling editorial and product-focused: sharp imagery, restrained borders, minimal rounding, generous section spacing, and no decorative gradients.
- Generate a cohesive set of original men’s Indian fashion photographs for banners, categories, and products rather than reusing the reference image.
- Add restrained motion for product hover, image transitions, announcement movement, and mobile navigation while respecting reduced-motion settings.

## UI behavior
- Implement working presentation interactions for search, mobile menu, category selection, size selection, wishlist toggles, and bag count.
- Keep products, prices, labels, and interactions as local demo content only; no checkout, accounts, inventory, or saved data.
- Make the full page responsive, with dense desktop merchandising and a clean two-column mobile product grid.

## Finishing
- Add unique homepage title, description, social metadata, and appropriate font loading.
- Verify the page at desktop and mobile sizes, including navigation, controls, text fit, image loading, and layout stability.
- Check the final preview and resolve any build or browser errors.

## Technical details
- Build the page in the existing TanStack Start homepage and preserve the current routing setup.
- Keep all colors in the Tailwind v4 semantic token system and use existing UI conventions.
- Use generated local project assets with meaningful alt text.
