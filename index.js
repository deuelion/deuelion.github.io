const ENV=localStorage.getItem("ENV");const BODY=document.querySelector("body");
if(!localStorage.getItem("Updates")){
    BODY.innerHTML=`
        <h1 classs="loading">Downloading Files</h1>
    `;
};
localStorage.setItem("PROJECT",document.querySelector("title").textContent);
if (ENV === "WEB" ) {
    import("https://deuelion.github.io/CONNECTION/WebConnection.js");
} else {
    import("https://deuelion.github.io/CONNECTION/PlatFormConnection.js");
};