export const POSTDATA=(LINK,NAME,HEADERS,INFO,CALLBACK)=>{
    const DATA={
        "spreadsheetUrl":LINK,
        "sheetName":NAME,
        "Headers":HEADERS,
        "Data":INFO
    }
    FETCH(POSTDATALINK,DATA,(RESBACK)=>{
        CHECKER(RESBACK.error === false,()=>{
            CALLBACK(RESBACK.uniqueId);
        })
     
    });
};