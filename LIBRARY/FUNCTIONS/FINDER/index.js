export const FINDER=(DATA, ELEMENT,ELEMENTONE, ACTION)=>{
    const user = DATA.find((item) => item[ELEMENT] === ELEMENTONE);
    return ACTION(user ? user : false);
};