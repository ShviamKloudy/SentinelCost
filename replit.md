# Azure Sentinel Multi-Tier Pricing Calculator

## Overview

This is a specialized web application that helps organizations optimize their Azure Sentinel logging costs by comparing single-tier versus multi-tier data storage approaches. The calculator allows users to input their data volumes across different log types (Analytics, Basic, and Data Lake tiers) and see real-time cost comparisons with detailed breakdowns including ingestion and retention costs across multiple Azure regions.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query for server state management and caching
- **Styling**: Tailwind CSS with a custom design system based on shadcn/ui components
- **Build Tool**: Vite for fast development and optimized production builds

### Component Structure
- **UI Components**: Comprehensive shadcn/ui component library with Radix UI primitives
- **Pricing Calculator**: Modular components for cost comparison, interactive sliders, detailed breakdowns, and tier recommendations
- **Design System**: Custom Azure-themed color palette with CSS variables for consistent branding

### Backend Architecture
- **Runtime**: Node.js with Express.js for the web server
- **Development Setup**: Hot module replacement and development middleware via Vite integration
- **API Structure**: RESTful API endpoints with `/api` prefix (currently minimal setup)
- **Storage Interface**: Abstracted storage layer with in-memory implementation (ready for database integration)

### Data Storage Solutions
- **Database ORM**: Drizzle ORM configured for PostgreSQL with type-safe schema definitions
- **Database Provider**: Neon Database (serverless PostgreSQL) via connection string
- **Schema Management**: Drizzle Kit for migrations and schema synchronization
- **Current Implementation**: In-memory storage with interface ready for database integration

### Authentication and Authorization
- **Session Management**: Connect-pg-simple for PostgreSQL session storage
- **User Schema**: Basic user model with username/password fields and UUID primary keys
- **Security**: Prepared for authentication implementation with existing user storage interface

### External Dependencies
- **Database**: Neon Database (serverless PostgreSQL)
- **UI Framework**: Radix UI primitives for accessible component foundation
- **Development Tools**: Replit-specific plugins for development environment integration
- **Styling**: Tailwind CSS with PostCSS for processing
- **Form Handling**: React Hook Form with Zod validation schemas
- **Date Utilities**: date-fns for date manipulation and formatting

### Pricing Calculation Engine
- **Multi-Region Support**: Pricing data for Southeast Asia, East US, West Europe, and Australia East
- **Cost Categories**: Separate calculation for ingestion costs and 6-month retention costs
- **Real-time Updates**: Interactive sliders trigger immediate cost recalculations
- **Optimization Logic**: Automatic comparison between single-tier and multi-tier approaches with savings calculations

### Development and Deployment
- **Build Process**: Vite for frontend bundling, esbuild for backend compilation
- **Environment Configuration**: Separate development and production configurations
- **Type Safety**: Full TypeScript coverage across frontend, backend, and shared schemas
- **Code Organization**: Monorepo structure with shared schemas and clear separation of concerns