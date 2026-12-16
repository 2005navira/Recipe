# My Recipes

- **Student Name:** Navira
- **Student ID:** C253219
- **Project Topic:** Recipes
- **What was hardest:** Handling a wrong recipe id on the detail page, so that `/items/999` shows a message instead of crashing.

## Project Description

My Recipes is a simple React application that lets users browse a small collection of Bangladeshi recipes, search them by name and open each one on its own page.

## Features

- Home page with a recipe count worked out from the data
- Recipes page showing one card per recipe
- Search recipes by name, with a "Showing X of Y" count line
- "Nothing found" message when no recipe matches
- Individual recipe details page with a back button
- About page
- 404 page for invalid routes
- Responsive design that works at 375px wide

## Technologies Used

- React
- JavaScript
- React Router DOM
- HTML
- CSS
- Vite

## Installation and Setup

1. Clone the repository.
2. Open the project folder in the terminal.
3. Install the dependencies: `npm install`
4. Start the development server: `npm run dev`

## Project Structure

- `src/components` – Reusable components (Navbar, ItemCard)
- `src/data` – Recipe data (`items.js`)
- `src/pages` – Application pages
- `src/App.jsx` – Main application and routing
- `src/main.jsx` – Starts the app and turns on the router
- `src/index.css` – Global CSS styling

## Author

Developed as a Software Development 1 (CSE-2340) course project; React Assignment: My Collection.