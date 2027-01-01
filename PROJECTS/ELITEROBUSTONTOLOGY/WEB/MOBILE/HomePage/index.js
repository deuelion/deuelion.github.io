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
            <div class="DataDiv">
                <p class="BriefAbout">Elite Robust Ontology is a software development company located in Mbale Uganda that has advanced in the building of Mobile Apps,Desktop Apps and Websites Using Cloud Native Technology to build real life problem solvers for your company.</p>
            </div>
            <h1>Our Services</h1>
            <div class="HomeServicesSection">
                <div class="ServiceDivs"></div>
                <div class="ServiceDivs"></div>
                <div class="ServiceDivs"></div>
                <div class="ServiceDivs"></div>
            </div>
        </div>
    `);
    APPICONER(".MenuIcon",BLACKMENUICON,BLACKMENUICON,()=>{});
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
        .BriefAbout{
            text-align: left;
            margin: 1.5%;
            font-size: 16px;
        }
        .DataDiv{
            height: auto;
        }
        .HomeServicesSection{
            width: 95%;
            height: 300px;
            background-color: transparent;
            margin-bottom: 2%;
        }
        .ServiceDivs{
            width: 45%;
            height: 135px;
            background-color: blue;
            display: inline-table;
            margin: 2%;
            border-radius: 5px;
        }
    `;
    STYLERS(DATA);
};