const ENV=localStorage.getItem("ENV");
if(!localStorage.getItem("Updates")){
    LOADER.innerHTML="Downloading Content";
};
localStorage.setItem("PROJECT",document.querySelector("title").textContent);
if (ENV === "WEB" ) {
    import("https://deuelion.github.io/CONNECTION/WebConnection.js");
} else {
    import("https://deuelion.github.io/CONNECTION/PlatFormConnection.js");
};