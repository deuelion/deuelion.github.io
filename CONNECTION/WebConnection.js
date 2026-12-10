import { DISPLAY,STYLERS } from "../LIBRARY/FUNCTIONS/Connection.js";
const PROJECTNAME= localStorage.getItem("PROJECT").trim().replace(/\s+/g,"").toUpperCase();
const {PROJECT}=await import(`../PROJECTS/${PROJECTNAME}/WEB/Connection.js`);
const STYLED=document.createElement("link");STYLED.rel="stylesheet";STYLED.href=`../LIBRARY/STYLES/Connection.css`;document.head.append(STYLED);
const STYLES=document.createElement("link");STYLES.rel="stylesheet";STYLES.href=`../PROJECTS/${PROJECTNAME}/WEB/Connection.css`;document.head.append(STYLES);
window.DISPLAY=DISPLAY;
window.STYLERS=STYLERS;
window.PROJECT=PROJECT();