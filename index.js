const randomBox = document.getElementById("random");
const compareInput = document.getElementById("compare-input");
const compareBtn = document.querySelector(".compare-btn")
let length = 8;
let generate = "";

const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerCase = "abcdefghijklmnopqrstuvwxyz";
const number = "0123456789"

const allChars = upperCase + lowerCase + number;

function createNew(){
    let random = "";
    random += upperCase[Math.floor(Math.random() * upperCase.length)]
    random += lowerCase[Math.floor(Math.random() * lowerCase.length)]
    random += number[Math.floor(Math.random() * number.length)]

    while(length > random.length) {
        random += allChars[Math.floor(Math.random() * allChars.length)]
    }


    generate = random;
    randomBox.value = random;
}


function countIncorrect(input, generared){
    let different = 0;
    let maxLength = Math.max(input.length, generared.length)

    for(let i = 0; i < maxLength; i++) {
        if(input[i] !== generared[i]) {
            different++
        }
    }

    return different;
}

compareBtn.addEventListener("click", ()=> {
    let resultBox = document.querySelector(".result")
    if(compareInput.value === generate) {
        resultBox.innerText = "correct";
    }else{
        let incorrect = countIncorrect(compareInput.value, generate)
        resultBox.innerText = `incorrect ${incorrect}`
    }


        compareInput.value = ""
        randomBox.value = ""
})


