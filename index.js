const ENV = localStorage.getItem("ENV");localStorage.setItem("PROJECT", document.querySelector("title").textContent);
export const CONNECTOR = ENV === "WEB" ? undefined : () => {return import("https://deuelion.github.io/CONNECTION/PlatFormConnection.js");};
if (ENV === "WEB") {import("https://deuelion.github.io/CONNECTION/WebConnection.js");}