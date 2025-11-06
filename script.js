var a = 1;
var b = 2;

console.log(a+b);

var mycolorarray = ["red", "green", "blue"]

console.log(mycolorarray[0])

function askyourname(){
    var nameTyped = prompt("what is your name")
    console.log(nameTyped+' is cooked')
}

// 1. im going to make javascript detect the button on my screen
// 2. im going to make my javascript to put some listener to capture click event
// 3. once the button is clicked (detected by the frist line), i will run the function i defined


var buttonOnMyScreen= document.querySelector('button')
buttonOnMyScreen.addEventListener('click',askyourname)
