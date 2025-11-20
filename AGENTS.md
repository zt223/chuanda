# Repository Guidelines

## Project Structure & Module Organization

This is a virtual styling assistant project (Œﬁ—’ºÚª„–Èƒ‚¥Ó≈‰ ¶) built with React, TypeScript, and Vite:

- `components/` - React components
  - `Header.tsx` - Application header component
  - `ResultCard.tsx` - Outfit recommendation display component
  - `UploadSection.tsx` - Image upload functionality component
- `services/` - Backend services and utilities
  - `mockData.ts` - Mock data for development and testing
  - `translations.ts` - Internationalization support
  - `volcengineService.ts` - Volcengine API integration service
- `dist/` - Build output directory
- `node_modules/` - Dependencies
- Root files:
  - `App.tsx` - Main application component
  - `index.tsx` - Application entry point
  - `index.html` - HTML template
  - `types.ts` - TypeScript type definitions

## Build, Test, and Development Commands

### Development
```bash
npm run dev          # Start development server on port 3000
```

### Building
```bash
npm run build        # Build for production
npm run preview      # Preview production build
```

### Installation
```bash
npm install          # Install dependencies
```

## Coding Style & Naming Conventions

### TypeScript Configuration
- Target: ES2022
- Module system: ESNext
- JSX: react-jsx
- Path alias: `@/*` maps to root directory

### Naming Conventions
- **Components**: PascalCase with `.tsx` extension (e.g., `Header.tsx`)
- **Services**: camelCase with `.ts` extension (e.g., `volcengineService.ts`)
- **Types**: PascalCase with `.ts` extension (e.g., `types.ts`)
- **Files**: kebab-case for assets, camelCase/PascalCase for code files

### Code Style
- Use TypeScript strict mode
- Prefer functional components with hooks
- Use React 19 patterns
- Import React explicitly when needed

## Testing Guidelines

### Current Setup
- No test framework currently configured
- Consider adding Jest and React Testing Library for future testing

### Recommended Test Structure
```bash
# Test files to add:
- components/__tests__/
- services/__tests__/
- *.test.tsx for component tests
- *.test.ts for service/utility tests
```

## Commit & Pull Request Guidelines

### Commit Messages
Follow conventional commit format:
```
type(scope): description

types: feat, fix, docs, style, refactor, test, chore
scopes: components, services, build, config
```

Examples:
- `feat(components): add outfit recommendation card`
- `fix(services): resolve volcengine API authentication`
- `docs(readme): update setup instructions`

### Pull Request Requirements
- Clear title describing the change
- Description of what was changed and why
- Link to related issues
- Ensure build passes (`npm run build`)
- Test new functionality manually

## Security & Configuration Tips

### Environment Variables
- `.env.local` for local development
- `.env.production` for production deployment
- Never commit sensitive API keys
- Use `VOLCENGINE_API_KEY` for Volcengine service authentication

### Security Best Practices
- Validate all user inputs
- Sanitize image uploads
- Implement proper error handling for API calls
- Use HTTPS for production deployments

## Architecture Overview

### Technology Stack
- **Frontend**: React 19 with TypeScript
- **Build Tool**: Vite 6.2.0
- **Styling**: CSS-in-JS or traditional CSS (check components)
- **API**: Volcengine integration for AI-powered styling

### Core Features
- Virtual outfit styling and recommendations
- Image upload and processing
- AI-powered fashion advice via Volcengine API
- Multi-language support (translations)

### Component Architecture
- **Header**: Navigation and branding
- **UploadSection**: Image upload interface
- **ResultCard**: Display of styling recommendations
- **Services**: Backend logic and API integrations

## Deployment

### Development Server
- Runs on `http://localhost:3000`
- Hot reload enabled
- Host: `0.0.0.0` for network access

### Production Build
- Output in `dist/` directory
- Use `npm run build` for production bundle
- Deploy via provided scripts (`deploy.bat`, `deploy.sh`)

### Configuration Files
- `vite.config.ts` - Vite configuration with React plugin
- `tsconfig.json` - TypeScript compiler options
- `nginx.conf` - Nginx configuration for deployment

---

*Contributors should follow these guidelines to maintain code quality and consistency across the project. For questions about the Volcengine API integration or styling algorithms, refer to the services directory and existing implementations.*
