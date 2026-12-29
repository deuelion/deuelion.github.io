export const ADD=(HOLDER,DATA)=>{
    const BODY=document.querySelector("body");
    CONDITION(HOLDER,()=>{
        HOLDER.append(DATA);
    },()=>{
        BODY.append(DATA);
    });
};