import { WEBMOBILEPAGE } from "../HomePage/index.js";
export const WEBMOBILEBOOKINGPAGE=()=>{
    window.WEBMOBILEPAGE=WEBMOBILEPAGE;
    DISPLAY("",`
        <header>
            <img class="Logo">
            <h1 class="Name">Elite Robust Ontology</h1>
            <button class="BookButton">Email</button>
        </header> 
    `);
    APPICONER(".Logo",BLACKBACKICON,BLACKBACKICON,()=>{});
    CLICKED(".Logo",()=>{ROUTE("",WEBMOBILEPAGE,"WEBMOBILEPAGE");});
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