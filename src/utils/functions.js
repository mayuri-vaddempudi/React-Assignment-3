export const getImageURL = (imageName) => {
    // This assumes all images are in src/assets/images
    return new URL(`../assets/images/${imageName}`, import.meta.url).href;
};