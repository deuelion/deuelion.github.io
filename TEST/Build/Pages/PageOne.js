export const PAGEONE=()=>{
    HomePage();
};

const HomePage=()=>{
    DISPLAY("",`
        <header>
            <h1 class="LeftText">Good Afternoon</h1>
            <img class="HomeProfi8le">
        </header>
        <div class="DivData">
            <br><br>
            <h1>What Are You Eating Today?</h1>
        </div>
        
    `);
    APPICON(".HomeProfi8le",BLACKUSERICON,BLACKUSERICON,()=>{
    });
    const DATA=`
        .LeftText{
            margin-left:1%;
        }
        .HomeProfi8le{
            margin-right:1%;
        }
        .DivData{
            top:50px;
        }
    
    `;
    STYLERS(DATA);
};