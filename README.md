# Kala-Yug: Empowering Indian Artisans

Kala-Yug is a generative AI platform designed to empower local Indian artisans by providing digital tools for storytelling, design innovation, marketing, and live streaming.

## Features

- **AI Storytelling Studio**: Generate compelling product descriptions and social media content
- **AI Craft Designer**: Blend traditional motifs with modern trends
- **CraftAI Mentor**: Get personalized marketing advice
- **Digital Haat**: Live stream your crafting process

## Tech Stack

- Frontend: React.js with Vite
- Styling: Tailwind CSS
- AI Services: Google Cloud Vertex AI
- Authentication & Database: Firebase
- Cloud Storage: Google Cloud Storage
- Deployment: Vercel

## Live Demo

Visit the live application at: [https://kala-yug.vercel.app](https://kala-yug.vercel.app)

## Getting Started

### Local Development

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

### Deployment

The project is configured for easy deployment on Vercel:

1. Fork this repository
2. Create a new project on [Vercel](https://vercel.com)
3. Connect your forked repository
4. Deploy with default settings

Vercel will automatically detect the Vite configuration and deploy your application.

## Project Structure

```
├── src/
│   ├── assets/        # Static assets
│   ├── components/    # Reusable components
│   ├── pages/         # Page components
│   ├── App.jsx        # Main application component
│   └── main.jsx       # Application entry point
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── vercel.json        # Vercel deployment configuration
```

## Development

This project uses:
- Vite for fast development and building
- Tailwind CSS for styling
- React Router for navigation
- Heroicons for icons

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a new Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.