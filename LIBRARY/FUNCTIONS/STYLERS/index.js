export const STYLERS = (DATA) => {
    const STYLED = document.createElement("style");
    STYLED.textContent = DATA;
    document.head.appendChild(STYLED);
    return STYLED;
};