localStorage.setItem("PROJECT",document.querySelector("title").textContent);
const ENV=localStorage.getItem("ENV");
switch (ENV) {
    case "WEB":import("./CONNECTION/WebConnection.js");
        break;
    case "ANDROID":import("./CONNECTION/AndroidConnection.js");
        break;
    case "DESKTOP":import("./CONNECTION/DesktopConnection.js");
        break;
    default:
        break;
};