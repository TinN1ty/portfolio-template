# Modern Portfolio Website Template

A stunning, interactive portfolio website template built with React, TypeScript, and cutting-edge web technologies. Features smooth animations, live project previews, contact forms, and a responsive design that works beautifully across all devices.

## 🚀 Getting Started

1. Clone this repository
2. Install dependencies: `npm install`
3. Update the project information in `src/pages/Index.tsx`
4. Replace placeholder content with your own projects
5. Customize the hero section in `src/sections/HeroSection.tsx`
6. Deploy to your preferred hosting platform

## ✨ Features

### 🎨 Visual Design
- **Glass Morphism UI**: Modern glass-panel effects with backdrop blur
- **Gradient Animations**: Dynamic color gradients and glowing text effects
- **Responsive Design**: Fully responsive across desktop, tablet, and mobile
- **Dark/Light Theme**: Automatic theme detection with smooth transitions

### 🌟 Interactive Elements
- **Smooth Scrolling**: Framer Motion powered scroll animations
- **Parallax Effects**: Multi-layered parallax scrolling with transform effects
- **Star Backgrounds**: Animated star field backgrounds with physics simulation
- **Hover Animations**: Micro-interactions on buttons, cards, and navigation

### 📱 Navigation & UX
- **Smart Header**: Auto-hide header on scroll down, reappear on scroll up
- **Smooth Section Navigation**: One-click navigation to different sections
- **Modal Dialogs**: Beautiful modal overlays for project previews and contact forms
- **Loading States**: Elegant loading animations and transitions

### 💼 Project Showcase
- **Live Project Previews**: Embedded iframes showing actual working projects
- **Project Cards**: Interactive cards with hover effects and modal previews
- **Technology Tags**: Color-coded technology badges for each project
- **Featured Projects**: Highlighted featured projects with special styling

### 📧 Contact Integration
- **Contact Form Ready**: Pre-built contact form structure (integrate with your preferred service)
- **Form Validation**: Client-side validation with user feedback
- **Success/Error States**: Clear feedback for form submissions
- **Modal Contact Form**: Clean modal interface for contact submissions

### 🎯 Template Projects

This template includes 4 example project cards that you can easily customize:

1. **Project Title 1** - `https://example1.com`
2. **Project Title 2** - `https://example2.com`
3. **Project Title 3** - `https://example3.com`
4. **Project Title 4** - `https://example4.com`
   - Technologies: React, Node.js, Supabase, API integrations

3. **Car Rental for VTC Drivers**
   - Professional car rental platform
   - Driver verification and booking system
   - Technologies: Next.js, Tailwind, API Integration

4. **Industrial Machinery Portal**
   - Enterprise equipment showcase
   - Virtual tours and quote generation
   - Technologies: React, Node.js, WhatsApp integration

## 🛠️ Tech Stack

### Frontend Framework
- **React 18** - Modern React with hooks and concurrent features
- **TypeScript** - Type-safe development with full IntelliSense
- **Vite** - Lightning-fast build tool and dev server

### UI & Styling
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Beautiful, accessible UI components
- **Framer Motion** - Production-ready motion library
- **Lucide Icons** - Beautiful icon library

### Animations & Effects
- **Framer Motion** - Declarative animations and gestures
- **CSS Transforms** - Hardware-accelerated animations
- **Intersection Observer** - Scroll-triggered animations

### Forms & Integration
- **Web3Forms** - Secure form handling without backend
- **React Hook Form** - Performant forms with easy validation
- **Environment Variables** - Secure API key management

### Development Tools
- **ESLint** - Code linting and formatting
- **PostCSS** - CSS processing and optimization
- **TypeScript Compiler** - Type checking and compilation

## 📁 Project Structure

```
portfolio-website/
├── public/                 # Static assets
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── Header.tsx     # Navigation header with scroll behavior
│   │   ├── ProjectCard.tsx # Project showcase cards
│   │   ├── ContactForm.tsx # Contact modal form
│   │   └── animate-ui/    # Animation components
│   ├── pages/             # Page components
│   │   └── Index.tsx      # Main portfolio page
│   ├── sections/          # Page sections
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   └── ContactSection.tsx
│   ├── projects/          # Embedded project components
│   │   ├── master-machine/
│   │   └── bleu-drive/
│   ├── lib/               # Utilities and helpers
│   └── hooks/             # Custom React hooks
├── .env                   # Environment variables (API keys)
├── package.json           # Dependencies and scripts
├── tailwind.config.ts     # Tailwind configuration
├── vite.config.ts         # Vite configuration
└── README.md             # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/portfolio-website.git
   cd portfolio-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your Web3Forms API key
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

## 📧 Contact Form Setup

The contact form uses Web3Forms for secure email delivery:

1. Sign up at [Web3Forms](https://web3forms.com/)
2. Get your API key
3. Add it to your `.env` file:
   ```
   VITE_WEB3FORMS_API_KEY=your_api_key_here
   ```

## 🎨 Customization

### Colors & Themes
- Edit `tailwind.config.ts` for custom colors
- Modify CSS variables in `src/index.css`
- Update gradient definitions in component files

### Animations
- Adjust animation durations in Framer Motion components
- Modify scroll thresholds in `Header.tsx`
- Customize star background settings

### Content
- Update project data in `src/pages/Index.tsx`
- Modify personal information in section components
- Add new projects following the existing structure

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🔧 Development Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push

### Netlify
1. Build command: `npm run build`
2. Publish directory: `dist`
3. Add environment variables in build settings

### Manual Deployment
1. Run `npm run build`
2. Upload `dist/` folder to your hosting provider

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [Framer Motion](https://www.framer.com/motion/) for amazing animations
- [Tailwind CSS](https://tailwindcss.com/) for utility-first styling
- [shadcn/ui](https://ui.shadcn.com/) for beautiful components
- [Web3Forms](https://web3forms.com/) for contact form handling
- [Unsplash](https://unsplash.com/) for project images

---

**Built with ❤️ using React, TypeScript, and modern web technologies**</content>
