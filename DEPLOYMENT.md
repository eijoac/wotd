# Deploy to GitHub Pages

Yes, this is a static web application (Vite + React), so it can be easily deployed to GitHub Pages.

## Steps to Deploy

1.  **Install `gh-pages`**
    ```bash
    npm install gh-pages --save-dev
    ```

2.  **Update `vite.config.js`**
    Set the `base` path to match your repository name.
    
    ```javascript
    // vite.config.js
    import { defineConfig } from 'vite'
    import react from '@vitejs/plugin-react'

    export default defineConfig({
      plugins: [react()],
      base: '/your-repo-name/', // <-- REPLACE THIS with your repository name (e.g., '/word-of-the-day/')
    })
    ```

3.  **Update `package.json`**
    Add the `homepage` field and deployment scripts.

    ```json
    {
      "homepage": "https://<your-username>.github.io/<your-repo-name>",
      "scripts": {
        "dev": "vite",
        "build": "vite build",
        "lint": "eslint .",
        "preview": "vite preview",
        "predeploy": "npm run build",
        "deploy": "gh-pages -d dist"
      }
    }
    ```

4.  **Deploy**
    ```bash
    npm run deploy
    ```
    This command will build your app and push the `dist` folder to the `gh-pages` branch of your repository.

## Important Note
Since we are using client-side routing (if we were, but we are using a single page here), GitHub Pages might need a 404 hack, but for this single-page app without complex routing, it should work out of the box.
