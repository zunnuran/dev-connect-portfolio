# Zunnuran Ahmad Developer Portfolio

## Overview

This is a modern full-stack developer portfolio application built with React and Node.js. The application showcases Zunnuran Ahmad's work as a full-stack developer, featuring projects, testimonials, skills, and an AI-powered chatbot. It uses a clean, modern design with dark/light theme support and responsive layouts.

## Recent Changes (August 12, 2025)

✓ **MAJOR ARCHITECTURAL CHANGE**: Separated frontend and backend for individual deployment
✓ Created separate `frontend/` and `backend/` directories with independent package.json files
✓ Configured CORS for cross-origin API communication
✓ Updated API client to use environment-based backend URLs (VITE_API_URL)
✓ Added health check endpoint for backend monitoring (/health)
✓ Created deployment configurations for both frontend (static) and backend (server)
✓ Updated TypeScript configurations for both environments
✓ Added comprehensive documentation in README.md

## Previous Changes (January 29, 2025)

✓ Personalized portfolio for Zunnuran Ahmad with professional photo
✓ Updated contact information (info@zunnuran.com, +92-312-7616440, Gujrat, Pakistan)
✓ Customized AI chatbot context with Zunnuran's information
✓ Added project detail popup modals with comprehensive project information
✓ Implemented expandable skill categories with "View More" functionality  
✓ Created testimonial carousel slider with navigation controls
✓ Enhanced project cards with hover effects and click interactions
✓ Added detailed project features, timelines, and call-to-action sections
✓ SEO optimization implemented with relevant keywords for web development, software development, mobile apps, and Custom solutions

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture (Updated August 12, 2025)
- **Location**: `./frontend/` directory (SEPARATED)
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **UI Framework**: Shadcn/ui components built on Radix UI
- **Styling**: Tailwind CSS with CSS variables for theming
- **State Management**: React Query (TanStack Query) for server state
- **Build Tool**: Vite for development and bundling
- **API Integration**: Environment-based backend URL configuration (VITE_API_URL)
- **Port**: 3000 (development), static files (production)
- **Deployment**: Static site hosting (Vercel, Netlify, etc.)

### Backend Architecture (Updated August 12, 2025)
- **Location**: `./backend/` directory (SEPARATED)
- **Runtime**: Node.js with Express.js  
- **Language**: TypeScript with ES modules
- **API**: RESTful endpoints for projects, testimonials, contacts, and chat
- **CORS**: Configured for frontend communication with credentials support
- **Storage**: In-memory storage with interface for future database integration
- **Port**: 5000 (configurable via PORT environment variable)
- **Health Check**: `/health` endpoint for deployment monitoring
- **Deployment**: Independent server deployment (Railway, Render, etc.)

### Key Design Decisions

1. **Monorepo Structure**: The application uses a shared directory for schemas and types, allowing code reuse between client and server
2. **Type Safety**: Full TypeScript implementation with shared schemas using Drizzle-Zod for validation
3. **Component Library**: Shadcn/ui provides a consistent, accessible design system
4. **Theme System**: CSS variables enable seamless dark/light mode switching
5. **Responsive Design**: Mobile-first approach with Tailwind's responsive utilities

## Key Components

### Portfolio Sections
- **Hero**: Introduction with call-to-action buttons
- **About**: Personal information and statistics
- **Portfolio**: Featured projects with filtering capabilities
- **Skills**: Technology categories with visual icons
- **Testimonials**: Client feedback with ratings
- **Contact**: Form for potential clients
- **Chatbot**: AI assistant for visitor engagement

### UI Components
- **Navbar**: Responsive navigation with theme toggle
- **Theme Provider**: Context-based dark/light mode management
- **Forms**: Contact form with validation and error handling
- **Cards**: Project and testimonial display components

### Data Models
- **Projects**: Portfolio items with technologies, links, and featured status
- **Testimonials**: Client reviews with ratings and company information
- **Contacts**: Lead capture with project details and budget information
- **Chat Messages**: AI conversation history with session management

## Data Flow

1. **Initial Load**: App fetches featured projects and testimonials on mount
2. **User Interactions**: Form submissions trigger API calls with optimistic updates
3. **Chat System**: Messages sent to OpenAI service with context about Alex's background
4. **Theme State**: Managed locally with localStorage persistence
5. **Error Handling**: Toast notifications for user feedback

## External Dependencies

### Core Libraries
- **React Ecosystem**: React, React DOM, React Query for state management
- **UI Components**: Radix UI primitives with custom styling
- **Styling**: Tailwind CSS with PostCSS processing
- **Forms**: React Hook Form with Zod validation
- **Routing**: Wouter for lightweight client-side routing

### Development Tools
- **Build**: Vite with React plugin and TypeScript support
- **Database**: Drizzle ORM configured for PostgreSQL (ready for future use)
- **Validation**: Zod schemas with Drizzle integration
- **Utilities**: Date-fns for date handling, clsx for conditional classes

### AI Integration
- **OpenAI**: GPT-4o model for chatbot responses with Alex's professional context
- **Context System**: Detailed knowledge base about skills, projects, and services

## Deployment Strategy

### Production Build
- **Client**: Vite builds optimized React bundle to `dist/public`
- **Server**: ESBuild bundles Node.js server to `dist/index.js`
- **Assets**: Static files served from build output directory

### Environment Configuration
- **Database**: Ready for PostgreSQL via DATABASE_URL environment variable
- **OpenAI**: Requires OPENAI_API_KEY for chat functionality
- **Development**: Vite dev server with Express API proxy

### Database Migration
- **Schema**: Defined in `shared/schema.ts` with Drizzle ORM
- **Migration**: `drizzle-kit push` command for schema deployment
- **Current State**: Uses in-memory storage, easily replaceable with database implementation

The application is designed for easy deployment to platforms like Vercel, Netlify, or traditional hosting with PostgreSQL database support.