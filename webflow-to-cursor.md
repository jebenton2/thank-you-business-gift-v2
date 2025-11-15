# Standard Operating Procedure: Webflow to Cursor + Tailwind CSS Workflow

## Overview
This SOP covers converting a Webflow export into a maintainable codebase in Cursor with Tailwind CSS, Relume components, and a proper build process.

---

## Phase 1: Initial Setup

### Step 1: Export from Webflow
1. In Webflow, go to Project Settings → Export Code
2. Choose "Unminified" for easier editing
3. Download the ZIP file
4. Extract to a project folder (e.g., `project-name`)

### Step 2: Open in Cursor
1. Open Cursor IDE
2. File → Open Folder → select the extracted folder
3. Verify the folder structure:
   ```
   project-name/
   ├── css/
   ├── js/
   ├── images/
   ├── videos/
   └── *.html files
   ```

### Step 3: Initialize Git Repository
1. In Cursor terminal, run:
   ```bash
   git init
   git add .
   git commit -m "Initial Webflow export"
   ```
2. Create `.gitignore` file:
   ```gitignore
   node_modules/
   .DS_Store
   *.log
   # Add your compiled CSS file
   css/tailwind.css
   ```
3. Create GitHub repository (via GitHub website or CLI)
4. Connect and push:
   ```bash
   git remote add origin https://github.com/username/repo-name.git
   git branch -M main
   git push -u origin main
   ```

---

## Phase 2: Analysis and Planning

### Step 4: Analyze Project Structure
Review:
- HTML files and their structure
- Existing CSS files (`normalize.css`, `webflow.css`, custom CSS)
- JavaScript files and dependencies
- Image/video assets
- Any existing build tools or configs

Document:
- Main entry pages
- Shared components/sections
- Custom styling patterns
- JavaScript functionality

### Step 5: Identify Requirements
Determine:
- Is Tailwind CSS needed? (Yes for Relume components)
- Which Relume components will be used?
- Are there custom JavaScript libraries needed?
- What build tools are required (Node.js, npm)?
- Is there any existing Tailwind setup?

---

## Phase 3: Dependency Installation

### Step 6: Initialize Node.js Project
1. In project root, run:
   ```bash
   npm init -y
   ```
2. Update `package.json` with project details:
   ```json
   {
     "name": "project-name",
     "version": "1.0.0",
     "description": "Project description",
     "scripts": {
       "build-css": "tailwindcss -i ./css/input.css -o ./css/tailwind.css --watch",
       "build-css-prod": "tailwindcss -i ./css/input.css -o ./css/tailwind.css --minify"
     }
   }
   ```

### Step 7: Install Tailwind CSS and Dependencies
```bash
npm install -D tailwindcss@latest
npm install -D tailwindcss-animate
npm install -D @tailwindcss/typography
```

### Step 8: Initialize Tailwind Configuration
```bash
npx tailwindcss init
```

This creates `tailwind.config.js` in the project root.

---

## Phase 4: Tailwind Configuration

### Step 9: Configure Tailwind for Relume/Webflow
Update `tailwind.config.js` with:

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./**/*.{html,js}",
    "./*.html",
  ],
  theme: {
    // Custom screens aligned with Webflow breakpoints
    screens: {
      sm: "480px",
      md: "768px",
      lg: "992px",
      xl: "1280px",
      xxl: "1440px",
    },
    container: {
      center: true,
      screens: {
        sm: "100%",
        md: "100%",
        lg: "992px",
        xl: "1280px",
      },
    },
    // Add Relume-specific theme extensions
    extend: {
      colors: {
        // Relume color system
        brand: { /* ... */ },
        neutral: { /* ... */ },
        border: { /* ... */ },
        background: { /* ... */ },
        text: { /* ... */ },
      },
      // Add custom utilities, spacing, typography, etc.
    },
  },
  plugins: [
    require("tailwindcss-animate"),
    require("@tailwindcss/typography"),
    // Custom plugins for Relume utilities
  ],
};
```

**Note:** Use the full Relume Tailwind config from their documentation. The AI assistant should apply the complete configuration.

### Step 10: Create Tailwind Input CSS File
Create `css/input.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    /* CSS Custom Properties for Relume scheme system */
    --scheme-background: #ffffff;
    --scheme-foreground: #000000;
    --scheme-text: #000000;
    --scheme-border: #000000;
    
    /* Add any other custom properties */
  }
}

