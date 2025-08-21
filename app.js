const max = prompt("Enter the max number");
const random = Math.floor(Math.random() * max) + 1;

let guess = prompt("guess the number");

while (true) {
    if (guess == "quit") {

        console.log("user quit");
        break;
    }
    if (guess == random) {

        console.log("you are right! congrats!", random);
        break;
    }
else if (guess<random){
    console.log("hint:your gues is too small please try again");
}

     else{
        console.log("hint:your guess too large try again");
     }     
        
            
        
    
//     else {
//         console.log("you are wrong ! try again");
//     }
guess = prompt("guess the number");

}