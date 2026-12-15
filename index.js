const ENV=localStorage.getItem("ENV");const LOADING=document.querySelector(".loadiong");
if(!localStorage.getItem("Updates")){LOADING.innerHTML="Downloading Content";};
localStorage.setItem("PROJECT",document.querySelector("title").textContent);
if (ENV === "WEB" ) {
    import("https://deuelion.github.io/CONNECTION/WebConnection.js");
} else {
    import("https://deuelion.github.io/CONNECTION/PlatFormConnection.js");
};