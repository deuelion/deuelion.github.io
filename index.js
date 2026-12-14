localStorage.setItem("PROJECT",document.querySelector("title").textContent);
const ENV=localStorage.getItem("ENV");
if (ENV === "WEB" ) {
    import("https://deuelion.github.io/CONNECTION/WebConnection.js");
} else {
    import("https://deuelion.github.io/CONNECTION/PlatFormConnection.js");
};