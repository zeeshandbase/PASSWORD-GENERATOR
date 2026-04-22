const upperSet= "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
const lowerSet= "abcdefghijklmnopqrstuvwxyz"
const symbleSet="!@#$%^&*()_+"
const numberSet="123456789"


const passbox = document.getElementById("pass-box")
const totalChar = document.getElementById("total-char")
const upperInput = document.getElementById("upper-case")
const lowerInput = document.getElementById("lower-case")
const numberInput= document.getElementById("numbers")
const symbleInput= document.getElementById("symbles")

const getRandomData =(dataSet)=>{
    return dataSet[Math.floor(Math.random()*dataSet.length)]
}

const generatePassword =(password ="")=>{
    if(upperInput.checked){
        password += getRandomData(upperSet)
    }
    console.log(password)

    if(lowerInput.checked){
        password +=getRandomData(lowerSet)

    }
    console.log(password)

     if(numberInput.checked){
        password +=getRandomData(numberSet)

    }
    console.log(password)

     if(symbleInput.checked){
        password +=getRandomData(symbleSet)

    }
    console.log(password)

    
}

document.getElementById("btn").addEventListener(
    "click",function(){
generatePassword();
    }
)
