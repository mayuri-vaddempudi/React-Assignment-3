import { books } from "../../data/data";
import styles from "./books.module.css";
import { getImageURL } from "../../utils/functions";

const Books = ({ showBooks, toggleBook }) => {
  return (
    <div className={styles.booksPage}>
      <h1>Books Collection</h1>
      <div className={styles.bookList}>
        {books.map((book, index) => (
          <div key={index} className={styles.bookCard}>
            <button className={styles.button} onClick={() => toggleBook(index)}>
              {showBooks[index] ? "Hide the details" : "Show the details"}
            </button>

            {showBooks[index] && (
              <div>
                <img src={getImageURL(book.image)} alt={book.title} />
                <h3>{book.title}</h3>
                <p>by {book.author}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Books;
