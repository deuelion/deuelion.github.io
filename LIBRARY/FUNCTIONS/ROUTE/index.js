export const ROUTE = (NEWPAGE, FUNCTION, FUNCTIONBACK) => {
    if (!window.ROUTECALLBACK) {
        window.ROUTECALLBACK = null;
        window.addEventListener("popstate", () => {
            if (typeof window.ROUTECALLBACK === "function") {
                window.ROUTECALLBACK();
            }
        });
    }
    window.ROUTECALLBACK = FUNCTIONBACK;
    if (NEWPAGE) {
        history.pushState({}, "", "");
    } else {
        history.replaceState({}, "", "");
    }
    if (typeof FUNCTION === "function") {
        FUNCTION();
    }
};