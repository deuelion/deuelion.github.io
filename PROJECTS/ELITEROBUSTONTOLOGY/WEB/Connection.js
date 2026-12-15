import { WEBDESKTOPHOMEPAGE, WEBMOBILEPAGE } from "./Pages.js";
export const PROJECT=()=>{
    localStorage.setItem("Updates",new Date());
    if (screen.width <= 800 ) {
       window.WEBMOBILEPAGE=WEBMOBILEPAGE();
    } else { 
        window.WEBDESKTOPHOMEPAGE=WEBDESKTOPHOMEPAGE();
    };
};