const naam  = prompt("enter your name:");

let luckyNum =[10,12,1,3,5,9,0];

let userNum=Math.floor(Math.random()*12);

console.log("jugaadi:",naam.toUpperCase());

console.log("lucky num",userNum);

if(userNum===luckyNum[0]){
    console.log("you win 25ruppees");
}else if (userNum===luckyNum[1]) {
    console.log("you will get one kitkat");
}else if (userNum===luckyNum[2]) {
    console.log("you have won 3000$");
}else if (userNum===luckyNum[3]) {
    console.log("you have won watch");
}else if (userNum===luckyNum[4]) {
    console.log("150 rupya dega");
}else if (userNum===luckyNum[5]) {
    console.log("you will get one dairy milk");
}else{
    console.log("👍")
}