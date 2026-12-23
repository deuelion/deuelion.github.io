export const EMAILDATA=(EMAIL,SUBJECT,BODY,CALLBACK)=>{
    const DATA={
        "recipientEmail":EMAIL,
        "subject":SUBJECT,
        "body":BODY,
    }
    FETCH(EMAILDATALINK,DATA,(RESBACK)=>{
        CHECKER(RESBACK.status === "success",()=>{
            CALLBACK(RESBACK.message);
        });
    });
};