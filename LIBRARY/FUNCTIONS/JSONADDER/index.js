export const JSONADDER = (DATA, CONTENTS, CALLBACK) => {
    let MYDATA;
    try {
        MYDATA = JSON.parse(DATA) || [];
    } catch (e) {
        MYDATA = [];
    }
    const existingIds = MYDATA.map(item => item.id);
    let nextId = existingIds.length > 0 ? Math.max(...existingIds) + 1 : 1;
    CONTENTS.forEach((CONTENTS) => {
        const contentId = CONTENTS.id;
        const isDuplicate = contentId !== undefined && existingIds.includes(contentId);
        if (!isDuplicate) {
            if (contentId === undefined) {
                content.id = nextId++;
            } else {  
                existingIds.push(contentId);
            }
            MYDATA.push(content);
        }
    });
    const updatedJSON = JSON.stringify(MYDATA);
    CALLBACK(updatedJSON);
};