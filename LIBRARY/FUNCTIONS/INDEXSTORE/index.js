export const INDEXSTORE=(DBNAME, STORENAME, DATA, CALLBACK)=>{
    let invoked = false;
    const cb = (success) => {
        CHECKER(!invoked && typeof CALLBACK === "function",()=>{
            invoked = true;
            CALLBACK(success);
        });
    };
    const request = indexedDB.open(DBNAME, 1);
    request.onupgradeneeded = (e) => {
        const db = e.target.result;
        CHECKER(!db.objectStoreNames.contains(STORENAME),()=>{
            db.createObjectStore(STORENAME, { keyPath: "Name" });
        });
    };
    request.onsuccess = (e) => {
        const db = e.target.result;
        CONDITION(!db.objectStoreNames.contains(STORENAME),()=>{
            db.close();
            const newVersion = db.version + 1;
            const upgradeRequest = indexedDB.open(DBNAME, newVersion);
            upgradeRequest.onupgradeneeded = (e) => {               
                const upgradeDb = e.target.result;
                upgradeDb.createObjectStore(STORENAME, { keyPath: "Name" });
            };
            upgradeRequest.onsuccess = (e) => {
                const upgradeDb = e.target.result;
                const tx = upgradeDb.transaction(STORENAME, "readwrite");
                const store = tx.objectStore(STORENAME);
                const addReq = store.add(DATA);
                addReq.onsuccess = () => {
                    tx.oncomplete = () => cb(true);
                };
                addReq.onerror = (e) => cb(false);
                tx.onerror = (e) => cb(false);
            };
            upgradeRequest.onerror = (e) => cb(false);
        },()=>{
            const tx = db.transaction(STORENAME, "readwrite");
            const store = tx.objectStore(STORENAME);
            const addReq = store.add(DATA);
            addReq.onsuccess = () => {
                tx.oncomplete = () => cb(true);
            };
            addReq.onerror = (e) => cb(false);
            tx.onerror = (e) => cb(false);
        });
    };
    request.onerror = (e) => cb(false);
};