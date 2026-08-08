import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import BookCard from "../components/BookCard";

function Home() {
  const books = useSelector((state) => state.books.books);

  const popular = books.slice(0, 4);

  return (
    <div>
      <h1>Welcome to Online Library</h1>

      <p>Choose a category below.</p>

      <div className="cat">
        <Link to="/books/Fiction">Fiction</Link>

        <Link to="/books/Non-Fiction">Non-Fiction</Link>

        <Link to="/books/Sci-Fi">Sci-Fi</Link>

        <Link to="/books/History">History</Link>
      </div>

      <h2>Popular Books</h2>

      <div className="grid">
        {popular.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
}

export default Home;