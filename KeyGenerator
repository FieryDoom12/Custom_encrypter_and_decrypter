// inputs
var Key_Path = "key.txt" // for saving

// save function
const fs = require("fs");

function saveIn(data, I_path) {
    fs.writeFileSync(I_path, JSON.stringify(data), 'utf8');
}

// random from https://devdocs.io/javascript/global_objects/math/random
function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

// removes index from array
function removeIndex(RI_Index, RI_Inputarray) {
    return RI_Inputarray.slice(0, RI_Index).concat(RI_Inputarray.slice(RI_Index + 1, RI_Inputarray.length));
}

// loading a base UTF-16 set for key use
var base = [];
for (var count = 0; count < 65535; count++) {
    base.push(String.fromCharCode(count));
}

// loads a base key from the baseCopy array
var index = 0;
var baseKey = [];
// apart of the procent in loop
var procent = 0;
var lastprocent = 0;

// loop for key gen
for (var count = 0; count < 65535; count++) {
    index = getRandomInt(base.length);
    baseKey.push(base[index]);
    base = removeIndex(index, base);
    // procent for viewing can be deleted
    procent = Math.floor((count / 65534) * 100).toString();
    if (procent !== lastprocent) {
        console.clear();
        console.log("New key:", procent + "%");
        lastprocent = procent;
    }
}

// saves to Key_Path
saveIn(baseKey, Key_Path)