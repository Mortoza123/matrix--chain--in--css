const para = document.querySelector("p")
const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
const text = para.innerText
let itteration=0;

function randomtext(){

        const str = text.split('').map((char, index) => {
                        if(index<itteration){
                      return char;
            }

            return characters.split("")[ Math.floor(Math.random() * 53) ]
        }).join("")

        para.innerText = str
        itteration +=0.25


}
setInterval(randomtext,30);