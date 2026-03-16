# Daily English for Kids 🌟

A fun, interactive web application designed for children to learn English daily. Built with Next.js, Tailwind CSS, and Framer Motion.

![Daily English for Kids](https://img.shields.io/badge/Next.js-16.1.6-black?style=flat&logo=next.js)
![React](https://img.shields.io/badge/React-19.2.3-blue?style=flat&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38B2AC?style=flat&logo=tailwind-css)

## Features ✨

- 📚 **Daily Lessons**: Organized by themes (Wake Up, Meal Time, etc.)
- 🎯 **Interactive Learning**: Swipeable cards with word learning, sentence practice
- 🔊 **Text-to-Speech**: Built-in Web Speech API for audio playback
- 🎨 **Kid-Friendly Design**: Warm colors, large touch targets, cartoon styling
- 📱 **iPad Optimized**: Touch-friendly interface perfect for tablets
- 🎉 **Encouragement System**: Fun rewards and celebrations

## Project Structure 📁

```
daily-english-kids/
├── app/
│   ├── components/
│   │   ├── WordCardPage.tsx      # Keyword learning cards
│   │   ├── SentencePage.tsx      # Full sentence display
│   │   ├── PracticePage.tsx      # Practice with audio
│   │   ├── TransitionPage.tsx    # Encouragement screens
│   │   └── SwipeContainer.tsx    # Swipe navigation
│   ├── page.tsx                  # Main application
│   ├── layout.tsx                # Root layout
│   └── globals.css               # Global styles
├── data/
│   ├── day-001.json              # Day 1: Wake Up theme
│   └── day-002.json              # Day 2: Meal Time theme
├── public/
│   ├── images/                   # Generated illustrations
│   ├── audio/                    # Generated audio files
│   └── data/                     # JSON data files
├── scripts/
│   ├── generate-images.js        # Image generation script
│   └── generate-audio.js         # Audio generation script
├── dist/                         # Static export output
└── next.config.ts                # Next.js configuration
```

## Getting Started 🚀

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd daily-english-kids
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Building for Production 📦

Build the static export:

```bash
npm run build
```

The static files will be generated in the `dist/` directory.

## Deployment on Vercel 🌐

### Option 1: Deploy from GitHub

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Deploy!

### Option 2: Deploy from CLI

Install Vercel CLI:
```bash
npm i -g vercel
```

Deploy:
```bash
vercel --prod
```

## Data Format 📋

Each day has a JSON file with the following structure:

```json
{
  "day": 1,
  "theme": "Wake Up",
  "emoji": "🌅",
  "sentences": [
    {
      "id": 1,
      "english": "Wake up, sweetie!",
      "chinese": "宝贝，起床啦！",
      "keywords": [
        {"word": "Wake up", "emoji": "☀️"},
        {"word": "sweetie", "emoji": "🍯"}
      ],
      "imagePrompt": "Cute cartoon child waking up..."
    }
  ],
  "encouragements": [
    "Great job! 🌟",
    "You're amazing! 💪",
    "Super star! ⭐"
  ]
}
```

## Page Flow 🔄

Each sentence follows this flow:
1. **Word Cards** (2 keywords with emojis) - Learn vocabulary
2. **Sentence Page** - See the full sentence with illustration
3. **Practice Page** - Listen and repeat with "I Can Say It!" button
4. **Transition Page** - Encouragement before next sentence

Total: 4 pages × 5 sentences = 20 pages per day

## Scripts 🛠️

### Generate Images
```bash
node scripts/generate-images.js
```
Placeholder script for generating illustrations using AI image APIs.

### Generate Audio
```bash
node scripts/generate-audio.js
```
Generates audio files using edge-tts (requires `pip install edge-tts`).

## Customization 🎨

### Adding New Days

1. Create a new JSON file in `data/` (e.g., `day-003.json`)
2. Follow the existing data format
3. Import it in `app/page.tsx`
4. Rebuild the app

### Styling

- Colors: Edit `app/globals.css`
- Components: Modify files in `app/components/`
- Animations: Adjust Framer Motion props

## Browser Support 🌐

- Chrome/Edge (recommended)
- Safari
- Firefox
- iPad/Safari (optimized)

## License 📄

MIT License - feel free to use for educational purposes!

## Credits 🙏

- Built with [Next.js](https://nextjs.org)
- Styled with [Tailwind CSS](https://tailwindcss.com)
- Animations by [Framer Motion](https://www.framer.com/motion)
- Icons from [Lucide](https://lucide.dev)

---

Made with ❤️ for little learners!
