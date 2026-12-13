import { BLACKHOMEICON } from "../LIBRARY/ASSETS/Connectiion.js";
import { CLICKED, DISPLAY,STYLERS } from "../LIBRARY/FUNCTIONS/Connection.js";
const ENV=localStorage.getItem("ENV");
if (ENV === "ANDROID" ) {
    import("./AndroidConnection.js");
} else {
    import("./DesktopConnection.js");
};
let DATA=`const BLACKHOMEICON="${BLACKHOMEICON}";
const DISPLAY=${DISPLAY};
const STYLERS=${STYLERS};   
const CLICKED=${CLICKED}; 
`;
localStorage.setItem("APPDATA",DATA);

//const DISPLAY=${DIPLAY}
//const BLACKHOMEICON="${BLACKHOMEICON}";
