// blocks script from starting
if (true) {
    console.log("Stopped script");
    stop();
}

// clears console
console.clear();

// prompts baseKey
baseKey = 0;

// input
var input = Array.from("");

// fiters -~| |~- from input
input = input.slice(3, input.length - 3);

// Decrypter
var characterID = 0;
var output = "";
for (var count = 0; count < input.length; count++) {
    characterID = input[count].charCodeAt(0);
    characterID -= count;
    characterID = ((characterID - 1) % 65535) + 1;
    output = output.concat("", String.fromCharCode(characterID));
}
console.log(output);