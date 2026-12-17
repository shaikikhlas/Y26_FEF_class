let name="Harshith";
const age="17";
document.getElementById("studentName").textContent=
"Name: " + name;
document.getElementById("studentAge").textContent =
"Age: " + age;
document.getElementById("result").innerHTML =
"Name: "+name+"<br>Age: " + age;
document.write("Name:"+name+"<br>");
document.write("Age: "+age);
function greet(){
    alert("Hello Students");
}
greet();

let s_name="Ikhlas";
let c1=95;
let c2=92;
let c3=90;
//function declaration
function Total(a,b,c){
    return a+b+c;
}
//function calling
let sum=Total(c1,c2,c3);
document.write("<br> Total value is: "+sum);

function average(s){
    return s/3;
}
let avg=average(sum);
document.write("<br> Average value is: "+avg);
