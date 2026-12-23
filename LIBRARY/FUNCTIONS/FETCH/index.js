export const FETCH=()=>{
    fetch(LINK,{
        method:"POST",
        mode:"cors",
    })
    .then(res =>res.json())
    .then(data =>{
        CALLBACK(data);
    })
    .catch(error =>{console.log(error);});
};