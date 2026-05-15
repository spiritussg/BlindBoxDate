# Blind Box Swap Studio

## Course Capstone Project: Agentic AI and MCP

This project is a prototype for a web application designed for blind box toy collectors. It serves as a course capstone for "Agentic AI and MCP" at Singapore Management University.

### Core Goal

The primary goal of Blind Box Swap Studio is to help collectors:
- Track their collections.
- Identify missing items from various series.
- Find intelligent swap matches with other collectors.

### Target Audience

The prototype is designed for a live workshop demo for business professionals with intermediate HTML/CSS skills but limited JavaScript experience. The code is written to be as clear, modular, and easy-to-understand as possible.

### Technology Stack

- **Vanilla JavaScript (ES6 Modules)**: For core application logic.
- **HTML5**: For structure and content.
- **CSS3**: For styling, following Google Material Design principles.
- **No frameworks or libraries**: To keep the codebase simple and accessible for learning purposes.

### Project Structure

The project is organized into the following files:

- **`index.html`**: The main entry point of the application, containing the HTML structure for all views.
- **`styles.css`**: Contains all the styles for the application, following Material Design guidelines.
- **`app.js`**: The main JavaScript file that handles UI rendering, event listeners, and view management.
- **`mock-data.js`**: Contains all the mock data for users, blind box series, and collections. This simulates a database for the prototype.
- **`matching-engine.js`**: Includes the core logic for the swap-matching algorithm.
- **`README.md`**: This file, providing an overview of the project.

### Future Integration Points

The application is architected to allow for future enhancements, with clear placeholders for:
- **Firebase Integration**: For persistent data storage and user authentication.
- **Gemini API Integration**: To power an AI-powered "Swap Assistant" chatbot.
