const car = {

    name : "Mercedes",
    fuelType : "petrol",
    model : "Benz GLS",
    color : "Black",
    powerSteering : true,
    completeName : function(){
        return this.name+" "+this.model;
    },
    completeSpecs : function() {
        return "This car is " +this.color+ " with model type as "+ this.model + " and fuel type as "+this.fuelType
    }

}

console.log(car.completeName());
console.log(car.completeSpecs())

car.color = "Red";
car.otherVariants = ["EV", "Automatic", "Manual"]

console.log(car)
