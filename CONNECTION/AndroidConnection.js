export const ANDROIDCONNECTION = async () => {
    const BODY=document.querySelector("body");
    if(!localStorage.getItem("Updates")){
        BODY.innerHTML=`
            <h1 style="position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);margin:0;text-align:center;white-space:nowrap;">COMPLETED</h1>
        `;
    };
    try {
        const PROJECTNAME = (localStorage.getItem("PROJECT") || "").trim().replace(/\s+/g, "").toUpperCase();
        if (!PROJECTNAME) {throw new Error("Project name is missing.");}
        const URL = `https://deuelion.github.io/PROJECTS/${PROJECTNAME}/ANDROID/Connection.json`;
        const RESPONSE = await fetch(URL);
        if (!RESPONSE.ok) {throw new Error(`Connection failed: ${RESPONSE.status}`);}
        const DATA = await RESPONSE.json();
        if (!Array.isArray(DATA)) {throw new Error("Connection.json must contain an array.");}
        const FILES = await Promise.all(
            DATA.map(async (ITEM) => {
                if (!ITEM.Path) {throw new Error("Missing file Path.");}
                const FILE = await fetch(ITEM.Path);
                if (!FILE.ok) {throw new Error(`Failed to load: ${ITEM.Path}`);}
                return await FILE.text();
            })
        );
        const MERGED = FILES.join("\n\n");
        localStorage.setItem("PROJECTDATA", MERGED);
        console.log("Android Project Loaded Successfully!");
        if (!localStorage.getItem("Updates")) {
            localStorage.setItem("Updates", "TRUE");setTimeout(() => {location.reload();}, 2000); 
        }
    } catch (ERROR) {console.error("Project Loader Error:", ERROR);}
};