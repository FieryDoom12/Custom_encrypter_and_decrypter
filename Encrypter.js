// setup
const { stringify } = require("querystring");

// clears console
console.clear();

// input
var Input = ["test", "test2"]; // input to encrypt
var Key_Path = "key.txt"; // for loading

// file setup
const fs = require("fs");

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
    output = [];
    for (var count = 0; count < value.length; count++) {
        characterID = value[count].charCodeAt(0);
        // any reversible math
        characterID += count;

        // this below mods the characters with basekey/key length so it doesn't pick over the limit
        characterID = (((characterID % baseKey.length) + baseKey.length)) % baseKey.length;
        output.push(baseKey[characterID]);
    }
    // adds the output to arrayOutput
    arrayOutput.push(output);
    console.log(JSON.stringify(output));
}
arrayOutput = JSON.stringify(arrayOutput)
// prints arrayOutput
console.log(arrayOutput);