import styles from "./navigation.module.css";

const Navigation = ({ setPage }) => {

    const pages = ["Home", "Books", "TouristPlaces"];

    const handleClick = (page) => {
        setPage(page);
    };

    return (
        <nav className={styles.nav}>
            {pages.map((page) => (
                <div
                    key={page}
                    className={styles.navItem}
                    onClick={() => handleClick(page)}
                >
                    {page}
                </div>
            ))}
        </nav>
    );
};

export default Navigation;