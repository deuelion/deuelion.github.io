import { PAGETWO } from "./PageTwo.js";
window.PAGETWO=PAGETWO;
export const PAGEONE=()=>{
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
    CLICKED(".BookButton",()=>{ROUTE(" ",PAGETWO,"PAGEONE");});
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