
const ANDROIDCONNECTION = async () => {
    try {
        // GET PROJECT NAME
        const PROJECTNAME = (localStorage.getItem("PROJECT") || "")
            .trim()
            .replace(/\s+/g, "")
            .toUpperCase();

        if (!PROJECTNAME) {
            throw new Error("Project name is missing.");
        }

        // FETCH CONNECTION.JSON
        const URL = `https://deuelion.github.io/PROJECTS/${PROJECTNAME}/ANDROID/Connection.json`;

        const RESPONSE = await fetch(URL);

        if (!RESPONSE.ok) {
            throw new Error(`Connection failed: ${RESPONSE.status}`);
        }

        // GET ARRAY OF FILE PATHS
        const DATA = await RESPONSE.json();

        if (!Array.isArray(DATA)) {
            throw new Error("Connection.json must contain an array.");
        }

        // FETCH ALL JAVASCRIPT FILES
        const FILES = await Promise.all(
            DATA.map(async (ITEM) => {
                if (!ITEM.Path) {
                    throw new Error("Missing file Path.");
                }

                const FILE = await fetch(ITEM.Path);

                if (!FILE.ok) {
                    throw new Error(`Failed to load: ${ITEM.Path}`);
                }

                return await FILE.text();
            })
        );

        // MERGE ALL FILES
        const MERGED = FILES.join("\n\n");

        // SAVE TO LOCAL STORAGE
        localStorage.setItem("PROJECTDATA", MERGED);

        console.log("Android Project Loaded Successfully!");

        // RELOAD ONCE
        if (!localStorage.getItem("Updates")) {
            localStorage.setItem("Updates", "TRUE");
            location.reload();
        }

    } catch (ERROR) {
        console.error("Project Loader Error:", ERROR);
    }
};

ANDROIDCONNECTION();
