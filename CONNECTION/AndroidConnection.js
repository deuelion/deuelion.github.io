

const PROJECTNAMES= localStorage.getItem("PROJECT").trim().replace(/\s+/g,"").toUpperCase();
const {PROJECTS}=await import(`https://deuelion.github.io/PROJECTS/${PROJECTNAMES}/ANDROID/Connection.json`);
try {
    const response = await fetch(PROJECTS);
    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }
    const data = await response.json();
    const FILES = await Promise.all(
        data.Path.map(async (Path) => {
            const fileResponse = await fetch(Path);
            if (!fileResponse.ok) {
                throw new Error(`Failed to load: ${Path}`);
            }
            return await fileResponse.text();
        })
    );
    const MERGED = FILES.join("\n\n");
        localStorage.setItem("LOADPROJECT", MERGED);
        if(localStorage.getItem("Updates")){
            localStorage.setItem("Updates",new Date());
        }else{
            localStorage.setItem("Updates",new Date());
            location.reload();
        }
        return MERGED;
    } catch (error) {
        console.error("Styles Loader Error:", error);
        return null;
}