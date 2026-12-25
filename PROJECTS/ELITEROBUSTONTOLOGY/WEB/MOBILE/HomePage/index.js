import { WEBMOBILEBOOKINGPAGE } from "../BookingPage/index.js";
export const WEBMOBILEPAGE=()=>{
    DISPLAY("",`
        <header>
            <img class="Logo">
            <h1 class="Name">Elite Robust Ontology</h1>
            <button class="BookButton">Email</button>
        </header> 
    `);
    APPICON(".Logo",BLACKBACKICON,BLACKBACKICON,()=>{});
    CLICKED(".Logo",()=>{ROUTE("",WEBMOBILEBOOKINGPAGE(),"WEBMOBILEPAGE");});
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