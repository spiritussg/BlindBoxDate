# Blind Box Swap Studio

This is a web application for blind box collectors to trade and complete their collections. It's built with React and Vite, and deployed on Cloudflare Pages.

## Development

To run the application locally, you'll need Node.js installed. Then, follow these steps:

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start the development server:**

   ```bash
   npm run dev
   ```

   This will start a local development server. You can view the application in your browser at the URL provided in the terminal.

## Building for Production

To create a production build of the application, run the following command:

```bash
npm run build
```

This will create a `dist` directory containing the optimized, static files for your application.

## Deployment

This project is deployed using Cloudflare Pages. The build settings in Cloudflare are configured as follows:

*   **Build command:** `npm run build`
*   **Build output directory:** `dist`

Any push to the `main` branch on GitHub will automatically trigger a new deployment on Cloudflare Pages.
