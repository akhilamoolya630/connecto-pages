# Conneto — EJS Project

## Project Structure
```
conneto/
├── app.js                    # Express server & routes
├── package.json
├── public/                   # Static assets (CSS, JS, images)
└── views/
    ├── index.ejs             # Home page
    ├── about.ejs             # About page
    ├── contact.ejs           # Contact page
    ├── signin.ejs            # Sign In page
    ├── signup.ejs            # Sign Up page
    ├── dashboard.ejs         # Dashboard (authenticated)
    └── partials/
        ├── nav.ejs           # Shared navigation bar
        └── footer.ejs        # Shared footer
```

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Run the server**
   ```bash
   npm start
   # or for development with auto-reload:
   npm run dev
   ```

3. **Open in browser**
   ```
   http://localhost:3000
   ```

## EJS Features Used
- `<%- include('partials/nav') %>` — includes the shared nav partial
- `<%- include('partials/footer') %>` — includes the shared footer partial
- `<%= page %>` — active link highlighting via the `page` variable
- `<%= user.name %>` — dynamic user data on dashboard
- `<% if / forEach %>` — conditional rendering and loops on dashboard
