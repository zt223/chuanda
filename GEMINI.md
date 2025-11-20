# Gemini Code Assistant Context: 无颜简汇虚拟搭配师 (Virtual Stylist)

## Project Overview

This is a React and TypeScript web application that functions as a "Virtual Stylist". It enables users to upload an image of a clothing item, and optionally a photo of a person to act as a model. The application then uses the Volcengine (火山引擎) Doubao (豆包) image generation AI to create photorealistic images of the model wearing the uploaded clothing in three different styles: Casual, Business, and Night Out.

The application supports both English and Chinese languages and dynamically generates prompts for the AI based on the selected language and style.

### Key Technologies

*   **Frontend Framework:** React
*   **Language:** TypeScript
*   **Build Tool:** Vite
*   **Styling:** Tailwind CSS (inferred from class names)
*   **AI Service:** Volcengine Doubao (豆包) Image Generation API

### Core Components

*   `App.tsx`: The main application component that manages state for images, generated outfits, and language settings.
*   `components/UploadSection.tsx`: The UI for uploading the clothing and optional model images.
*   `components/ResultCard.tsx`: Displays the AI-generated outfit image and suggested matching products.
*   `services/volcengineService.ts`: The service layer responsible for all communication with the Volcengine AI API. It constructs detailed prompts and handles API requests for image generation and editing.
*   `services/mockData.ts`: Provides mock data for "suggested products" that are displayed alongside the generated outfits.
*   `types.ts`: Contains all TypeScript type definitions for the application's data structures.

## Building and Running

**Prerequisites:**
*   Node.js and npm installed.

1.  **Install Dependencies:**
    ```bash
    npm install
    ```

2.  **Set Up Environment Variables:**
    Create a `.env.local` file in the root of the project and add your Volcengine API key:
    ```
    VOLCENGINE_API_KEY=your_volcengine_api_key_here
    ```
    *Note: If this key is not provided, the application will use a default placeholder key from `vite.config.ts`.*

3.  **Run the Development Server:**
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:3000`.

4.  **Build for Production:**
    ```bash
    npm run build
    ```
    The production-ready files will be placed in the `dist/` directory.

## Development Conventions

*   **Component-Based Architecture:** The UI is broken down into reusable React components located in the `src/components` directory.
*   **Styling:** Utility-first CSS with Tailwind CSS is used for styling directly in the `.tsx` files.
*   **State Management:** Component-level state is managed with React Hooks (`useState`).
*   **API Interaction:** All external API calls are isolated in the `src/services` directory, keeping data fetching logic separate from UI components.
*   **Typing:** The project uses TypeScript for static typing. Core types are centralized in `types.ts`.
*   **Internationalization (i18n):** Basic i18n is handled via a `translations.ts` file and a language toggle state in the `App.tsx` component.
