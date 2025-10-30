function compute(){
    let num1 = parseFloat(document.getElementById('num1').value);
    let operator = document.getElementById('operator').value;
    let num2 = parseFloat(document.getElementById('num2').value);
    let result;

    if (isNaN(num1) ||  isNaN(num2)){
        document.getElementById('result').innerText = "Please enter valid number."
        return;
    }


    switch (operator){
        case '+':
            result = num1 + num2;
            break;
        case '-':
            result = num1 - num2;
            break;
        case '*':
            result = num1 * num2;
            break;
        case '/':
            result = num2 !== 0 ? num1 / num2: "Error (Divide by zero)";
            break;
        default:
            result = "Invalid operator";
    }

    document.getElementById('result').innerText = `Result: ${result}`;

}