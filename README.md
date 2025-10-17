# Claude Code & Sonnet 4.5 Workshop Website

A comprehensive, modern Next.js website documenting everything learned at the Claude Code and Sonnet 4.5 workshop at AWS Builder Loft in San Francisco.

## Features

- **Modern Tech Stack**: Next.js 14, TypeScript, Tailwind CSS
- **Responsive Design**: Mobile-first approach with beautiful animations
- **Dark Mode**: Automatic dark mode support
- **SEO Optimized**: Complete metadata and Open Graph tags
- **Interactive Components**: Accordions, timelines, code blocks with copy functionality
- **Smooth Animations**: Framer Motion inspired animations
- **Production Ready**: Optimized for Vercel deployment

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd workshop-website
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

## Project Structure

```
workshop-website/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page with all sections
│   └── globals.css         # Global styles and Tailwind imports
├── components/
│   ├── Navigation.tsx      # Sticky navigation with dark mode
│   ├── Hero.tsx            # Hero section with stats
│   ├── EventOverview.tsx   # Workshop schedule and speakers
│   ├── ModelEvolution.tsx  # Claude model evolution timeline
│   ├── AgenticCoding.tsx   # Understanding agentic coding
│   ├── ClaudeCodeFeatures.tsx  # Core features showcase
│   ├── BedrockIntegration.tsx  # AWS Bedrock integration
│   ├── ComprehensiveTutorial.tsx  # Beginner to advanced tutorials
│   ├── BestPractices.tsx   # Pro tips and best practices
│   ├── Resources.tsx       # Links and downloadable resources
│   ├── Footer.tsx          # Footer with back to top
│   ├── CodeBlock.tsx       # Code display with copy button
│   ├── Timeline.tsx        # Visual timeline component
│   ├── FeatureCard.tsx     # Feature card component
│   └── AccordionSection.tsx  # Collapsible accordion
├── lib/
│   └── utils.ts            # Utility functions
├── public/
│   └── images/             # Static images
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── next.config.js          # Next.js configuration
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Customization

### Colors

Edit the color palette in `tailwind.config.ts`:

```typescript
colors: {
  aws: {
    orange: '#FF9900',
    dark: '#232F3E',
  },
  purple: {
    gradient: {
      from: '#667eea',
      to: '#764ba2',
    },
  },
}
```

### Content

All content is embedded in the component files. To update:

1. **Workshop Details**: Edit `components/EventOverview.tsx`
2. **Features**: Update `components/ClaudeCodeFeatures.tsx`
3. **Tutorial Content**: Modify `components/ComprehensiveTutorial.tsx`
4. **Resources**: Update links in `components/Resources.tsx`

### Adding Sections

To add a new section:

1. Create a component in `components/`
2. Import and add to `app/page.tsx`
3. Add navigation link in `components/Navigation.tsx`

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub

2. Import project to Vercel:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"

3. Vercel will automatically:
   - Detect Next.js
   - Install dependencies
   - Build and deploy
   - Provide a production URL

### Manual Deployment

1. Build the project:
```bash
npm run build
```

2. The output will be in `.next/` directory

3. Deploy the `.next/` folder to your hosting provider

### Environment Variables

No environment variables are required for basic deployment.

## SEO & Meta Tags

The website includes comprehensive SEO optimization:

- **Title**: Claude Code & Sonnet 4.5 Workshop | AWS Builder Loft SF
- **Description**: Detailed workshop documentation
- **Open Graph**: Social media preview cards
- **Twitter Cards**: Twitter-specific metadata
- **Robots**: Search engine indexing enabled

Update metadata in `app/layout.tsx`.

## Performance Optimization

The website is optimized for performance:

- ✅ Code splitting with Next.js App Router
- ✅ Optimized images (when using Next.js Image component)
- ✅ Lazy loading for sections
- ✅ Minimal JavaScript bundle
- ✅ Tailwind CSS purging for minimal CSS
- ✅ Production-ready builds

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Accessibility

- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Sufficient color contrast
- Screen reader friendly

## Technologies Used

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Fonts**: Inter (Google Fonts)
- **Deployment**: Vercel

## Contributing

To contribute improvements:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is created for educational purposes as part of the Claude Code workshop.

## Support

For issues or questions:
- GitHub Issues: [Create an issue]
- Documentation: [Claude Code Docs](https://docs.claude.com/claude-code)
- Community: [Discord](https://discord.gg/anthropic)

## Acknowledgments

- **Anthropic** for Claude Code and Sonnet 4.5
- **AWS** for hosting the Builder Loft workshop
- **Workshop Speakers**: Dr. Sarah Chen, Michael Rodriguez, Emily Park
- All workshop attendees and contributors

---

Built with ❤️ using Claude Sonnet 4.5 | Deployed on Vercel
