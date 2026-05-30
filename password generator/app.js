console.log("js is running -->");

let showPassword = document.getElementById("showPassword")
let generatePasswordBtn = document.getElementById("generatePasswordBtn")

let randomPasswordCharacters = "!1e2@4AD5#8DdY9$74POex%^95&*ab(cde"

const generatePassword = () => {
    let randomPassword = "";

for(let i = 0; i < 10; i++){
    let randomNum = Math.floor(Math.random() * randomPasswordCharacters.length)
   
    randomPassword +=  randomPasswordCharacters[randomNum]
}

showPassword.innerText = randomPassword;
}


generatePasswordBtn.addEventListener("click", generatePassword)