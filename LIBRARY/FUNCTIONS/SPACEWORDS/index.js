export const SPACEDWORDS=(INPUT,CALLBACK)=>{
    const newWord = INPUT.split(" ").join("%20");
    CALLBACK(newWord);
};