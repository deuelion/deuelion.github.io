export const CLICKED=(NAME,CALLBACK)=>{
    let ELEMENT=document.querySelector(NAME);
    ELEMENT.addEventListener("click",(ELEMENT)=>{
        CALLBACK(ELEMENT)
    });
};