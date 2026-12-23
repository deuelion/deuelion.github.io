export const FUNCTIONED=(NAME,FUNC,CALLBACK)=>{
    const ELEMENT=document.querySelector(NAME);
    ELEMENT.addEventListener(FUNC,()=>{CALLBACK(ELEMENT)});
};