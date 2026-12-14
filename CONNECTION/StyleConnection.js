export const STYLESLOADER=()=>{
    fetch("https://deuelion.github.io/CONNECTION/PlatformStyles.json")
    .then(res => res.json())
    .then (data =>{
        console.log(data);
    })
    .catch(error =>{console.log(error)});
};