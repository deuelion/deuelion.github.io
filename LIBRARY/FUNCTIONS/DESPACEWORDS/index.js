export const DESPACEDWORDS = (INPUT,CALLBACK) => {
    const originalWord = INPUT.split("%20").join(" ");
    CALLBACK(originalWord);
};