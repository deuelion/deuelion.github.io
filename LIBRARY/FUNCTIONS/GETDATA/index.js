export const GETDATA=(LINK,NAME,CALLBACK)=>{
    const DATA={
        "spreadsheetUrl":LINK,
        "sheetName":NAME
    }
    FETCH(GETDATALINK,DATA,(RESBACK)=>{
        REDUX(RESBACK,(MISDATA)=>{
            CALLBACK(MISDATA);
        });
    });
};