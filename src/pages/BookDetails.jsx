import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";

function BookDetails() {
  const { id } = useParams();

  const books = useSelector((state) => state.books.books);

  const book = books.find((book) => book.id === Number(id));

  if (!book) {
    return (
      <div>
        <h1>Book Not Found</h1>
        <Link to="/books">Back to Browse</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>{book.title}</h1>

      <p>
        <b>Author:</b> {book.author}
      </p>

      <p>
        <b>Category:</b> {book.category}
      </p>

      <p>
        <b>Description:</b> {book.description}
      </p>

      <p>
        <b>Rating:</b> {book.rating}/5
      </p>

      <Link to="/books">Back to Browse</Link>
    </div>
  );
}

export default BookDetails;