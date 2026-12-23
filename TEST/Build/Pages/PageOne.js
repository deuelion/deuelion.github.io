export const PAGEONE=()=>{

    const LINK="https://docs.google.com/spreadsheets/d/16LFihiUWEqvV5Np064F1MVQiNf9f4d12FPbiRUT73-4/edit?usp=sharing";
    const NAME="TEt";
    const ID="45c3330c-df18-4870-955b-34588c11a732";
    const HEADERS=["Name","Age"];
    const INFO=["Eron","281"]
    
    UPDATEDATA(LINK,NAME,ID,HEADERS,INFO,(DATA)=>{
       console.log(DATA)
    });

}
