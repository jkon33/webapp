# Business Web Application

A professional Express.js web application with working hours access control, featuring a responsive design with three main pages: Home, Our Services, and Contact Us.

## 🚀 Features

- **Three Interactive Pages**
  - Home page with company introduction and features
  - Services page showcasing offered solutions
  - Contact page with form and company information

- **Smart Access Control**
  - Custom middleware that restricts access to working hours only
  - Available: Monday to Friday, 9:00 AM - 5:00 PM
  - Friendly error message when accessed outside working hours

- **Modern Design**
  - Fully responsive layout
  - Gradient backgrounds and smooth animations
  - Card-based design with hover effects
  - Mobile-friendly navigation bar

- **Professional Styling**
  - Clean, modern UI
  - Consistent branding across all pages
  - Accessible color scheme

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v12 or higher)
- [npm](https://www.npmjs.com/) (comes with Node.js)

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <your-repository-url>
   cd web-app


2. **Install dependencies**
   ```bash
   npm install


3. **Verify the project structure**
   ```text
web-app/
├── package.json
├── server.js
├── README.md
├── middleware/
│   └── workingHours.js
├── public/
│   └── style.css
└── views/
    ├── home.html
    ├── services.html
    └── contact.html   

**🏃‍♂️ Running the Application**

**Start the server**
  ```bash
  npm start

**Access the application**
**Open your browser and navigate to:**
  ```text
  http://localhost:3000