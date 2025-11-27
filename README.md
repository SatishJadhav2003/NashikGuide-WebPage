# NashikGuide.com

A static promotional website for Nashik, the Wine Capital of India. Built with Angular 18 and Tailwind CSS.

## Features

- **Mobile-First Design**: Fully responsive layout optimized for all devices.
- **Fast Performance**: Lazy-loaded modules and optimized assets.
- **SEO Friendly**: Dynamic title and meta tags for better search engine visibility.
- **Rich Content**: Detailed information about temples, vineyards, waterfalls, and forts.
- **Contact Form**: Client-side validation with mailto fallback.

## Tech Stack

- **Framework**: Angular 18
- **Styling**: Tailwind CSS
- **Routing**: Angular Router (Lazy Loading)
- **Icons**: SVG Icons / Emojis

## Setup & Development

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Development Server**:
   ```bash
   ng serve
   ```
   Navigate to `http://localhost:4200/`.

3. **Build for Production**:
   ```bash
   ng build --configuration production
   ```
   The build artifacts will be stored in the `dist/nashik-guide-web-page/browser` directory.

## Deployment

### Hostinger / Shared Hosting

1. Run `ng build --configuration production`.
2. Zip the contents of `dist/nashik-guide-web-page/browser`.
3. Upload the zip file to your `public_html` folder in Hostinger File Manager.
4. Extract the zip file.
5. **Important**: Since this is a Single Page Application (SPA), you need to redirect all requests to `index.html`. Create a `.htaccess` file in `public_html` with the following content:

   ```apache
   <IfModule mod_rewrite.c>
     RewriteEngine On
     RewriteBase /
     RewriteRule ^index\.html$ - [L]
     RewriteCond %{REQUEST_FILENAME} !-f
     RewriteCond %{REQUEST_FILENAME} !-d
     RewriteRule . /index.html [L]
   </IfModule>
   ```

### Netlify

1. Drag and drop the `dist/nashik-guide-web-page/browser` folder to Netlify Drop.
2. OR connect your GitHub repository and set the build command to `ng build --configuration production` and publish directory to `dist/nashik-guide-web-page/browser`.
3. Create a `_redirects` file in `src/` (and ensure it's copied to assets or root of dist) with:
   ```
   /* /index.html 200
   ```

## Customization

- **Colors & Fonts**: Edit `tailwind.config.js`.
- **Data**: Update `src/assets/data/places.json`.
- **Images**: Replace images in `src/assets/images/`.

## License

MIT
