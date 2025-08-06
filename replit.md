# Overview

This is a QR code-based restaurant ordering system called "STG Afro Lounge" that enables customers to scan QR codes at tables to view menus and place orders. The system features a comprehensive React frontend with separate client and admin interfaces, an Express.js backend with WebSocket support for real-time notifications, and full restaurant management capabilities. The application is designed for German restaurants with mobile-first customer interface and desktop admin dashboard, using modern web technologies including shadcn/ui components, Tailwind CSS, and Drizzle ORM for database management.

## Recent Changes (January 2025)
- Restructured menu into 2 main categories: "Getränke" and "Gerichte" for German localization
- Removed customer notifications section from client interface for cleaner UX
- Rebranded application from "D-Gastro24" to "STG Afro Lounge" throughout all interfaces
- All drink categories (alcoholic and non-alcoholic) now grouped under "Getränke" (German)
- All food items (fingerfood and main dishes) now grouped under "Gerichte" (German)
- Enhanced UI with proper routing for client (/), admin (/admin), and restaurant (/restaurant) views
- **Translation Optimization (January 4, 2025)**: Implemented comprehensive bilingual system with 90+ translations, optimized for German/English switching, improved UX with context-aware translations and proper localization for dates/times
- **Invitation System Removed (August 4, 2025)**: Completely removed invitation link system per user request - restaurant now has open access without invitation codes
- **Fixed Header Implementation (August 5, 2025)**: Implemented fully fixed header on client ordering page that remains stable during scrolling, with proper content spacing and mobile cart repositioning
- **Mobile Cart Repositioning (August 5, 2025)**: Moved mobile cart button from floating center-right position to integrate directly next to navigation tabs for better UX and accessibility
- **Header Cart Integration (August 5, 2025)**: Positioned cart button in header with visible article count badge, removing redundant article count text for cleaner design
- **Language Selector Repositioning (August 5, 2025)**: Moved language selector to end of header and positioned cart button in its original location for optimal visibility
- **Header Sticky Enhancement (August 5, 2025)**: Enhanced header with sticky positioning and hardware acceleration for ultra-stable scrolling behavior on all devices
- **Business Day Revenue Tracking (August 5, 2025)**: Modified daily revenue calculation to reset at 9:00 AM instead of midnight, allowing revenue to persist through closing until the next morning
- **STG Logo Integration (August 5, 2025)**: Added authentic STG Afro Lounge logo in header replacing generic icon
- **Category Background Enhancement (August 5, 2025)**: Applied restaurant photo as background image for main menu categories section with overlay for better readability
- **STG Color Palette Update (August 5, 2025)**: Implemented logo-inspired color scheme with premium gold/orange gradients, enhanced mobile-friendly touch targets (44px minimum), and premium card styling with backdrop blur effects
- **Header Background Enhancement (August 5, 2025)**: Applied STG restaurant photo as full header background with gradient overlay for optimal text readability and premium visual impact
- **Contact Information Integration (August 5, 2025)**: Added STG contact details (T2 6, 68161 Mannheim, 0177 7997569) to welcome section with clickable phone number and location icons
- **Authentic Business Information Update (August 5, 2025)**: Updated footer with real STG operating hours (16h-2h, closed Mondays), removed email, added authentic Instagram link (@stg_afro_lounge)
- **Complete Drink Menu Update (August 5, 2025)**: Implemented comprehensive drinks price list with 9 categories including Bier, Wein, Shots & Short Drinks, Champagne, Cognac, Vodka, Whiskey Bottle, Sekt, and Cocktails with authentic STG pricing
- **Complete Food Menu Update (August 5, 2025)**: Updated all dish categories with authentic STG pricing - Main Dishes reduced to 10€ with plantain salad and protein choice, added new Cameroon dishes section (Eru, Ndolé, Poisson braisé), restructured Snacks & Fingerfood with correct pricing
- **Complete Table System Implementation (August 5, 2025)**: Implemented full table numbering system 1-22 plus VIP 1 and VIP 2 with specialized QR code generation, VIP table styling, and comprehensive QR code management in admin panel
- **Bulk QR Download System (August 5, 2025)**: Added comprehensive bulk download functionality for all 24 table QR codes with progress tracking, professional flyer generation with authentic STG logo, and organized file management system
- **Automatic Order History Cleanup (August 5, 2025)**: Implemented 24-hour automatic deletion system for orders and notifications, running cleanup every hour to maintain database performance and privacy compliance
- **Three-Language Support (August 6, 2025)**: Extended bilingual system to trilingual with German, English, and French support throughout the client interface, including updated language toggle cycling through all three languages

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for fast development
- **UI Library**: shadcn/ui components built on Radix UI primitives for accessible, customizable components
- **Styling**: Tailwind CSS with custom restaurant theme variables and responsive design
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation for type-safe form handling

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Real-time Communication**: WebSocket server for live order notifications to admin dashboard
- **API Design**: RESTful API endpoints with consistent error handling and request logging
- **Development**: Hot reload with Vite integration for seamless full-stack development

## Data Storage
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for database migrations and schema changes
- **Fallback Storage**: In-memory storage implementation for development/testing
- **Connection**: Neon Database serverless PostgreSQL for production deployment

## Database Schema
- **Users**: Admin authentication with username/password
- **Menu Items**: Product catalog with descriptions, prices, categories, images, and availability
- **Orders**: Customer orders with table numbers, item lists, totals, and status tracking
- **Notifications**: Real-time alerts for new orders and status updates

## Authentication & Authorization
- **Session Management**: Express sessions with PostgreSQL session store
- **Admin Access**: Simple username/password authentication for restaurant staff
- **Customer Access**: Table-based access via QR codes (no customer authentication required)

## Real-time Features
- **WebSocket Integration**: Bidirectional communication for instant order notifications
- **Live Updates**: Automatic refresh of order status and admin dashboard
- **Connection Management**: Automatic reconnection and error handling for WebSocket clients

## Mobile-First Design
- **Responsive Layout**: Optimized for mobile devices (primary customer interface)
- **Touch-Friendly**: Large buttons and intuitive gestures for smartphone users
- **Progressive Enhancement**: Works on all devices from mobile to desktop

## Development Features
- **Type Safety**: Full TypeScript coverage across frontend, backend, and shared schemas
- **Code Sharing**: Shared types and schemas between client and server
- **Development Tools**: Hot reload, error overlays, and development banner integration
- **Build System**: Optimized production builds with code splitting and tree shaking

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **PostgreSQL**: Primary database engine for persistent data storage

## UI Framework
- **Radix UI**: Headless component primitives for accessibility and customization
- **shadcn/ui**: Pre-built component library with consistent design system
- **Lucide React**: Icon library for modern, consistent iconography

## Development Tools
- **Vite**: Build tool and development server with React plugin
- **Drizzle**: Database ORM with TypeScript support and migration tools
- **TanStack Query**: Data fetching and caching library for API state management

## Runtime Dependencies
- **Express.js**: Web application framework for Node.js backend
- **WebSocket (ws)**: Real-time bidirectional communication library
- **React Router (Wouter)**: Lightweight routing for single-page application
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development

## Validation & Forms
- **Zod**: TypeScript-first schema validation library
- **React Hook Form**: Performant forms with easy validation integration
- **Hookform Resolvers**: Bridge between React Hook Form and Zod validation

## Session Management
- **connect-pg-simple**: PostgreSQL session store for Express sessions
- **Express Session**: Server-side session management middleware