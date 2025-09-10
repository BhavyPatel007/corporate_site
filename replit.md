# Overview

Aurora Digital is a full-stack React application for a San Diego-based digital marketing agency. The project uses a modern tech stack with React frontend, Express backend, and PostgreSQL database to showcase the agency's services including website creation, optimization, local SEO, and digital marketing. The application features a responsive design with glassmorphism UI elements, comprehensive service offerings, portfolio showcases, and lead generation forms.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The client-side application is built with React 18 using TypeScript and follows a component-based architecture:

- **Routing**: Uses Wouter for lightweight client-side routing with pages for Home, About, Services, Portfolio, Process, and Contact
- **State Management**: React Query (TanStack Query) for server state management with custom query client configuration
- **UI Framework**: Shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling
- **Form Handling**: React Hook Form with Zod validation for type-safe form management
- **SEO**: React Helmet Async for dynamic meta tags and structured data (JSON-LD) implementation

## Backend Architecture

The server uses Express.js with TypeScript in a modular structure:

- **API Layer**: Express routes with middleware for logging, JSON parsing, and error handling
- **Storage Interface**: Abstracted storage layer with in-memory implementation (expandable to database)
- **Development Setup**: Vite integration for hot module replacement and development server

## Data Storage Solutions

- **Database**: PostgreSQL configured through Drizzle ORM with connection to Neon Database
- **Schema Management**: Drizzle Kit for migrations and schema management located in `shared/schema.ts`
- **Current Implementation**: In-memory storage for development with interface ready for database integration

## Authentication and Authorization

Basic user schema is defined with username/password fields, but authentication middleware is not yet implemented. The storage interface includes user CRUD operations ready for authentication integration.

## Styling and Design System

- **CSS Framework**: Tailwind CSS with custom design tokens and CSS variables
- **Theme**: Dark theme with glassmorphism effects using custom utility classes
- **Typography**: Custom font stack including Playfair Display (serif) and Inter (sans-serif)
- **Components**: Comprehensive UI component library with consistent spacing, colors, and animations

## Build and Development

- **Build Tool**: Vite for fast development and optimized production builds
- **TypeScript**: Strict type checking across client, server, and shared modules
- **Path Mapping**: Absolute imports configured for clean import statements
- **Asset Management**: Static asset handling with proper resolution in both development and production

# External Dependencies

## UI and Styling Dependencies

- **Radix UI**: Complete primitive component library for accessible UI components (accordion, dialog, dropdown, etc.)
- **Tailwind CSS**: Utility-first CSS framework with PostCSS for processing
- **Class Variance Authority**: Type-safe variant handling for component styling
- **Lucide React**: Icon library for consistent iconography throughout the application

## Development and Build Tools

- **Vite**: Build tool and development server with React plugin and runtime error overlay
- **TypeScript**: Type system for enhanced development experience and code safety
- **ESBuild**: Fast JavaScript bundler used by Vite for production builds

## Database and ORM

- **Drizzle ORM**: Type-safe SQL toolkit with PostgreSQL dialect support
- **Neon Database**: Serverless PostgreSQL database service (@neondatabase/serverless)
- **Drizzle Kit**: CLI tool for database migrations and schema management

## Form and Data Handling

- **React Hook Form**: Performant form library with minimal re-renders
- **Zod**: Schema validation library for type-safe data validation
- **TanStack React Query**: Data fetching and caching library for server state management

## Fonts and Assets

- **Google Fonts**: External font loading for Playfair Display, Inter, and other font families
- **Unsplash**: Image service used for placeholder images and portfolio examples

## Development Environment

- **Replit Integration**: Custom Replit plugins for development environment and error handling
- **Node.js**: Runtime environment with ES modules support
- **Connect-PG-Simple**: PostgreSQL session store for future session management implementation