<div align="center">

# ✦ Preact GitHub Repo Analyzer

**A lightweight, high-performance web tool to analyze public GitHub repositories, built entirely with Preact.**

![Preact](https://img.shields.io/badge/Preact-10-673ab8?style=for-the-badge&logo=preact&logoColor=ffffff)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=for-the-badge&logo=typescript&logoColor=ffffff)
![GitHub API](https://img.shields.io/badge/GitHub_API-000000?style=for-the-badge&logo=github&logoColor=ffffff)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=ffffff)
![Vercel](https://img.shields.io/badge/Vercel-ready-000000?style=for-the-badge&logo=vercel&logoColor=ffffff)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

</div>

---

## ✨ Highlights

- **Direct API Integration:** Queries the public GitHub REST API directly from the client.
- **Deep Insights:** Displays key statistics such as stars, forks, open issues, and primary languages.
- **Extreme Lightweight:** Built with Preact to ensure maximum performance and minimal bundle size.
- **Responsive Design:** A polished UI built with Tailwind CSS 4 that looks great on mobile and desktop.

## 🧱 Project Structure

```text
src/
|-- main.tsx           # Entry point
`-- app.tsx            # Main application logic and UI components
```

## 🛠️ Tech Stack

- Preact 10 with Vite 6
- GitHub REST API
- Tailwind CSS 4 for styling
- `lucide-preact` for iconography

## 🚀 Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## 🔌 Extension Notes & Nuances

- **API Rate Limits:** The app uses unauthenticated requests to the GitHub API, which are limited to 60 requests per hour per IP. For extended use or a production deployment, consider adding a feature to provide a Personal Access Token (PAT).
- **Responsive UI:** The application uses modern CSS Grid and Flexbox layouts through Tailwind CSS to adapt perfectly to all screen sizes.

## 🧪 Build & Checks

```bash
npm run build
npm run preview
```

## 🌐 Vercel Deployment

The repository includes a highly optimized `vercel.json` for Vite static deployment.

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": "vite",
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

## 📄 License

MIT License. See [LICENSE](./LICENSE).
