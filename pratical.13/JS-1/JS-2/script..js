console.log("Looping and functions page");
let a=1;
console.log(a);
console.log(a+1);
console.log(a+2);

for (let i=1;i<=100;i++){
    console.log(i);
}

let obj={
    name:"boy",
    roll:30,
    branch:"csc"
}
for (const i in obj) {
    const element = obj[i];
    
    console.log(i);
    console.log(obj[i]);
    console.log(i,obj[i]);
}
for (const i of "Hello") {
    console.log(i);
}
let i=1;
while (i<50){
    console.log("hi");
    i++;
}
 do{
    console.log(1);
    i++;
 }while (i<=5);

 let x=2;
 let y=4;
 let value =(x>y)?x:y
    console.log(value);
 
 let z="Apple";
 switch (z){
 case"Banana":
    console.log("this is a banana");
     break;
 case "apple":
     console.log("this is a apple");
     break;
 default:
     console.log("I dont need fruits");
 }
 for (let i=0;i<=100;i++) {
    if(i % 8 === 0) {
        console.log(i);
    }
 }
function nice(name){
 console.log("Hey " +name+ " you are nice1");
 console.log("Hey " +name+ " you are nice2");
 console.log("Hey " +name+ " you are nice3");
 console.log("Hey " +name+ " you are nice4"); 
}
nice("sweety");
nice("hi");
nice("oye");
nice("hello");
 function sum(a,b){
    console.log(a+b);
    return(a+b);
 }
total=sum(10,20)
console.log(total);
function sum2(a,b,c=3) {
   console.log(a+b+c);
}
sum2(1,2,3)

const function1 = (x)=>{
    console.log("I am arrow function",x)
}
function1();