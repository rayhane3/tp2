let a=25;
let name="alice";
let isStudent="true";
let x=5;
let y=10;
console.log("addition  = ",x+y);
console.log("sustraction = ",x-y);
console.log("multiplication  = ",x*y);
console.log("divison  = ",x/y);
if (x<y){
    console.log("mineur");
}
else{
    console.log("majeur");
}

for (let i=1;i<=10;i++){
    console.log(i)
}
let T=["pomme","banana","orange"];
let i=0;
while (T.length>i) {
    console.log(T[i]);
    i=i+1;
    
}
function addition(a,b) {
    console.log("som= ",a+b);
}
addition(3,2);

let multiply=(a,b) => a*b;
console.log(multiply(2,3));