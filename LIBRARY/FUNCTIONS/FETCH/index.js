export const FETCH = async (LINK,DATA,CALLBACK) => {
    try {
        const RESPONSE = await fetch(LINK, {
            method: "POST",
            mode: "cors",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(DATA)
        });
        if (!RESPONSE.ok) {
            throw new Error(`HTTP Error: ${RESPONSE.status}`);
        }
        const RESULT = await RESPONSE.json();
        CALLBACK(RESULT);
    } catch (ERROR) {
        console.error("FETCH ERROR:", ERROR);
    };
};