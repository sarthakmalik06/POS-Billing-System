// a=10;
// //alert(a);
// console.log(a);
// console.log(typeof(a));
// a="Test";
// console.log(a);
// console.log(typeof(a));
//"use strict"

// // let name="test";
// // var code="another";


// if()
// {
//     let a=10;

// }
// function test()
// {

//     console.log(a);
//     if(4>1)
//     {

//     var a=10;
//     console.log(a);
//     }
//     console.log(a);


// }
// test();
//console.log(a);

// var b=10;
// const d=10;
// d=20;
// let obj={
//     name:"Test"
// }
// const data=obj;
// data.name="Code";
// console.log(data);
// data=10;
//console.log(name);
//var name=10;
//1. Regular
//2. arrow 
// function test(x,y=0)
// {
//     // if(y==undefined)
//     //     y=0;

//     console.log(y+1);

//    // console.log("test function called",arguments[0],arguments[1],arguments[2]);
//    // console.log(arguments);

// }
// //console.log(test);
// test(40)
// //parseInt,Number
// let data="a1f0a";
// let data1=parseInt(data)+1;
// console.log(data1);
//Num+Num=add
//String+Num=concat
//String+String=concat
//Function as Expression

function test()
{
    console.log("Function called");
}
test();
let data=test;


//console.log(data);
data();

//regular 
let code=function ()
{
    console.log("Code called")    
}

//console.log(code);
code();
//arrow
let coding= ()=>
{
    console.log("Code called")    
}

// function sum()
// {
//     return 20;

// }
// let add=()=>{
//     return 20
// };
//console.log(sum(4,5));

// function sum(x,y)
// {
//     return x+y;
// }
// //console.log(add(4,5));
// var add=(x,y)=>x+y;

//  console.log(x);

//  var x=20;

// function another()
// {
//     if(4>1)
//     {
//         var a=10;
//         console.log(a);

//     }
//     console.log(a);
// }
// another();
// console.log(a);

//callback function
// function service(x)
// {
//     console.log("Service being performed...")
//     x();


// }
// function washing()
// {
//     console.log("Call to washing")

// }
// function callme()
// {
//     console.log("Call me")

// }
// service(washing);
// service(callme);

// let arr=[12,4,"sda",23.2];
// console.log(arr);
// let arr1=[];
// arr1[5]=20;
// console.log(arr1);


//Object Key/value
 let obj={"name":"test",city:"Karnal",
     age:20,"name":"Another"}
// ///obj.address="Code";
// console.log(obj);


//console.log(obj["name"]);
//1. Keyname ->variable

let a="name";
console.log(obj[a]);

//2.
let obj1={"first name":"Code"}
console.log(obj1["first name"]);

for(variable in obj)
{
    console.log(variable,obj[variable]);

}
//DOM

