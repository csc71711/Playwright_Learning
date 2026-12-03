//Functions
function syntax(){
    console.log("Hi i am function");
}
syntax();

//Parameterized Function
function Add(num1:number,num2:number):number{
    return num1+num2;
}
console.log(Add(5,10));

//Optional Parameter Function
function Optionalfunction(name:string,greetmessage?:string){
if(greetmessage){
    return `Hi ${name},${greetmessage}`;
}else{
    return `Hi ${name}`;
} } 
console.log(Optionalfunction("Chetan"));
console.log(Optionalfunction("Chetan","Good Morning"));

//Default Function
function Defaultfunction(n1:number,n2:number=10){
    return n1+n2;
}
console.log(Defaultfunction(5));
console.log(Defaultfunction(5,15)); 

//Arrow Function
let a=10;
let b=20;
const Multiply=(a:number,b:number):number =>a*b;
console.log(Multiply(a,b));

//Type Function
let a1=20;
let a2= 30;
type mathoperation=(a:number,b:number)=>number;
const Add1:mathoperation=(a1,a2):number=>a1+a2;
const Subtract:mathoperation=(a1,a2):number=>a1-a2;
console.log(Add1(a1,a2));
console.log(Subtract(a1,a2));
changes from git hub
