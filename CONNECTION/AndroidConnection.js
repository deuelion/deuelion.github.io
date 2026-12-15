export const ANDROIDCONNECTION = async () => {

    try {

        // Get project name
        const PROJECTNAMES = (localStorage.getItem("PROJECT") || "")
            .trim()
            .replace(/\s+/g, "")
            .toUpperCase();

        if (!PROJECTNAMES) {
            throw new Error("No project name found in localStorage");
        }

        // Import project connection configuration
        const CONFIG = await import(
            `https://deuelion.github.io/PROJECTS/${PROJECTNAMES}/ANDROID/Connection.json`,
            { with: { type: "json" } }
        );

        const PROJECTS = CONFIG.PROJECTS;

        // Fetch JavaScript paths
        const RESPONSE = await fetch(PROJECTS);

        if (!RESPONSE.ok) {
            throw new Error("Failed to fetch project connection JSON");
        }

        const DATA = await RESPONSE.json();

        if (!Array.isArray(DATA)) {
            throw new Error("Project paths must be an array");
        }

        // Fetch all JavaScript files
        const FILES = await Promise.all(

            DATA.map(async (ITEM) => {

                const RES = await fetch(ITEM.Path);

                if (!RES.ok) {
                    throw new Error(`Failed to load: ${ITEM.Path}`);
                }

                return await RES.text();

            })

        );

        // Merge JavaScript files
        const MERGED = FILES.join("\n;\n");

        // Save merged JavaScript
        localStorage.setItem("PROJECTDATA", MERGED);

        // Update synchronization date
        const UPDATES = localStorage.getItem("Updates");

        localStorage.setItem(
            "Updates",
            new Date().toISOString()
        );

        // Reload only on first installation
        if (!UPDATES) {
            location.reload();
            return MERGED;
        }

        // Execute merged JavaScript
        const OLD = document.getElementById("PROJECTSCRIPT");

        if (OLD) OLD.remove();

        const SCRIPT = document.createElement("script");

        SCRIPT.id = "PROJECTSCRIPT";
        SCRIPT.textContent = MERGED;

        document.body.appendChild(SCRIPT);

        console.log("ANDROID CONNECTION SUCCESSFUL");

        return MERGED;

    } catch (ERROR) {

        console.error("ANDROID CONNECTION ERROR:", ERROR);

        return null;

    }

};