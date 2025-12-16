function Employee(fName,lName,age,position){
    this.firstName = fName;
    this.lastName = lName;
    this.age = age;
    this.position = position;
}

const tester = new Employee("Shiladitya","Bose",33,"Team Lead");

console.log(tester)
