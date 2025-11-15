# Thank You Business Gift

A business gift website built with Webflow export, enhanced with Tailwind CSS and Relume components.

## Setup

1. Clone repository
2. Run `npm install`
3. Run `npm run build` to compile Tailwind CSS

## Development

- Run `npm run dev` for watch mode
- Edit `css/input.css` for Tailwind changes
- Edit `css/global.css` for custom styles and overrides
- Edit HTML files directly

## Deployment

- Run `npm run build` before deploying
- Ensure `css/tailwind.css` is included in deployment

## Project Structure

- `css/input.css` - Tailwind source file
- `css/tailwind.css` - Compiled CSS (generated, do not edit)
- `css/global.css` - Global custom styles and overrides (REQUIRED)
- `tailwind.config.js` - Tailwind configuration
- `*.html` - HTML pages
- `shop-gifts/` - Shop gift category pages

## CSS Loading Order

The CSS files are loaded in this specific order for proper cascade:
1. `normalize.css`
2. `webflow.css`
3. `thank-you-business-gift.webflow.css`
4. `tailwind.css`
5. `global.css` (last, so it can override everything)

