export const PAGEONE=()=>{

    DISPLAY("",`

        <h1 class="Test">ELITE</h1>
        
    `);

    CLICKED(".Test",()=>{

        ROUTE(" ",PAGETHREE,PAGEONE);

    });
    
};


const PAGETHREE=()=>{
    
    DISPLAY("",`

        <h1 class="Test">PAGE</h1>
        
    `);

}