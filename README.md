# Online Library System

This is a simple Online Library System created using React and Vite.

## Features

* Home page with book categories
* Popular books section
* Browse books
* Search books by title or author
* Filter books by category
* View book details
* Add new books
* Redux for managing books
* Form validation
* 404 Page Not Found page
* Dark purple theme

## Technologies Used

* React
* Vite
* React Router
* Redux Toolkit
* React Redux
* CSS

## How to Run the Project

1. Clone or download the project.

2. Open the project folder in VS Code.

3. Open the terminal and install the required packages:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL shown in the terminal, usually:

```text
http://localhost:5173
```

## Project Structure

```text
src
├── components
│   ├── Navbar.jsx
│   └── BookCard.jsx
│
├── pages
│   ├── Home.jsx
│   ├── BrowseBooks.jsx
│   ├── BookDetails.jsx
│   ├── AddBook.jsx
│   └── NotFound.jsx
│
├── redux
│   ├── booksSlice.js
│   └── store.js
│
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Note

The project uses dummy book data for demonstration purposes. Books added through the Add Book page are stored in the Redux state while the application is running.

## GitHub Repository

[Online Library GitHub Repository](https://github.com/userManny/Online-Library)
