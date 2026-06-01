# MLR Wireless - Connect Hub

A modern, high-performance broadband service website built with TanStack Start, React, and Tailwind CSS.

## Features

- **Landing Page**: Responsive marketing site showcasing MLR Wireless broadband services
- **Client Dashboard**: Real-time connection monitoring, data usage tracking, and billing management
- **Mobile-First Design**: Fully responsive across all device sizes
- **Modern UI**: Built with Tailwind CSS v4 and shadcn/ui components

## Tech Stack

- **Framework**: TanStack Start (React SSR framework)
- **UI**: React 19, Tailwind CSS v4
- **Components**: shadcn/ui, Radix UI primitives
- **Charts**: Recharts
- **Icons**: Lucide React
- **Styling**: Tailwind CSS with custom theme

## Getting Started

### Prerequisites

- Node.js >= 22.12.0
- npm, pnpm, or bun

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Visit http://localhost:5173

### Build

```bash
npm run build
```

### Preview

```bash
npm run preview
```

## Project Structure

```
src/
├── components/     # Reusable UI components
│   ├── site/      # Landing page components
│   └── ui/        # shadcn/ui components
├── lib/           # Utilities and helpers
├── routes/        # TanStack Router file-based routes
└── styles.css     # Global styles and Tailwind config
```

## Deployment

### Vercel

1. Connect your GitHub repository to Vercel
2. Vercel will automatically detect the TanStack Start configuration
3. Deploy with default settings

### Environment Variables

No environment variables are required for the demo. For production, you may want to add:

- `NODE_ENV` (automatically set by Vercel)
- Any API keys or secrets (add to `src/lib/config.server.ts`)

## License

Proprietary - MLR Wireless
