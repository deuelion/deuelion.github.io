export const INDEXGET=(DBNAME,STORENAME, CALLBACK)=>{
    const initialRequest = indexedDB.open(DBNAME);
    initialRequest.onsuccess = function (event) {
        const db = event.target.result;
        CHECKER(!db.objectStoreNames.contains(STORENAME),()=>{
            console.error(`Object store "${STORENAME}" not found.`);
            db.close();
        });
        const transaction = db.transaction(STORENAME, "readonly");
        const store = transaction.objectStore(STORENAME);
        const getAllRequest = store.getAll();
        getAllRequest.onsuccess = function (event) {
            const data = event.target.result;
            data.forEach((element) => {
                element.data.reverse().forEach((elements) => {
                    CALLBACK(elements);
                });
            });
        };
        getAllRequest.onerror = function (event) {
            console.error("Error retrieving data", event.target.error);
        };
        transaction.oncomplete = function () {
        };
        transaction.onerror = function (event) {
            console.error("Transaction error", event.target.error);
        };
        db.close();
    };
    initialRequest.onupgradeneeded = function (event) {
        console.error("Upgrade needed but not handled in this function. Please ensure the object store exists before calling GETINDEXED.");
    };
    initialRequest.onerror = function (event) {
        console.error("Error opening database", event.target.error);
    };
};