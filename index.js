var counter = 48641

// From https://stackoverflow.com/questions/3943772/how-do-i-shuffle-the-characters-in-a-string-in-javascript
function ScrambleString(text) {
    var a = text.split(""),
        n = a.length;

    for(var i = n - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = a[i];
        a[i] = a[j];
        a[j] = tmp;
    }
    return a.join("");
}

function ScramblePage() {
    var texts = document.getElementsByClassName("scramble");
    for (let i = 0; i < texts.length; i++) {
        const element = texts[i];
        element.innerHTML = ScrambleString(element.innerHTML);
    };
}

function IncreaseOperations() {
    var operations = document.getElementById("operations")
    counter += Math.floor(Math.random() * 13);
    nfObject = new Intl.NumberFormat('en-US');
    operations.innerHTML = nfObject.format(counter);
}

setInterval(ScramblePage, 500);
setInterval(IncreaseOperations, 1500);