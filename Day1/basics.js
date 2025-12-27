console.log(calc(5,8,"-"))


function calc(a,b,operation) {

    switch (operation) {
        case "+":
            return a+b;
            break;
        case "-":
            return a-b;
            break;
        case "*":
            return a*b;
            break;
        
        default:
            return false;
            break;
    }
}
    




