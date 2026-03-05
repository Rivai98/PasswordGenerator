const characters = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R",
     "S", "T", "U", "V", "W", "X", "Y", "Z", "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q",
      "r", "s", "t", "u", "v", "w", "x", "y", "z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "~", "`", "!", "@", "#", "$", "%", "^",
       "&", "*", "(", ")", "_", "-", "+", "=", "{", "[", "}", "]", ",", "|", ":", ";", "<", ">", ".", "?","/"];



let passwordLength = 15 ;
let pass1El = document.getElementById("pass1"); 
let pass2El = document.getElementById("pass2");
let btn =document.getElementById("btn")
let copyText1 = document.getElementById("copyText1")
let copyText2 = document.getElementById("copyText2")
let numbersInput = document.getElementById("numbers")
let symbolsInput = document.getElementById("symbols")
let charcterslength = characters.length




btn.addEventListener("click", function (){
    pass1El.textContent= ""
    pass2El.textContent =""
    
    for(let i = 0; i < passwordLength; i++) {
        // Generate password 1
        let char1 = getValidCharacter();
        pass1El.textContent += char1;
        
        // Generate password 2
        let char2 = getValidCharacter();
        pass2El.textContent += char2;
    }
})

function getValidCharacter() {
    let char;
    do {
        let randomNumber = Math.floor(Math.random() * characters.length);
        char = characters[randomNumber];
    } while (!isCharacterValid(char));
    return char;
}

function isCharacterValid(char) {
    // Filter out numbers if unchecked
    if (!numbersInput.checked && /[0-9]/.test(char)) {
        return false;
    }
    // Filter out symbols if unchecked
    if (!symbolsInput.checked && /[~`!@#$%^&*()_\-+={}\[\]|:;<>,.?\/]/.test(char)) {
        return false;
    }
    return true;
} 



copyText1.addEventListener("click" , function(){

    let text = pass1El.textContent || pass1El.innerText 

    navigator.clipboard.writeText(text).then(()=>{
        console.log("Text Successfully copied")
        alert("text copied: " + text ); 
    }).catch(err=>{console.log("Erro Occured in copying text", err)})



})
copyText2.addEventListener("click", function () {

    let text = pass2El.textContent || pass2El.innerText

    navigator.clipboard.writeText(text).then(() => {
        console.log("Text Successfully copied")
        alert("text copied: " + text);
    }).catch(err => { console.log("Erro Occured in copying text", err) })



})