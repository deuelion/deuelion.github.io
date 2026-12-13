localStorage.setItem("PROJECT",document.querySelector("title").textContent);
const ENV=localStorage.getItem("ENV");
if (ENV === "WEB" ) {
    import("./CONNECTION/WebConnection.js");
} else {
    import("./CONNECTION/PlatFormConnection.js");
};