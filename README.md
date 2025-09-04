# Management System

A modern web application built with Vite + React + TypeScript for managing station records and Bill of Materials (BOM) with bilingual support (Thai/English).

## Features

### Station Management
- **Full CRUD Operations**: Create, read, update, and delete station records
- **Advanced Search**: Search stations by name, location, or station type
- **Special Operations**: 
  - **Rename**: Change station name via dedicated API endpoint
  - **Relocate**: Update station location via dedicated API endpoint
- **Detailed Views**: Click on station names to view comprehensive details
- **Data Validation**: Client-side validation with proper error handling

### BOM (Bill of Materials) Management
- **Complete BOM CRUD**: Create, read, update, and delete BOM records
- **Product & Revision Management**: Track product codes and their revisions
- **Dynamic Item Management**: 
  - Add/remove material items within each BOM
  - Edit material codes and required quantities
  - Dedicated "Add Items" operation for existing BOMs
- **Advanced Search**: Search BOMs by product code or revision
- **Detailed Views**: Click on product codes to view full BOM details including all materials
- **Validation**: Comprehensive validation for all fields including minimum quantities

### User Experience
- **Bilingual Support**: Toggle between Thai and English languages in real-time
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Toast Notifications**: Success and error messages for user actions
- **Loading States**: Visual feedback during API operations
- **Confirmation Dialogs**: Prevent accidental deletions
- **Modal Interfaces**: Clean, focused forms and detail views

### Technical Features
- **TypeScript**: Fully typed for better development experience
- **Axios HTTP Client**: Centralized API communication with error handling
- **Modular Architecture**: Clean separation of services, components, and pages
- **Internationalization**: React-i18next for comprehensive language support

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Setup**
   ```bash
   # Copy the example environment file
   cp .env.example .env
   
   # Edit .env and set your API base URL
   VITE_API_BASE_URL=http://localhost:5000
   ```

3. **Development Server**
   ```bash
   npm run dev
   ```

4. **Build for Production**
   ```bash
   npm run build
   ```

## API Endpoints

### Station Management
- `GET /api/Stations` - List all stations (with optional search)
- `GET /api/Stations/{id}` - Get station details
- `POST /api/Stations` - Create new station
- `DELETE /api/Stations/{id}` - Delete station
- `PUT /api/Stations/{id}/rename` - Rename station
- `PUT /api/Stations/{id}/relocate` - Relocate station

### BOM Management
- `GET /api/Bom` - List all BOMs (with optional search)
- `GET /api/Bom/{id}` - Get BOM details
- `POST /api/Bom` - Create new BOM
- `PUT /api/Bom/{id}` - Update entire BOM (product, revision, items)
- `DELETE /api/Bom/{id}` - Delete BOM
- `POST /api/Bom/{id}/items` - Add items to existing BOM

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── BomTable.tsx         # BOM data table
│   ├── BomForm.tsx          # BOM create/edit form
│   ├── BomItemEditor.tsx    # Dynamic item management
│   ├── BomDetails.tsx       # BOM detail viewer
│   ├── AddItemsDialog.tsx   # Add items to existing BOM
│   ├── StationTable.tsx     # Station data table
│   ├── StationForm.tsx      # Station create/edit form
│   ├── ConfirmDialog.tsx    # Confirmation dialogs
│   ├── LanguageSwitcher.tsx # Language toggle
│   └── Toast.tsx            # Notification system
├── pages/              # Page components
│   ├── Index.tsx           # Landing page
│   ├── StationPage.tsx     # Station management
│   ├── BomPage.tsx         # BOM management
│   └── NotFound.tsx        # 404 page
├── services/           # API service layer
│   ├── api.ts              # Axios instance
│   ├── stationService.ts   # Station API calls
│   └── bomService.ts       # BOM API calls
├── types/              # TypeScript type definitions
│   ├── station.ts          # Station types
│   └── bom.ts              # BOM types
├── i18n/               # Internationalization files
│   ├── index.ts            # i18n configuration
│   ├── en.json             # English translations
│   └── th.json             # Thai translations
└── hooks/              # Custom React hooks
```

## Internationalization

The application supports two languages:
- **English** (default): `src/i18n/en.json`
- **Thai**: `src/i18n/th.json`

Users can switch languages using the language switcher in the header. All UI elements, validation messages, and notifications are fully translated.

## Technologies

- **Frontend**: Vite + React 18 + TypeScript
- **Styling**: Tailwind CSS with custom design system
- **HTTP Client**: Axios with interceptors
- **Internationalization**: React-i18next
- **Routing**: React Router DOM
- **State Management**: React hooks
- **Icons**: Lucide React