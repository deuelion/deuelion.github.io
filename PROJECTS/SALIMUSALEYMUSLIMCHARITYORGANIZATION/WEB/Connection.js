import { WEBMOBILEHOMEPAGE } from "./Pages.js";

export const PROJECT=()=>{
    if (localStorage.getItem("Width") <= 360) {
       window.WEBMOBILEHOMEPAGE=WEBMOBILEHOMEPAGE();
    } else {
        
    }

};