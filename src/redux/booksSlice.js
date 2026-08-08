import { createSlice } from "@reduxjs/toolkit";

const booksSlice = createSlice({
  name: "books",
  initialState: {
    books: [
      {
        id: 1,
        title: "The Alchemist",
        author: "Paulo Coelho",
        category: "Fiction",
        description: "A young shepherd follows his dream to find a treasure.",
        rating: 4.5,
      },
      {
        id: 2,
        title: "Harry Potter",
        author: "J.K. Rowling",
        category: "Fiction",
        description: "A young wizard discovers his magical world.",
        rating: 4.8,
      },
      {
        id: 3,
        title: "Dune",
        author: "Frank Herbert",
        category: "Sci-Fi",
        description: "A story about politics, power and survival on a desert planet.",
        rating: 4.7,
      },
      {
        id: 4,
        title: "A Brief History of Time",
        author: "Stephen Hawking",
        category: "Non-Fiction",
        description: "A simple look at the universe, time and space.",
        rating: 4.6,
      },
      {
        id: 5,
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        category: "Fiction",
        description: "A story of wealth, love and the American dream.",
        rating: 4.4,
      },
      {
        id: 6,
        title: "Sapiens",
        author: "Yuval Noah Harari",
        category: "History",
        description: "A brief history of humans and civilization.",
        rating: 4.7,
      },
    ],
  },
  reducers: {
    addBook: (state, action) => {
      state.books.unshift(action.payload);
    },
  },
});

export const { addBook } = booksSlice.actions;

export default booksSlice.reducer;