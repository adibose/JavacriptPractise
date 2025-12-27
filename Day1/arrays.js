// // filter
// let nums = [1,2,3,4,5,6,7,8,9,10]
// let even = nums.filter(n => n%2===0)
// console.log(even)

// //reduce
// let numbers = [1, 2, 3, 4];
// let sum = numbers.reduce((acc, num) => acc*acc + num, 1);  
// console.log(sum);

// console.log(nums.reverse())

// console.log(nums)
// console.log(nums.sort())

let names = ['user1', 'user2']

let unames = names.map(n => ({username:n,password:'Test@123'}))

unames.forEach(n=>console.log(n))

let results = [
    {testcaseid: 1, status: 'pass'}, 
    {testcaseid: 2, status: 'fail'},
    {testcaseid: 3, status: 'fail'},
    {testcaseid: 4, status: 'pass'},    
    {testcaseid: 5, status: 'fail'},

]

let failedTCs = results.filter(tc => tc.status == 'fail')

console.log(failedTCs)

let passCount = results.reduce(
    (acc,tc) => tc.status === 'pass' ?acc+1 : acc,0);

console.log(passCount)

let count = 0;
for(let tc of results){
    if(tc.status == 'fail'){
        count+=1;
    }  
}
console.log(count)