@layer components {
  /* Relume component classes */
  .rounded-button {
    border-radius: 0.375rem;
  }
  
  .rounded-form {
    border-radius: 0.375rem;
  }
  
  .rounded-card {
    border-radius: 0.5rem;
  }
  
  /* Typography components */
  .text-regular {
    font-size: 1rem;
    line-height: 1.5;
  }
  
  .text-medium {
    font-size: 1.125rem;
    line-height: 1.5;
  }
  
  .text-small {
    font-size: 0.875rem;
    line-height: 1.5;
  }
  
  .text-tiny {
    font-size: 0.75rem;
    line-height: 1.5;
  }
  
  /* Heading components */
  .heading-h1 {
    font-size: 2.25rem;
    line-height: 1.2;
    font-weight: 700;
  }
  
  .heading-h2 {
    font-size: 1.875rem;
    line-height: 1.3;
    font-weight: 700;
  }
  
  .heading-h4 {
    font-size: 1.5rem;
    line-height: 1.4;
    font-weight: 700;
  }
  
  .heading-h5 {
    font-size: 1.25rem;
    line-height: 1.4;
    font-weight: 700;
  }
}
```

### Step 11: Build Tailwind CSS
Run the production build:
```bash
npm run build-css-prod
```

This creates `css/tailwind.css` (add to `.gitignore`).

---

## Phase 5: Global CSS Setup

### Step 12: Create Global Stylesheet Strategy
**Required Approach:** Keep Webflow CSS separate, add Tailwind as additional layer, and create a global CSS file for custom styles and overrides.

This approach maintains:
- Webflow CSS for existing components
- Tailwind CSS for Relume components
- Global CSS for site-wide custom styles and conflict resolution

### Step 13: Create Global CSS File
**This step is REQUIRED.** Create `css/global.css` for:
- Site-wide custom styles
- CSS variable overrides
- Utility classes not in Tailwind
- Overrides for Webflow/Tailwind conflicts

**Step 13a: Create the file with a basic structure**

Create `css/global.css` with the following structure:

```css
/* Global Stylesheet for [Project Name] */
/* This file contains site-wide custom styles, CSS variable overrides, */
/* utility classes, and overrides for Webflow/Tailwind conflicts */

/* ============================================
   CSS Custom Properties (Variables)
   ============================================ */
:root {
  /* Brand colors - Update these with your actual brand colors */
  --primary-color: #your-primary-color;
  --secondary-color: #your-secondary-color;
  --accent-color: #your-accent-color;
  
  /* Additional custom properties can be added here */
  --transition-default: 0.2s ease-in-out;
  --border-radius-default: 0.375rem;
}

/* ============================================
   Global Resets and Overrides
   ============================================ */
/* Add any global resets or overrides here */
/* These will apply site-wide */

/* ============================================
   Utility Classes
   ============================================ */
/* Custom utility classes not available in Tailwind */

