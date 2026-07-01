# Sovchi Technology Website

A modern, responsive landing page for Sovchi Technology, specializing in smart installations including CCTV, solar systems, networking, and electrical services across Nigeria.

## Features

- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Smooth Animations**: Fade-in effects and hover transitions
- **Interactive Elements**:
  - Mobile menu toggle
  - FAQ accordion
  - Form validation and submission
  - Back to top button
- **Modern UI**: Built with Tailwind CSS for a sleek, professional look

## Tech Stack

- HTML5
- Tailwind CSS
- Vanilla JavaScript

## Getting Started

1. Clone or download the project files
2. Open `index.html` in your browser, or
3. Run a local server: `python -m http.server 8000` and visit `http://localhost:8000`

## Project Structure

```
/
├── index.html          # Main HTML file
├── script.js           # JavaScript functionality
├── package.json        # Dependencies
├── tailwind.config.js  # Tailwind configuration
├── src/
│   ├── input.css       # Tailwind input
│   └── output.css      # Compiled CSS
└── img/                # Images and assets
```

## Email Form Setup (EmailJS)

To enable email sending from forms:

1. **Sign up** at [EmailJS](https://www.emailjs.com/)
2. **Create a service** (Gmail, Outlook, etc.)
3. **Create email templates** for each form:
   - Feedback template
   - Quote request template  
   - Contact form template
4. **Get your keys**:
   - Public Key
   - Service ID
   - Template IDs

5. **Update `script.js`**:
   ```javascript
   emailjs.init("YOUR_PUBLIC_KEY");
   
   // In form handlers, replace:
   "YOUR_SERVICE_ID" → your service ID
   "YOUR_TEMPLATE_ID" → template ID for feedback
   "YOUR_QUOTE_TEMPLATE_ID" → template ID for quotes
   "YOUR_CONTACT_TEMPLATE_ID" → template ID for contact
   ```

6. **Test the forms** - they will now send real emails!

## Development

To modify styles, edit `src/input.css` and rebuild with Tailwind.

## Contact

For inquiries: starapeman4life@gmail.com
Phone: +234 805 902 3784