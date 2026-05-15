# Blind Box Swap Studio

This project is a course capstone for "Agentic AI and MCP" at Singapore Management University. It is a polished, responsive web app prototype for blind box toy collectors, built with vanilla JavaScript, a Firebase-compatible structure, and a "Neubrutalism" design aesthetic.

## Core Features

- **Dashboard**: A welcome header and a quick summary of the collector’s profile.
- **My Collection**: A card or grid-based library of blind box items.
- **Missing Items Intelligence**: Infers which items the user does not yet own based on their current collection.
- **Swap Match Finder**: Matches users based on duplicates and wishlists.
- **Collector Profiles**: Mock profiles for several users with collecting preferences and owned items.
- **AI Assistant Sidebar**: A placeholder for a future chatbot integration with Gemini API.
- **Pricing Page**: A page with tiered pricing options.

## How to Run

1.  Clone this repository.
2.  Open `index.html` in your web browser.

That's it! The app is designed to run without any build steps or server configurations.

## Project Structure

- `index.html`: The main HTML file.
- `styles.css`: The main stylesheet with the Neubrutalism design.
- `app.js`: The main JavaScript file for application logic.
- `mock-data.js`: Contains all the mock data for the application.
- `matching-engine.js`: The logic for the swap matching feature.
- `pricing.css`: The stylesheet for the pricing page.
- `pricing.js`: The JavaScript file for the pricing page.
- `README.md`: This file.
- `blueprint.md`: The project's architecture and development plan.
- `images/`: A directory for all the images used in the application.

## Future Extensions

### Firebase Integration

- **Authentication**: Use Firebase Authentication to manage user sign-up and login.
- **Firestore**: Replace mock data with live data from Firestore. Collections for `users`, `series`, and `items` will be created.
- **Cloud Functions**: Implement Cloud Functions to handle more complex backend logic, such as the swap matching algorithm, to run on the server side.
- **Hosting**: Deploy the application using Firebase Hosting.

### Gemini API Integration

- **AI Assistant**: Connect the AI Assistant sidebar to the Gemini API to provide intelligent responses to user queries.
- **Swap Recommendations**: Use the Gemini API to provide more personalized and intelligent swap recommendations.
- **Image Recognition**: Use the Gemini API to allow users to upload images of their toys and have them automatically identified and added to their collection.
