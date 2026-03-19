import { touristPlaces } from "../../data/data";
import { useState } from "react";
import styles from "./tourist.module.css";
import { getImageURL } from "../../utils/functions";

const TouristPlaces = () => {
  const [showDescription, setShowDescription] = useState(
    touristPlaces.reduce((acc, place, i) => ({ ...acc, [i]: false }), {})
  );

  const handleToggle = (index) => {
    setShowDescription((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <div className={styles.touristPage}>
      <h1>Top Tourist Places</h1>
      <div className={styles.placesList}>
        {touristPlaces.map((place, index) => (
          <div key={index} className={styles.placeCard}>
            <img src={getImageURL(place.image)} alt={place.name} />
            <h3>{place.name}</h3>
            <p>{place.location}</p>
            <button
              className={styles.button}
              onClick={() => handleToggle(index)}
            >
              {showDescription[index] ? "Hide Description" : "Show Description"}
            </button>
            {showDescription[index] && (
              <p className={styles.description}>{place.description}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TouristPlaces;
