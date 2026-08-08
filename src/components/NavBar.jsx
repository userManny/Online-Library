import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="nav">
      <h2>Library</h2>

      <div className="links">
        <Link to="/">Home</Link>
        <Link to="/books">Browse Books</Link>
        <Link to="/add-book">Add Book</Link>
      </div>
    </div>
  );
}

export default Navbar;