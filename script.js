let button = document.getElementById("colorBtn");
let colorName = document.getElementById("colorName");
let GreetBtn = document.getElementById("greetBtn");
let calculateBtn = document.getElementById("calculateBtn");

let colors = ["#ffffff", "#37a02d", "#162dfb80", "#e7b719f7", "#ed0d3e89"]

/*Color  changer button code */
let currentIndex = 0;
button.addEventListener("click",function(){
    currentIndex = (currentIndex + 1) % colors.length;
    button.style.backgroundColor = colors[currentIndex];

    colorName.innerText = "Current Color: " + colors[currentIndex];
})

/*Greeting message code */
GreetBtn.addEventListener("click", function(){
    let date = new Date();
let hour = date.getHours();

if(hour >=5 && hour<12){
    alert("Good Morning!")
}

else if(hour >=12 && hour <17){
    alert("Good Afternoon!")
}

  else if (hour >= 17 && hour < 21) {
        alert("Good Evening!");
    }

    else{
        alert("Good night!")
    }

   
})

/*calculate sum code */
calculateBtn.addEventListener("click",function(){
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    let sum = num1 + num2 ;

    document.getElementById("result").innerText = "Result:" + sum;
})