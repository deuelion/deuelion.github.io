export const PAGEONE=()=>{
    HomePage();
};

const HomePage=()=>{
    DISPLAY("",`
        <header>
            <img class="HomeProfi8le">
            <h1 class="LeftText">Salimu Saley Muslim Charity</h1>
            <img class="MenuProfi8le">
        </header>
        <div class="DivData">
            <br><br>
            <h1>What Are You Eating Today?</h1>
        </div>
        
    `);
    APPICON(".HomeProfi8le",SALIMULOGO,SALIMULOGO,()=>{});
    APPICON(".MenuProfi8le",BLACKMENUICON,BLACKMENUICON,()=>{});
    const DATA=`
        .LeftText{
            margin-left:1%;
            font-size:17px;
        }
        .HomeProfi8le{
            width:15%;
            height:90%;
            margin-right:2%;
        }
        .MenuProfi8le{
            width:15px;
            height:15px;
        }
        .DivData{
            top:50px;
        }
    
    `;
    STYLERS(DATA);
};