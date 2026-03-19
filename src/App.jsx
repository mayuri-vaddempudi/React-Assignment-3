import { useState } from "react";
import Navigation from "./components/Navigation";
import Home from "./components/Home";
import Books from "./components/Books";
import TouristPlaces from "./components/Tourist";
import { books } from "./data/data";

function App() {
  const [page, setPage] = useState("Home");
  const [showBooks, setShowBooks] = useState(
    books.reduce((acc, book, i) => ({ ...acc, [i]: true }), {})
  );

  // toggle function for a specific book
  const toggleBook = (index) => {
    setShowBooks((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <div>
      <Navigation setPage={setPage} />

      {page === "Home" && <Home />}
      {page === "Books" && (
        <Books showBooks={showBooks} toggleBook={toggleBook} />
      )}
      {page === "TouristPlaces" && <TouristPlaces />}
    </div>
  );
}

export default App;
