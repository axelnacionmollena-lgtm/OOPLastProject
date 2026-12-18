// Uses a for loop to repeat the entered text the requested number of times.
function showForLoop() {
    let num = parseInt(document.getElementById("num1").value);
    let txt = document.getElementById("txt1").value;
    let output = document.getElementById("output1");

    if (isNaN(num) || num <= 0 || txt === "") {
        output.innerHTML = "Please enter a number greater than 0 and some text.";
        return;
    }

    let result = "";
    for (let i = 1; i <= num; i++) {
        result += i + ". " + txt + "<br>";
    }
    output.innerHTML = result;
}

// Clears the output for the for-loop example.

function clearFields1() {
    document.getElementById("output1").innerHTML = "";
}



// Uses a while loop to repeat the entered text.



function showWhileLoop() {
    let num = parseInt(document.getElementById("num2").value);
    let txt = document.getElementById("txt2").value;
    let output = document.getElementById("output2");

    if (isNaN(num) || num <= 0 || txt === "") {
        output.innerHTML = "Please enter a number greater than 0 and some text.";
        return;
    }

    let result = "";
    let i = 1;               
    while (i <= num) {      
        result += i + ". " + txt + "<br>";
        i++;                
    }
    output.innerHTML = result;
}

// Clears the output for the while-loop example.

function clearFields2() {
    document.getElementById("output2").innerHTML = "";
}


// Uses a do-while loop, which runs its instructions at least once.


function showDoWhileLoop() {
    let num = parseInt(document.getElementById("num3").value);
    let txt = document.getElementById("txt3").value;
    let output = document.getElementById("output3");

    if (isNaN(num) || txt === "") {
        output.innerHTML = "Please enter a number and some text.";
        return;
    }

    let result = "";
    let i = 1;              
    do {
        result += i + ". " + txt + "<br>";   
        i++;                
    } while (i <= num);      
    output.innerHTML = result;
}

// Clears the output for the do-while-loop example.

function clearFields3() {
    document.getElementById("output3").innerHTML = "";
}