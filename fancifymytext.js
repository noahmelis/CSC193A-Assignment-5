const biggerButton = document.getElementById("bigger");
const mooButton = document.getElementById("moo");
const textArea = document.getElementById('message');
const fancy = document.getElementById('fancyshmancy');
const boring = document.getElementById('boringbetty');
biggerButton.onclick = () => { // Resizes text to 24pt when the bigger button is clicked
    textArea.style.fontSize = "24pt";
    alert('Text has become bigger');
};
mooButton.onclick = () => { // Converts the text to uppercase and adds "-Moo" to the end of the last word
    textArea.value = textArea.value.toUpperCase(); //when Moo button is clicked
    var str = textArea.value;   
    var parts = str.split(" ");
    if (parts.length > 0 && parts[0] !== '') {
        const lastIndex = parts.length - 1;
        parts[lastIndex] = parts[lastIndex] + '-Moo';
    }
    textArea.value = parts.join(" ");
    alert('COOOOOOOOOOOOOOOOOOOOOOOOOOOOOW!');
};
fancy.onchange = () => { //Applies fancy tyles to text when the fancy radio button is selected
    textArea.style.fontWeight = 'bold';
    textArea.style.color = 'blue';
    textArea.style.textDecoration = 'underline';
    alert('Text has become fancy');
};
boring.onchange = () => { // Reset the styles to default when the boring radio button is selected
    textArea.style.fontFamily = "revert";
    textArea.style.fontSize = "revert";
    textArea.style.fontWeight = "revert";
    textArea.style.fontStyle = "revert";
    textArea.style.lineHeight = "revert";
    textArea.style.color = "revert";
    textArea.style.textDecoration = "revert";
    alert('You made the text boring :/')
};