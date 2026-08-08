import { useState } from "react";
import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import BookCard from "../components/BookCard";

function BrowseBooks() {
  const books = useSelector((state) => state.books.books);
  const { category } = useParams();

  const [search, setSearch] = useState("");

  let filteredBooks = books;

  if (category) {
    filteredBooks = filteredBooks.filter(
      (book) => book.category.toLowerCase() === category.toLowerCase()
    );
  }

  filteredBooks = filteredBooks.filter(
    (book) =>
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>Browse Books</h1>

      <input
        className="search"
        type="text"
        placeholder="Search by title or author"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="filters">
        <Link to="/books">All</Link>
        <Link to="/books/Fiction">Fiction</Link>
        <Link to="/books/Non-Fiction">Non-Fiction</Link>
        <Link to="/books/Sci-Fi">Sci-Fi</Link>
        <Link to="/books/History">History</Link>
      </div>

      <h2>{category ? category : "All Books"}</h2>

      <div className="grid">
        {filteredBooks.length > 0 ? (
          filteredBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))
        ) : (
          <p>No books found.</p>
        )}
      </div>
    </div>
  );
}

export default BrowseBooks;