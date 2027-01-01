export const APPICONER=(NAME,LIGHT,DARK,CALLBACK)=>{
    const ELEMENT=document.querySelector(NAME);
    if (sessionStorage.getItem("MODE") === "DARK" ) {
        ELEMENT.src=LIGHT;
    } else {
        ELEMENT.src=DARK;
    }
    ELEMENT.addEventListener("click",(ELEMENT)=>{
        CALLBACK(ELEMENT);
    });
};