function mean(a,b,c,d,e){
console.log((a+b+c+d+e)/5);
}
mean(1,2,3,4,5)

const mean2 = (a,b,c,d,e)=>{
    return (a+b+c+d+e)/5;
}

const square =(x)=>{
    return x*x;
}
/*let a=square(10);
console.log(a);*/

const square2 = x => x*x;


function outer(){
    console.log("Outer function running...");
    function inner(){
        console.log("Inner function running...");
    }
    inner();
}
outer();

/*let str= "Hello vijayawada"
console.log(str.length);*/

let str1="Hello"
let str2="vijayawada";
console.log(str1.concat(str2));

let text="hello vijayawada"
console.log(text.indexOf("V"));

/*let str="Hello vijayawada"
console.log(str.slice(6));
console.log(str.slice(0,5));*/

let str = "Hello vijayawada";
console.log(str.replace ("vijayawada","guntur"));

let greeting="Hello vijayawada"
console.log(greeting.toUpperCase());
console.log(greeting.toLowerCase());

/*let name="Hello vijayawada"
console.log(name.trim());
let fruits="Apple,Banana,Carrot"
console.log(fruits.split(","));*/

console.log("This isn't good");

/*let message = `Hello world`;
console.log(message);*/

let a=10;
let b=5;
let c=a+b;
console.log(`The sum of ${a} and ${b} is ${a+b}`);

let oldway = "This is line 1.\n" +
             "This is line 2.\n";
console.log(oldway);

let message = `This is line 1.
This is line 2.
This is line 3.`;
console.log(message);

let name = "Mouni";
let age = 21;

let html = `
   <div>
     <h2>${name}</h2>
     <p>Age: ${age}</p>
    </div>
`;
console.log(html);    

var myarray = [1, "Hello", [2,3]];
myarray.splice(1,1, "Hello world", [4,5]);
console.log(myarray);



let z=7,j;
for(j=2;j<z;j++){
    if(z% j==0)
        break;
}
if(j==z)
    console.log("prime number");
else
    console.log("not a prime number");


let employee = {
    id: 101,
    name: "Mouni",
    age: 21,
    department:"IT",
    salary:35000
};
console.log("Employee Details");
console.log("ID:", employee.id);
console.log("Name:", employee.name);
console.log("Age:", employee.age);
console.log("Department:", employee.department);
console.log("Salary:", employee.salary);


/*let arr = [1, 2, 3, 4, 5, 6, 7, 8];

let result = arr.filter(function(n) {
    return n % 2 !== 0;
}).map(function(n) {
    return n * n;
});

console.log("Odd squares:", result);*/

/*let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];

console.log("Odd numbers and their squares:");

for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 !== 0) {
        console.log(arr[i], "->", arr[i] * arr[i]);
    }
}*/

let f = 10;
let g = 20;
let h = 15;

// Maximum of two numbers
let maxTwo = (f > g) ? f : g;

// Maximum of three numbers
let maxThree = (f > g) ? 
((f > h) ? f : h) : 
((g > h) ? g : h);

console.log("Maximum of two numbers:", maxTwo);
console.log("Maximum of three numbers:", maxThree);


let arr = [3, 4, 5, 6];

for (let i = 0; i < arr.length; i++) {
    let fact = 1;

    for (let j = 1; j <= arr[i]; j++) {
        fact = fact * j;
    }

    console.log("Factorial of", arr[i], "=", fact);
}

let numbers = [1, 2, 3, 4, 5];

let squares = numbers.map(function(num) {
    return num * num;
});

console.log("Using map():", squares);

let evenNumbers = numbers.filter(function(num) {
    return num % 2 === 0;
});

console.log("Using filter():", evenNumbers);

let sum = numbers.reduce(function(total, num) {
    return total + num;
}, 0);

console.log("Using reduce():", sum);


arr=[1,2,3,4,5]
let arr2=arr.map(function(i){
    return i**2;
});
console.log(arr2);