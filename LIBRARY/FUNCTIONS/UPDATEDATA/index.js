export const UPDATEDATA=(LINK,NAME,ID,HEADERS,INFO,CALLBACK)=>{
    const DATA={
        "spreadsheetUrl":LINK,
        "sheetName":NAME,
        "ID":ID,
        "Headers":HEADERS,
        "Data":INFO
    }
    FETCH(UPDATEDATALINK,DATA,(RESBACK)=>{
        CHECKER(RESBACK.error === false,()=>{
            CALLBACK(RESBACK.uniqueId);
        });
    });
};