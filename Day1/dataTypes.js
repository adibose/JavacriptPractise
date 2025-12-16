let prime = function(num){
let flag = 0;
    for(let i=2;i<num/2;i++){
        if(num%i==0){
            flag = 1;
            break;
        }
    }

    if(flag == 0){
        return "Prime"
    }
    else{

        return"Not prime"
    }
}

console.log(prime(1234566785858596595595959696474885952110663));
