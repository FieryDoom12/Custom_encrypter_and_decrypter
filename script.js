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
for (var count = 0; count < 65535; count++) {
    index = getRandomInt(base.length);
    baseKey.push(base[index]);
    base = removeIndex(index, base);
    console.clear();
    console.log((count / 65534) * 100);
}
console.log("ready");

// input
var input = Array.from("text");

// test
var characterID = 0;
var output = "";
for (var count = 0; count < input.length; count++) {
    characterID = input[count].charCodeAt(0);
    characterID += count;
    characterID = ((characterID - 1) % 65535) + 1
    output = output.concat("", baseKey[characterID]);
}
output = output.concat("", "|~-");
output = "-~|".concat("", output);
console.log(output);