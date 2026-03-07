# Formula Stream 🏎️💨

A premium, open-source Next.js application designed for finding external sources and PPV broadcasts of Grand Prix, Qualifying, and Practice sessions.

## Features ✨

- **Live Session Tracking**: Automatically identifies and highlights active Formula racing sessions from external providers.
- **Premium UI**: Glassmorphic elements, carbon-fiber textures, and dynamic animations built with Tailwind CSS. Heavily based on GameTrack.
- **Next.js App Router**: Built on modern React paradigms using the latest Next.js 16 features.

## Prerequisites 🛠️

Ensure you have the following installed before proceeding:
- [Bun](https://bun.sh/) (Recommended) or Node.js (v18+)
- Git

## Installation & Setup 🚀

1. **Clone the repository:**
   ```bash
   git clone https://github.com/MagiqueMonaco/formulastream.git
   cd formulastream
   ```

2. **Install dependencies:**
   This project uses Bun as the primary package manager.
   ```bash
   bun install
   ```

3. **Environment Configuration:**
   Copy the example environment file and configure it as needed.
   ```bash
   cp .env.example .env.local
   ```
   *Note: Ensure `PPV_BASE_URL` is properly set in your `.env.local` if the default API endpoint changes.*

4. **Start the Development Server:**
   ```bash
   bun dev
   ```

5. **Open the Application:**
   Visit [http://localhost:3000](http://localhost:3000) in your browser to see the paddock live.

## Project Structure 📁

- `src/app/`: Next.js App Router pages and global layout
- `src/components/`: Reusable React components (`Navigation`, `StreamCard`, etc.)
- `src/services/`: API integration and data fetching logic (`ppv.ts`)
- `src/types/`: TypeScript interfaces and type definitions

## Tech Stack 💻

- **Framework:** [Next.js](https://nextjs.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Fonts:** Geist Sans & Geist Mono (via next/font)
- **Deployment:** Vercel (Recommended)

## License 📄

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
