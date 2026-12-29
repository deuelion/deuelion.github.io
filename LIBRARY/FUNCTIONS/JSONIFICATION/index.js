export const JSONIFICATION = (DATA,CALLBACK) => {
    let DAA = JSON.stringify(DATA);
    CALLBACK(DAA);
};