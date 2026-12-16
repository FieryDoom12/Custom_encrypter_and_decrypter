// clears console
console.clear();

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

// loading a base key from the baseCopy array
var index = 0;
var baseKey = [];
var procent = 0;
var lastprocent = 0;
for (var count = 0; count < 65535; count++) {
    index = getRandomInt(base.length);
    baseKey.push(base[index]);
    base = removeIndex(index, base);
    procent = Math.floor((count / 65534) * 100).toString();
    if (procent !== lastprocent) {
        console.clear();
        console.log("New key:", procent + "%");
        lastprocent = procent;
    }
}
console.log("Ready");

// input
var input = Array.from(["I need you email"]);

// encrypter
var characterID = 0;
var output = "";
var arrayOutput = [];
for (var value of input) {
    output = "";
    for (var count = 0; count < value.length; count++) {
        characterID = value[count].charCodeAt(0);
        characterID += count;
        characterID = ((characterID - 1) % 65535) + 1;
        output = output.concat("", baseKey[characterID]);
    }
    output = output.concat("", "|~-");
    output = "-~|".concat("", output);
    arrayOutput.push(output);
    console.log(output);
}
console.log(arrayOutput);