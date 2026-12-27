import { WEBMOBILEBOOKINGPAGE } from "../BookingPage/index.js";
export const WEBMOBILEPAGE=()=>{
    window.WEBMOBILEBOOKINGPAGE=WEBMOBILEBOOKINGPAGE;
    DISPLAY("",`
        <header>
                <img class="Logo" src="${ELITELOGO}" >
                <h1 class="Name">Elite Robust Ontology</h1>
                <button class="BookButton">BookNow</button>
                <img class="MenuIcon">
        </header> 
        <div class="DataHolder">
                <img class="CompanyLogo" src="${ELITELOGO}"/>
                <div class="MottoDiv">
                    <h1>Imagine</h1>
                    <h1>Innovate</h1>
                    <h1>Inspire</h1>
                </div>
            </div>
    `);
        APPICON(".MenuIcon",BLACKMENUICON,BLACKMENUICON,()=>{});
        CLICKED(".BookButton",()=>{ROUTE(" ",WEBMOBILEBOOKINGPAGE,WEBMOBILEPAGE)});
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
            .DataHolder{
                position: absolute;
                width: 100%;
                height: auto;
                top: 50px;
                background: transparent;
                bottom: 0;
                overflow-y: auto;
                overflow-x: hidden;
            }
            .MottoDiv{
                position: relative;
                display: inline-flex;
                background: transparent;
                height: 50px;
            }
            .CompanyLogo{
                width: 50%;
                height: 30%;
            }
        `;
    STYLERS(DATA);
};