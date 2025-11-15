# Build Instructions

## Development

Run `npm run dev` to start Tailwind in watch mode. This will automatically rebuild `css/tailwind.css` whenever you make changes to `css/input.css` or any HTML files.

## Production Build

Run `npm run build` before deploying. This will:
- Compile Tailwind CSS from `css/input.css` to `css/tailwind.css`
- Minify the output CSS
- Purge unused CSS classes based on your HTML files

## File Structure

- `css/input.css` - Tailwind source file (edit this)
- `css/tailwind.css` - Compiled CSS (generated, do not edit)
- `css/global.css` - Global custom styles and overrides (REQUIRED)
- `tailwind.config.js` - Tailwind configuration

## Build Scripts

- `npm run dev` - Start Tailwind in watch mode
- `npm run build-css` - Build CSS in watch mode (same as `npm run dev`)
- `npm run build-css-prod` - Build minified CSS for production
- `npm run build` - Production build (same as `npm run build-css-prod`)
- `npm run precommit` - Pre-commit hook to build CSS (runs before git commit)

## Notes

- Always run `npm run build` before deploying
- The `css/tailwind.css` file is generated and should not be edited directly
- Custom styles should go in `css/global.css`
- Tailwind classes can be used in any HTML file
- The build process automatically purges unused CSS classes

