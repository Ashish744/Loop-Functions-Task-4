LEVEL 1 – Loop Practice
Task 1 – for...of (String)

let word = "developer"

Requirements:
- Print each character using for...of
- Count how many letters are there
- Print only vowels

let char = "developer";
let count = 0;
let vowels = "aeiou"

for (let character of char ){
    console.log(char);
     
    count++;
    if(vowels.includes(character)){
        console.log("vowels-",character);
        
    }
}
console.log("Total letters=",count);

Task 2 – for...of (Array)
let skills = ["HTML","CSS","JavaScript","React"]
Requirements:
- Print all skills
- Print skill with message: I know HTML
- Count total skills

let skills = ["Html","CSS","JavaScript","React"];

let count = 0;
for(let skill of skills){
    console.log(skills);
    console.log("I know"+skills);
    count ++;

    
}
console.log("Total skills:-",count);

let employee = {name:"Arun",role:"Tester",salary:"30000",experience:"2 Years"
     
};
for (let key in employee ){
    console.log(key);

    console.log(employee[key]);
    
    console.log(key +" :"+employee[key]);
    
}

LEVEL 2 – Function Practice
Task 4 – Simple Function
Create function table(num)
Print multiplication table of that number.
Call: table(5)

 function table(num){


 for (let i = 1;i<=10;i++) // prints from 1 to 10
    console.log(num +'x'+ i +"="+(num*i)); 
    
     }
     table(5); // number  should be 5 

 Task 5 – Return Keyword
Create function square(num)
Return square value.
Store in variable and print.
 
function square(num){
    return  num * num;
}
let answer = square(10)
console.log(answer);

Task 6 – Default Parameter
Create function register(name, department, role="Developer")
Call once with role
Call once without role

function register(name,department,role="Developer"){
    console.log("Name:",name);
    console.log("Department:",department);
    console.log("Role:",role);  
    
}
register("ashish","CS","Frontend developer")
register("Shreya","CS")
 


LEVEL 3 – Scope + Hoisting Task 7 – Scope Prediction 
function checkScope()
{  if(true){
var a = 100 // var is function scoped it is accessible inside the function so it prints 100
let b = 200 // let is blocked scoped it exists only inside the if { } block outside the block it does not exist so it give reference error
}
console.log(a);
console.log(b);
}
Questions:
- What will print?
- What error occurs?
- Why?


Task 8 – Hoisting
console.log(x) //undefined 
var x = 10
console.log(y)// reference erroe cannot access y before initislization
let y = 20
Explain difference.

LEVEL 4 – Function Types
Task 9 – Named Function
Create function greet(name) → print welcome message.

function greet (name) {
    console.log("welcome:-"+name);
    
}
greet("Ashish")

Task 10 – Anonymous Function
Store function in variable that adds two numbers.

let add = function(a,b) {
  return a+b; 
}
let result = add (7,6);
console.log(result);

Task 11 – Arrow Function
Create arrow function to subtract two numbers.

  
const sub = (a,b) =>{
    return a-b;

};
let result = sub(10,25);
console.log(result);


LEVEL 5 – Callback & Higher Order
Task 12 – Callback
Create function calculate(operation, a, b)

 function calculate(operation,a,b){
    return operation(a,b);

 }
 function add(x,y){
    return x+y;
 }
 function sub(x,y){
    return x-y;
 }
 console.log(calculate(add,10,5));
 console.log(calculate(sub,20,10));

 LEVEL 6 – Currying
Task 13
function total(a){
return function(b){
return function(c){
}

}
}
Should print sum.
Example: total(5)(10)(15)
 

function total(a){
    return function(b){
        return function(c){
            return a+b+c; // return sum
        }
    }
}

console.log(total(5)(10)(15));


LEVEL 7 – Generator
Task 14 – Reward Generator
Create generator function* reward()
Yield:
- "Level 1 Completed"
- "Level 2 Completed"
- "Level 3 Completed"
- "Team Winner"
Use:
- .next()
- for...of

function* reward(){
    yield "Level 1 completed";
    yield "Level 2 completed";
    yield "Level 3 completed";
    yield "Team winner";
}
let game = reward();
console.log(game.next());
console.log(game.next());
console.log(game.next());
console.log(game.next());

for (let message of reward()){
    console.log(message);
    
}



 // 1️⃣ Object → Team Details
 
let team = {
    name: "Code Warriors",
    members: 5,
    department: "Frontend",
    level: 3
};


 // 2️⃣ for...in → Print Details
 
console.log("---- Team Details ----");

for (let key in team) {
    console.log(key + " : " + team[key]);
}


 // 3️⃣ Generator → Rewards
 
function* rewardGenerator() {     // Named generator function
    yield "Level 1 Completed";
    yield "Level 2 Completed";
    yield "Level 3 Completed";
    yield "Team Winner";
}

console.log("---- Rewards ----");

for (let reward of rewardGenerator()) {
    console.log(reward);
}


 // 4️⃣ Callback → Score Calculation
 
function calculate(operation, a, b) {   // Higher Order Function
    return operation(a, b);
}

// Arrow function as callback
const addScore = (x, y) => x + y;

let totalScore = calculate(addScore, 80, 20);
console.log("Total Score:", totalScore);


 // 5️⃣ Default Parameter
 
function registerTeam(name, role = "Developer") {
    console.log(`Member: ${name}, Role: ${role}`);
}

registerTeam("Arun", "Tester");
registerTeam("Rahul");  // Uses default role


 // 6️⃣ Currying → Bonus Calculation
 

function bonus(a) {              // Named function
    return function(b) {
        return function(c) {
            return a + b + c;
        };
    };
}

let finalBonus = bonus(10)(20)(30);
console.log("Final Bonus:", finalBonus);


//  
// 7️⃣ Named + Arrow Function
 
function greetTeam(teamName) {      // Named function
    console.log("Welcome " + teamName);
}

const announce = msg => console.log(msg);   // Arrow function

greetTeam(team.name);
announce("System Completed Successfully 🎉");



