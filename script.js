const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z",
"a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z",
"0","1","2","3","4","5","6","7","8","9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=",
"{","[","}","]",",","|",":",";","<",">",".","?","/"];

let gePassEl = document.getElementById("btn");
let generatorEl1 = document.getElementById("generator1");
let generatorEl2 = document.getElementById("generator2");

gePassEl.addEventListener("click", function () {
    function createPassword() {
        let password = "";
        for (let i = 0; i < 15; i++) {
            let randomIndex = Math.floor(Math.random() * characters.length);
            password += characters[randomIndex];
        }
        return password;
    }

    generatorEl1.value = createPassword();
    generatorEl2.value = createPassword();
});
