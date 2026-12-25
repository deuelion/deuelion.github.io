import { WEBMOBILEBOOKINGPAGE } from "../BookingPage/index.js";
export const WEBMOBILEPAGE=()=>{
    window.WEBMOBILEBOOKINGPAGE=WEBMOBILEBOOKINGPAGE;
    DISPLAY("",`
            <header>
                <img class="Logo">
                <h1 class="Name">Elite Robust Ontology</h1>
                <button class="BookButton">BookNow</button>
                <img class="MenuIcon">
            </header> 
        `);
        APPICON(".Logo",SALIMULOGO,SALIMULOGO,()=>{});
        APPICON(".MenuIcon",BLACKMENUICON,BLACKMENUICON,()=>{});
        CLICKED(".BookButton",()=>{ROUTE(" ",WEBMOBILEBOOKINGPAGE,"WEBMOBILEPAGE");});
        const DATA=`
            .MenuIcon{
                width: 20px;
                height: 15px;
                margin: auto;
            }
            .Name{
                font-size: 16px;
            }
            .BookButton{
                width: 100px;
                background: forestgreen;
            }
        `;
        STYLERS(DATA);
};