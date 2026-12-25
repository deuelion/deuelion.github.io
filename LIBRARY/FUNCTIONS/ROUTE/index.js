export const ROUTE = (NEWPAGE, FUNCTION, FUNCTIONBACK) => {
    sessionStorage.setItem("PreviousPage", FUNCTIONBACK.toString());
    if (NEWPAGE) {
        history.pushState({ data: FUNCTION() }, "", "");
    } else {
        history.replaceState({ data: FUNCTION() }, "", "");
    }
    window.addEventListener("popstate", () => {
        const previousPageFunction = sessionStorage.getItem("PreviousPage");
        if (previousPageFunction) {
            const func = new Function("return (" + previousPageFunction + ")")();
            func();
        }
    });
};