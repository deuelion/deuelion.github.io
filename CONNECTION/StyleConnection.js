export const STYLESLOADER = async () => {
    try {
        const response = await fetch(
            "https://deuelion.github.io/CONNECTION/PlatformStyles.json"
        );
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }
        const data = await response.json();
        const FILES = await Promise.all(
            data.Path.map(async (path) => {
                const fileResponse = await fetch(path);

                if (!fileResponse.ok) {
                    throw new Error(`Failed to load: ${path}`);
                }

                return await fileResponse.text();
            })
        );
        const MERGED = FILES.join("\n\n");
        localStorage.setItem("LOADCSS", MERGED);
        console.log("All files loaded and merged successfully!");
        return MERGED;
    } catch (error) {
        console.error("Styles Loader Error:", error);
        return null;
    }
};