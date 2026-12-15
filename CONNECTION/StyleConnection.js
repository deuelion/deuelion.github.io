
export const STYLESLOADER = async () => {
    try {

        // Fetch the JSON
        const RESPONSE = await fetch(
            "https://deuelion.github.io/CONNECTION/PlatformStyles.json"
        );

        if (!RESPONSE.ok) {
            throw new Error("Failed to fetch PlatformStyles.json");
        }

        const DATA = await RESPONSE.json();

        // Fetch all files in Path
        const FILES = await Promise.all(
            DATA.map(async (ITEM) => {

                const RESPONSE = await fetch(ITEM.Path);

                if (!RESPONSE.ok) {
                    throw new Error(`Failed to load: ${ITEM.Path}`);
                }

                return await RESPONSE.text();

            })
        );

        // Combine all CSS files
        const MERGED = FILES.join("\n\n");

        // Save to localStorage
        localStorage.setItem("PLATFORMSTYLES", MERGED);
        console.log("PLATFORM STYLES LOADED SUCCESSFULLY");

        return MERGED;

    } catch (ERROR) {

        console.error("Styles Loader Error:", ERROR);

        return null;
    }
};