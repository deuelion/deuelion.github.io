const PROJECTNAMES= localStorage.getItem("PROJECT").trim().replace(/\s+/g,"").toUpperCase();
const {PROJECTS}=await import(`https://deuelion.github.io/PROJECTS/${PROJECTNAMES}/ANDROID/Connection.json`);    
try {
    const RESPONSE = await fetch(PROJECTS);
    if (!RESPONSE.ok) {
        throw new Error("Failed to fetch PlatformStyles.json");
    }
    const DATA = await RESPONSE.json();
    const FILES = await Promise.all(
        DATA.map(async (ITEM) => {
            const RESPONSE = await fetch(ITEM.Path);
                if (!RESPONSE.ok) {
                    throw new Error(`Failed to load: ${ITEM.Path}`);
                }
                return await RESPONSE.text();
            })
        );
        const MERGED = FILES.join("\n\n");
        localStorage.setItem("PROJECTDATA", MERGED);
        if (localStorage.getItem("Updates")) {
            localStorage.setItem("Updates",new Date());
        } else {
            localStorage.setItem("Updates",new Date());
            location.reload();
        }
        return MERGED;
    } catch (ERROR) {
        console.error("Styles Loader Error:", ERROR);
        return null;
}