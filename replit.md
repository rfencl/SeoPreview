# SEO Meta Tag Analyzer

## Overview

A full-stack web application that analyzes websites for SEO optimization by extracting and evaluating meta tags, Open Graph tags, and Twitter Cards. The application provides detailed recommendations and visual previews of how content will appear across different platforms (Google Search, Facebook, Twitter, etc.). Built with a React frontend using shadcn/ui components and an Express.js backend, featuring a modern design system and comprehensive SEO analysis capabilities.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **State Management**: TanStack Query for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Design**: RESTful API with a single `/api/analyze` endpoint for SEO analysis
- **Web Scraping**: Cheerio library for HTML parsing and meta tag extraction
- **Data Storage**: In-memory storage implementation with interface for future database integration
- **Development Setup**: Vite integration for hot module replacement in development

### Database Schema
- **ORM**: Drizzle ORM with PostgreSQL dialect configured
- **Tables**: 
  - `users`: User authentication with username/password
  - `seo_analyses`: Stores analysis results with URL, meta tags, scores, and recommendations
- **Data Types**: JSONB fields for flexible meta tag and recommendation storage

### SEO Analysis Engine
- **Meta Tag Extraction**: Comprehensive parsing of title, description, Open Graph, and Twitter meta tags
- **Scoring System**: Multi-dimensional scoring for basic tags, Open Graph, and Twitter Cards
- **Recommendation Engine**: Generates actionable SEO improvement suggestions
- **Preview Generation**: Creates visual previews for Google Search, Facebook, and Twitter

### Authentication & Authorization
- Basic user management system with planned session-based authentication
- User-specific analysis history storage capability

## External Dependencies

### Core Framework Dependencies
- **React & Ecosystem**: React 18, React DOM, React Hook Form, TanStack Query
- **Backend**: Express.js, Node.js with ES modules
- **Build Tools**: Vite, TypeScript, esbuild for production builds

### Database & ORM
- **Database**: PostgreSQL (configured via Neon serverless)
- **ORM**: Drizzle ORM with Drizzle Kit for migrations
- **Session Storage**: connect-pg-simple for PostgreSQL session storage

### UI & Styling
- **Component Library**: Radix UI primitives for accessible components
- **Styling**: Tailwind CSS with PostCSS and Autoprefixer
- **Icons**: Lucide React icon library
- **Utility Libraries**: clsx, class-variance-authority for conditional styling

### Data Processing
- **Web Scraping**: Cheerio for server-side HTML parsing
- **Validation**: Zod for runtime type validation and schema generation
- **Date Handling**: date-fns for date manipulation

### Development Tools
- **Replit Integration**: Replit-specific Vite plugins and runtime error handling
- **TypeScript**: Full TypeScript configuration with path mapping
- **Hot Reload**: Vite development server with Express integration

### Utility Libraries
- **UUID Generation**: crypto.randomUUID for unique identifiers
- **Command Interface**: cmdk for command palette functionality
- **Unique ID Generation**: nanoid for shorter unique identifiers