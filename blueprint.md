
# **Blind Box Swap Studio - Blueprint**

## **1. Overview**

This document outlines the development plan for the **Blind Box Swap Studio**, a responsive web app prototype for blind box toy collectors. The project serves as a course capstone for "Agentic AI and MCP" at Singapore Management University and is designed for a live workshop demo for an audience with intermediate HTML/CSS and limited JavaScript experience.

The core goal is to help collectors track their collections, identify missing items, and find swap partners intelligently. The app will be built with vanilla JavaScript and structured for future integration with Firebase and Gemini API.

## **2. Core Features & Implementation Plan**

The app will be developed in phases, focusing on clarity and modularity.

### **Phase 1: Foundation & UI Shell (Initial Build)**

- **Objective:** Create the basic HTML structure, CSS styling, and JavaScript modules.
- **`index.html`:**
  - Set up the main app container with a top app bar, a main content area, and a placeholder for the AI Assistant sidebar.
  - Define distinct "view" containers for:
    - `Dashboard / Home`
    - `My Collection`
    - `Swap Match Finder`
    - `Collector Profiles`
    - `Pricing Page`
- **`styles.css`:**
  - Implement a mobile-first, responsive design using Material Design principles.
  - Define styles for typography, color palette, cards, buttons, tabs, and the overall layout.
  - Ensure accessibility standards (WCAG 2.1 AA) are met with proper color contrast, focus indicators, and semantic element styling.
- **`app.js`:**
  - Implement a simple router to manage view switching.
  - Add event listeners for navigation (tabs/buttons).
  - Define placeholder rendering functions for each view.
- **`mock-data.js`:**
  - Create initial data structures for users, blind box series, and items.
  - Populate with enough data to make the prototype feel realistic.
- **`matching-engine.js`:**
  - Develop the initial `findSwapMatches` function.
  - Implement the core logic for identifying one-way and two-way swaps based on duplicates and wishlists.
- **`README.md` & `GEMINI.md`:**
  - Create `README.md` with project details.
  - Create `GEMINI.md` to outline AI integration steps for later phases.

### **Phase 2: View Rendering & Data Integration**

- **Objective:** Populate the UI with mock data and bring the views to life.
- **Dashboard:**
  - Render dynamic stats (total owned, duplicates, missing) based on mock data.
  - Wire up the "Find Swap Matches" CTA to navigate to the correct view.
- **My Collection:**
  - Render the user's collection as a grid of item cards.
  - Implement client-side filtering logic (series, rarity, owned, duplicate, missing).
  - Add visual tags ("Owned," "Duplicate," "Missing") to each card.
- **Missing Items Intelligence:**
  - Implement a function to compare the user's collection against the complete series list.
  - Display the "Missing from this series" section dynamically.
- **Swap Match Finder:**
  - Render match recommendations in a card layout.
  - Include the "Why this match works" explanation.
- **Collector Profiles:**
  - Create a view to display mock user profiles with their collection stats and wishlists.
  - Add compatibility indicators ("High match," etc.).

### **Phase 3: AI Assistant & Polish**

- **Objective:** Implement the AI Assistant placeholder and refine the user experience.
- **AI Assistant Sidebar:**
  - Style the chatbot drawer/sidebar.
  - Implement a static, mock-driven chat flow.
  - Add sample prompts and canned responses.
- **UI Polish:**
  - Add dummy loading skeletons and empty states for a more professional feel.
  - Implement smooth transitions between views.
  - Conduct a final accessibility review.

## **3. Styling, Design & Accessibility**

- **Framework:** Google Material Design principles.
- **Aesthetics:** Clean, modern, friendly, and collector-focused. The design will be visually balanced, with ample white space and a clear hierarchy.
- **Color Palette:** A vibrant and accessible color palette will be chosen.
- **Typography:** A compact, readable web app typography scale will be used.
- **Accessibility:**
  - **Semantic HTML:** Use `header`, `nav`, `main`, `section`, `button`, etc., correctly.
  - **Keyboard Navigation:** Ensure all interactive elements are reachable and operable via keyboard.
  - **ARIA Labels:** Add ARIA attributes where necessary to provide context for screen readers.
  - **Responsive Design:** The layout will adapt seamlessly from mobile to desktop screens.

## **4. Project Structure**

```
/
|-- index.html
|-- styles.css
|-- app.js
|-- mock-data.js
|-- matching-engine.js
|-- pricing.css
|-- pricing.js
|-- README.md
|-- blueprint.md
|-- images/
|   |-- (collector avatars, item images, etc.)
```

## **5. Mock Data Structure**

- **`users`:** An array of user objects. Each user has:
  - `id`, `name`, `avatar`
  - `collection`: An array of item objects they own.
  - `wishlist`: An array of item objects they want.
- **`series`:** An object where keys are series names and values are arrays of all items in that series.
- **`items`:** Item objects will have fields like `series`, `name`, `rarity`, `image`.

This structured plan ensures a clear path forward, allowing for iterative development and a final product that is both functional and easy to explain.
