# B-CREAMYY
B-CREAMY is a responsive landing page for "Pastrie", a fictional pastry shop. This project showcases a clean, modern design for a bakery website, built with fundamental web technologies. It features a responsive layout that adapts to various screen sizes, from mobile phones to desktops.

## Features

*   **Fully Responsive Design:** The layout adapts seamlessly to desktops, tablets, and mobile devices.
*   **Interactive Mobile Menu:** A clean hamburger menu provides easy navigation on smaller screens.
*   **Distinct Content Sections:** Includes a hero section to grab attention, an "About Us" section with social media links, and a menu section.
*   **Modern Styling:** Utilizes custom CSS variables for a consistent and easily customizable color scheme and typography.

## Technologies Used

*   **HTML5**
*   **CSS3**
*   **JavaScript**

## Getting Started

To view or run the project on your local machine, follow these steps:

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/riyashah30-butter/b-creamy.git
    ```
2.  **Navigate to the project directory:**
    ```bash
    cd riyashah30-butter-b-creamy
    ```
3.  **Open the website:**
    Open the `index1.html` file in your web browser to view the site.

## Project Structure

```
└── riyashah30-butter-b-creamy/
    ├── index1.html     # Main HTML file for the website structure
    ├── style.css       # CSS for styling all components
    ├── script.js       # JavaScript for mobile menu functionality
    └── images/         # Directory for website images
```

## How It Works

The website's primary interactivity is the mobile navigation menu.

*   **`script.js`**: This file contains the logic for the mobile menu. It adds click event listeners to the menu open (`#menu-open-button`) and close (`#menu-close-button`) buttons.
*   **Menu Toggle**: When one of these buttons is clicked, the script toggles a `show-mobile-menu` class on the `<body>` element.
*   **`style.css`**: The stylesheet uses media queries to detect screen width. On screens smaller than 900px, CSS rules associated with the `.show-mobile-menu` class are applied to show and hide the navigation menu with a smooth slide-in effect.