.container-custom {
  /* Custom container styles if needed */
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

/* ============================================
   Webflow/Tailwind Conflict Overrides
   ============================================ */
/* Use this section to resolve conflicts between Webflow CSS and Tailwind CSS */
/* Add specific overrides as needed */

/* ============================================
   Site-Wide Custom Styles
   ============================================ */
/* Add any site-wide custom styles here */

/* ============================================
   Component-Specific Overrides
   ============================================ */
/* Add component-specific overrides here if needed */

/* ============================================
   Responsive Utilities
   ============================================ */
/* Add custom responsive utilities if needed */

/* ============================================
   Print Styles (Optional)
   ============================================ */
@media print {
  /* Add print-specific styles here if needed */
}
```

**Step 13b: Set it up for custom styles and overrides**

1. Update the CSS custom properties in `:root` with your actual brand colors
2. Add any global resets or overrides needed for your project
3. Create utility classes that aren't available in Tailwind
4. Add conflict resolution rules for Webflow/Tailwind conflicts
5. Document any site-wide custom styles
6. Add component-specific overrides as needed

---

## Phase 6: HTML Integration

### Step 14: Link CSS Files in HTML Files
For each HTML file that uses Tailwind/Relume components:

1. Find the `<head>` section
2. Add Tailwind CSS link after other CSS files (before global.css):
   ```html
   <link href="css/normalize.css" rel="stylesheet" type="text/css">
   <link href="css/webflow.css" rel="stylesheet" type="text/css">
   <link href="css/righteousbite.webflow.css" rel="stylesheet" type="text/css">
   <link href="css/tailwind.css" rel="stylesheet" type="text/css">
   ```

3. **REQUIRED:** Add global CSS file link after Tailwind CSS:
   ```html
   <link href="css/global.css" rel="stylesheet" type="text/css">
   ```

**Important:** The CSS loading order should be:
1. normalize.css
2. webflow.css
3. [project].webflow.css
4. tailwind.css
5. global.css (last, so it can override everything)

This ensures that global.css has the highest specificity and can override both Webflow and Tailwind styles when needed.

### Step 15: Add Relume Components
1. Identify where Relume components should be placed
2. Insert component HTML in the appropriate sections
3. Ensure all Tailwind classes are properly applied
4. Test that components render correctly

---

## Phase 7: Build Process and Automation

### Step 16: Set Up Build Scripts
Update `package.json` scripts:

```json
{
  "scripts": {
    "dev": "npm run build-css",
    "build-css": "tailwindcss -i ./css/input.css -o ./css/tailwind.css --watch",
    "build-css-prod": "tailwindcss -i ./css/input.css -o ./css/tailwind.css --minify",
    "build": "npm run build-css-prod",
    "precommit": "npm run build-css-prod"
  }
}
```

### Step 17: Create Build Documentation
Create `BUILD.md`:

```markdown
# Build Instructions

## Development
Run `npm run dev` to start Tailwind in watch mode.

## Production Build
Run `npm run build` before deploying.

## File Structure
- `css/input.css` - Tailwind source file
- `css/tailwind.css` - Compiled CSS (generated, do not edit)
- `css/global.css` - Global custom styles and overrides (REQUIRED)
- `tailwind.config.js` - Tailwind configuration
```

---

## Phase 8: Testing and Validation

### Step 18: Test Build Process
1. Run `npm run build-css-prod`
2. Verify `css/tailwind.css` is generated
3. Check file size (should be reasonable after purging)
4. Verify no build errors

### Step 19: Test in Browser
1. Open HTML files in a browser
2. Check browser console for errors
3. Verify Tailwind classes are applying
4. Test responsive breakpoints
5. Check for CSS conflicts between Webflow and Tailwind

### Step 20: Validate HTML Structure
- Ensure all HTML files have proper structure
- Verify all CSS/JS links are correct
- Check that images and assets load properly
- Validate HTML5 structure

---

## Phase 9: Documentation and Handoff

### Step 21: Create Project README
Create `README.md`:

```markdown
# Project Name

## Setup
1. Clone repository
2. Run `npm install`
3. Run `npm run build` to compile Tailwind CSS

## Development
- Run `npm run dev` for watch mode
- Edit `css/input.css` for Tailwind changes
- Edit HTML files directly

## Deployment
- Run `npm run build` before deploying
- Ensure `css/tailwind.css` is included in deployment
```

### Step 22: Document Custom Configurations
Document:
- Custom Tailwind theme extensions
- Custom CSS variables
- Any Webflow-specific overrides
- Component usage patterns

---

## Phase 10: Final Checklist

### Step 23: Pre-Deployment Checklist
- [ ] All dependencies installed (`npm install` works)
- [ ] Tailwind CSS builds without errors
- [ ] Global CSS file (`css/global.css`) created with proper structure
- [ ] All HTML files have Tailwind CSS linked
- [ ] All HTML files have global CSS linked (after Tailwind CSS)
- [ ] CSS loading order is correct (normalize → webflow → project → tailwind → global)
- [ ] Relume components render correctly
- [ ] No console errors in browser
- [ ] Responsive design works on all breakpoints
- [ ] `.gitignore` includes `node_modules/` and `css/tailwind.css`
- [ ] Build process documented
- [ ] README.md is complete
- [ ] Git repository is set up and initial commit made

---

## Quick Reference: Commands

```bash
# Initial setup
npm init -y
npm install -D tailwindcss tailwindcss-animate @tailwindcss/typography
npx tailwindcss init

# Development (watch mode)
npm run dev

# Production build
npm run build

# Git setup
git init
git add .
git commit -m "Initial commit"
```

---

## Troubleshooting Common Issues

### 1. Tailwind classes not applying
- Check CSS file is linked in HTML
- Verify `content` paths in `tailwind.config.js`
- Rebuild CSS: `npm run build-css-prod`

### 2. CSS conflicts
- Use Tailwind's `!important` modifier: `!bg-red-500`
- Increase specificity or use `@layer` in `input.css`

### 3. Build errors
- Check Node.js version (v14+)
- Verify all dependencies installed
- Check `tailwind.config.js` syntax

### 4. Large CSS file
- Ensure purging is working (check `content` paths)
- Remove unused Tailwind classes
- Consider splitting CSS files

---

## AI Assistant Prompt Template

Use this prompt when starting a new project:

```
I have exported a website from Webflow and want to set it up in Cursor with Tailwind CSS and Relume components. 

Please follow this workflow:
1. Analyze the project structure and identify all HTML files, CSS files, and dependencies
2. Initialize a Git repository and create a .gitignore file
3. Set up Node.js project with npm and install Tailwind CSS, tailwindcss-animate, and @tailwindcss/typography
4. Create or update tailwind.config.js with the complete Relume configuration (including custom screens, colors, spacing, typography, and plugins)
5. Create css/input.css with Tailwind directives and Relume component classes
6. Build the Tailwind CSS file
7. Create css/global.css with a basic structure for custom styles, CSS variables, utility classes, and Webflow/Tailwind conflict overrides
8. Link Tailwind CSS and global CSS in all HTML files that will use Relume components (CSS loading order: normalize → webflow → project → tailwind → global)
9. Set up build scripts in package.json
10. Create documentation (README.md, BUILD.md)
11. Test the build process and verify everything works

The project is located at: [project-path]

Please start with step 1 and proceed through each step systematically.
```

---

## Notes

- This SOP is designed for projects where you will NOT be editing in Webflow anymore
- All editing will be done in Cursor IDE
- The workflow maintains separation between Webflow CSS and Tailwind CSS
- Global CSS file is REQUIRED for custom styles and conflict resolution
- CSS loading order is critical: normalize → webflow → project → tailwind → global
- Relume components are added as needed, not site-wide
- Build process must be run before deployment

---

**End of SOP Document**

