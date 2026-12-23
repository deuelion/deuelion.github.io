export const PAGEONE=()=>{

    const LINK="https://docs.google.com/spreadsheets/d/16LFihiUWEqvV5Np064F1MVQiNf9f4d12FPbiRUT73-4/edit?usp=sharing";
    const NAME="TEt";
    const HEADERS=["Name","Age"];
    const INFO=["Erou","40"]
    
    POSTDATA(LINK,NAME,HEADERS,INFO,(DATA)=>{
       console.log(DATA)
    });

}
