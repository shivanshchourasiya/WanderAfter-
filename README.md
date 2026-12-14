# WANDER — Find your next great escape

# WanderAfter 🌍

### ✈️ Explore Places. Plan Trips. Travel Smarter.

🌐 **[Visit Live Website](https://shivanshchourasiya.github.io/WanderAfter-/) 

## 🌍 About the Project

Our platform is designed to make travel planning easier, smarter, and more convenient. It helps travelers explore popular destinations across different countries and cities, discover famous tourist attractions, and plan their trips according to their preferences and budget.

Whether someone is planning a weekend getaway or an international vacation, our platform brings useful travel information together in one place.

## 🎯 Problem Statement

Planning a trip can be confusing and time-consuming. Travelers often need to visit multiple websites to find popular destinations, attraction timings, ticket prices, booking information, and estimated travel expenses.

It can also be difficult to manage a travel budget while deciding which places to visit.

## 💡 Our Solution

We provide a centralized travel discovery and planning platform where users can:

- Explore countries and cities.
- Discover famous tourist attractions.
- Check attraction timings and entry fees.
- Find relevant booking information.
- Estimate and manage their travel budget.
- Plan their trips according to their preferences.

## ✨ Key Features

1. **Destination Discovery:** Explore different countries and cities.
2. **Popular Attractions:** Find famous tourist places and landmarks.
3. **Timings & Entry Fees:** View available information about visiting hours and ticket prices.
4. **Booking Information:** Find booking options and relevant details.
5. **Budget Planning:** Estimate trip expenses and manage travel budgets.
6. **Travel Planning:** Organize destinations and plan trips conveniently.
7. **User-Friendly Interface:** Simple and intuitive experience for travelers.

## 🛠️ Technologies Used

- HTML5 – Website Structure
- CSS3 – Styling and Responsive Design
- JavaScript – Interactivity and Functionality

## 🚀 How to Run Locally

1. Clone this repository.
2. Open the project folder.
3. Open `index.html` in your browser.
4. Alternatively, use VS Code Live Server.

## 🎯 Project Goal

Our goal is to simplify travel planning by bringing destination discovery, attraction information, and budget management together in one convenient platform.
## Project Structure

```text
wanderafter/
├── index.html          # Main HTML document
├── css/
│   └── styles.css      # Complete styling, responsive layouts, and theme variables
├── js/
│   └── main.js         # GSAP animations, destination dataset, filters, estimator, and UI logic
├── package.json        # Project metadata and local server scripts
├── .gitignore          # Standard ignore rules
└── README.md           # Project documentation
```

## External Dependencies

Loaded via CDN in `index.html`:

- **GSAP 3.12.5** & **ScrollTrigger** (`cdnjs.cloudflare.com`)
- **Google Fonts**: `Cormorant Garamond`, `Inter`, and `Noto Serif JP`

## Running Locally

Because this is a static web application with no build step required, you can run it in any of the following ways:

1. **Open directly in a browser**:
   Double-click `index.html` or open it in your browser.

2. **Serve via Node.js**:
   ```bash
   npm start
   ```
   *(Runs `npx serve .` and opens a local static server.)*

3. **Serve via Python**:
   ```bash
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000`.
