export const STYLERS=(DATA)=>{
    const STYLED=document.createElement("link");
    STYLED.rel="stylesheet";STYLED.href=DATA;
    document.head.append(STYLED);
};