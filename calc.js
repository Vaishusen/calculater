
let CurrentNumber = '';
let CurrentOperation = '';
let PreviousNumber = '';

function TakeNumber(number){
    CurrentNumber+=number
    document.getElementById('number').value=`${PreviousNumber} ${CurrentOperation} ${CurrentNumber}`;
}

function TakeOperation(operation){
    if(CurrentNumber=='') return
    CurrentOperation=operation;
    PreviousNumber=CurrentNumber;
    CurrentNumber='';
    document.getElementById('number').value=`${PreviousNumber} ${CurrentOperation}`;
}

function calculation(){
    let result;
    let num1=parseInt(PreviousNumber);
    let num2=parseInt(CurrentNumber);

    switch (CurrentOperation) {
        case '+':
           result =num1+num2;
           break;
        case '-':
           result =num1-num2;
           break;
        case '*':
           result =num1*num2;
           break;
        case '/':
            if(num2===0){
                alert("can't divided by zero");
                 return;
            }
            result =num1/num2;
        break;
        default:
            return;
    }

    CurrentNumber=result
    PreviousNumber='';
    CurrentOperation='';
    document.getElementById('number').value=`${CurrentNumber}`
}

function clearDisplay() {
    CurrentNumber = ''; 
    PreviousNumber = '';
    currentOperation = '';
    document.getElementById('number').value ='';
}