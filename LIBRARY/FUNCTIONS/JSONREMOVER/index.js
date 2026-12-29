export const JSONREMOVER = (DATA,IDS,CALLBACK) => {
    let MYDATA;
    try {
        MYDATA = JSON.parse(DATA) || [];
    } catch (e) {
        MYDATA = [];
    }
    const idSet = new Set(IDS.map(id => String(id)));
    MYDATA.forEach(item => {
        console.log("Item:", item, "| item.id =", item.id);
    });
    const filteredData = MYDATA.filter(item => {
        const itemId = item?.id ?? null;
        return !idSet.has(String(itemId));
    });
    const updatedJSON = JSON.stringify(filteredData);
    CALLBACK(updatedJSON);
};