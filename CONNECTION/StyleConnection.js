export const STYLESLOADER = async () => {
    try {
        const response = await fetch(
            "https://deuelion.github.io/CONNECTION/PlatformStyles.json"
        );
        if (!response.ok) {
            throw new Error(`JSON Error: ${response.status}`);
        }
        const DATA = await response.json();
        console.log("Platform Data:", DATA);
        if (!Array.isArray(DATA.Path)) {
            throw new Error(
                "DATA.Path is not an array. Check PlatformStyles.json"
            );
        }
        const FILES = await Promise.all(
            DATA.Path.map(async (PATH) => {
                const URL = new URL(
                    PATH,
                    "https://deuelion.github.io/CONNECTION/"
                );
                const RES = await fetch(URL);
                if (!RES.ok) {
                    throw new Error(`File failed: ${URL}`);
                }
                return await RES.text();
            })
        );
        const MERGED = FILES.join("\n\n");
        localStorage.setItem("PLATFORMSTYLES", MERGED);
        console.log("Styles successfully stored!");
        return MERGED;
    } catch (ERROR) {
        console.error("Styles Loader Error:", ERROR);
        return null;
    }
};
