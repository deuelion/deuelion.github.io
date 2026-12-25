export const CONNECTOR=()=>{
    const ENV=localStorage.getItem("ENV");const BODY=document.querySelector("body");
    if(!localStorage.getItem("Updates")){
        BODY.innerHTML=`
            <h1 style="position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);margin:0;text-align:center;white-space:nowrap;">DOWNLOADING</h1>
        `;
    };
    localStorage.setItem("PROJECT",document.querySelector("title").textContent);
    if (ENV === "WEB" ) {
        import("https://deuelion.github.io/CONNECTION/WebConnection.js");
    } else {
        import("https://deuelion.github.io/CONNECTION/PlatFormConnection.js");
    };
};