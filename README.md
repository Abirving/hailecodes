# Hailegebriel Samuel’s developer portfolio

## Open your website

1. Extract the entire ZIP to a folder on your computer.
2. Double-click **OPEN-PORTFOLIO.html**. It opens directly in a modern browser and includes its fonts, styling, and interactive features.
3. Choose **View selected builds**, select a category, then choose **Inspect architecture** on a project. Switch to **Engineering Challenges** to read the implementation notes. Press Escape to close.
4. Use **Let’s talk** or the mobile **Contact** menu item to try the inquiry form. **Open email draft** opens your configured email app. Review the message and press Send yourself. If no app opens, copy the on-screen draft into your email service.

External websites and email delivery need an internet connection. The architecture view and featured bot commands are illustrative local previews.

## Edit the content

Open **src/data/portfolio.ts** to change project descriptions, stack badges, contact details, and links. Add your personal Telegram and LinkedIn URLs, the Mesob Studio demo and repository URLs, and the TurfPass source URL when ready. The site displays links with a configured destination. Project status labels describe the supplied portfolio records.

Individual sections are in **src/components/**. Theme colors, layouts, and responsive styles are in **src/app/globals.css**.

## Run the editable Next.js project

Use Node.js 22.13 or later and npm. Open a terminal in the extracted folder that contains package.json and run these commands in order.

```sh
npm ci
npm run dev
```

Open the local address printed in the terminal, usually http://localhost:3000. Save your edits and refresh the browser. Press Ctrl+C in the terminal to stop the server.

## Rebuild and publish

```sh
npm run build
npm run typecheck
npm run lint
```

The build refreshes both **OPEN-PORTFOLIO.html** and the **out/** folder. To preview the production export over HTTP, run **npm start** from the project folder and open http://localhost:3000.

For static hosting, publish the contents of **out/** at the root of your domain. Keep its folders together so fonts, styles, and scripts resolve correctly. For a repository-based host use **npm ci** to install, **npm run build** to build, and **out** as the output directory. No database, API keys, or server-side mail service is needed.
