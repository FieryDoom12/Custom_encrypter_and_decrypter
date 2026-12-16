// clears console
console.clear();

// input
var Input = []; // input to dencrypt
var Key_Path = "key.txt"; // for loading

// file setup
const fs = require("fs");
const { stringify } = require("querystring");

function loadFrom(I_path) {
    const data = JSON.parse(fs.readFileSync(I_path, 'utf8'))
    return data;
}

// loads key from key path
var baseKey = loadFrom(Key_Path);

// splits the input into 1 character chunks in a array
// example abc turns into ['a', 'b', 'c']
Input = Array.from(Input);

// encrypter
var characterID = 0;
var output = [];
var arrayOutput = [];
for (var value of Input) {
    output = "";
    for (var count = 0; count < value.length; count++) {
        characterID = baseKey.indexOf(value[count]);
        // any reversible math
        characterID -= count;

        // this below mods the characters with basekey/key length so it doesn't pick over the limit
        characterID = (((characterID % baseKey.length) + baseKey.length)) % baseKey.length;
        output = output.concat(String.fromCharCode(characterID));
    }
    // adds the output to arrayOutput
    arrayOutput.push(output);
    console.log(output);
}
// prints arrayOutput
console.log(JSON.stringify(arrayOutput));