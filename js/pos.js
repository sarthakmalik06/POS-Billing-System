//1. Obtain the references
//const
//1. Array -Cart ([object])
//2. UI add (DOM)
const code=document.querySelector("#code");
const price=document.querySelector("#price");
const qty=document.querySelector("#qty");
const addBtn=document.querySelector("#addBtn");
const items=document.querySelector("#items");
let cart=[];
let currentCode=-1;

//LocalStorage->setItem, getItem
// localStorage.setItem("data","abc");
// const data=localStorage.getItem("data");
// console.log(data);

// localStorage.setItem("data",10);
// const data=localStorage.getItem("data");
// console.log(data+2);

//let arr=[1,2,3,4,5];
//document.write(arr);
//console.log(arr.join("="));
// localStorage.setItem("array",JSON.stringify( arr));
// const data=JSON.parse( localStorage.getItem("array"));

// console.log(data);
// let obj={
//     name:"Test"
// }
// //document.write(JSON.stringify(obj));
// localStorage.setItem("object",JSON.stringify(obj));




// const data=localStorage.getItem("array");
// console.log(data[1]);
// console.log(arr);




const products=[
    {
        code:101,
        name:"Samosa",
        price:10
    },
    {
        code:102,
        name:"bread",
        price:60
    },
    {
        code:103,
        name:"tea",
        price:15
    },
    {
        code:104,
        name:"biscuit",
        price:30
    },


]

//actions
addBtn.addEventListener("click",()=>{
    //console.log("Clicked...")
    addProduct();
})
qty.addEventListener("keypress",(e)=>{
    //console.log(e);
    if(e.key=='Enter')
        addProduct();

})
code.addEventListener("change",()=>{

  const selectedProducts=  products.filter((item)=>{
        if(item.code==code.value)
            return true;
    })
    if(selectedProducts.length==0)
    {
        code.value='';
        price.value=''
        currentCode=-1;
        code.focus();
    }
    else
    {
        code.value=selectedProducts[0].name;
        price.value=selectedProducts[0].price;
        currentCode=selectedProducts[0].code;


    }
})
function addProduct()
{
    //1. Object 
    //2. Push
    //3. DOM
    let pCode=code.value;
    let pPrice=price.value;//string
    let pQty=qty.value;//string
    let totalPrice=pPrice*pQty;
    
    let product={
        code:currentCode,
        name:pCode,
        price:pPrice,
        qty:pQty,
        totalPrice

    }
    cart.push(product);
    setLocalStorage();

    productAdd(product);
    console.log(cart);
    



}

function productAdd(product)
{
    
    //console.log(totalPrice,pCode);

    const productRow=document.createElement("tr");

    const productCode=document.createElement("td");
    productCode.innerText=product.name;

    const productPrice=document.createElement("td");
    productPrice.innerText=product.price;
    
    const productQty=document.createElement("td");
    productQty.innerText=product.qty;
    
    const productTotalPrice=document.createElement("td");
    productTotalPrice.innerText=product.totalPrice;

    const productDelete=document.createElement("td");
    const deleteBtn=document.createElement("button");
    deleteBtn.innerHTML="X";
    deleteBtn.addEventListener("click",()=>{

            //1. Array element
            //2. UI remove
           cart=  cart.filter((item)=>{
            if(item.code!=product.code)
                return true;

            })

            console.log(cart);
            productRow.remove();
            setLocalStorage();



    })

    productDelete.append(deleteBtn);



    productRow.append(productCode);
    productRow.append(productPrice);
    productRow.append(productQty);
    productRow.append(productTotalPrice);
    productRow.append(productDelete);


    items.append(productRow);

    code.value='';
    price.value='';
    qty.value=''
    code.focus();

    
    


}


// function addProduct()
// {
//     let pCode=code.value;
//     let pPrice=price.value;//string
//     let pQty=qty.value;//string
//     let totalPrice=pPrice*pQty;
//     //console.log(totalPrice,pCode);

//     const productRow=document.createElement("tr");

//     const productCode=document.createElement("td");
//     productCode.innerText=pCode;

//     const productPrice=document.createElement("td");
//     productPrice.innerText=pPrice;
    
//     const productQty=document.createElement("td");
//     productQty.innerText=pQty;
    
//     const productTotalPrice=document.createElement("td");
//     productTotalPrice.innerText=totalPrice;

//     productRow.append(productCode);
//     productRow.append(productPrice);
//     productRow.append(productQty);
//     productRow.append(productTotalPrice);

//     items.append(productRow);

//     code.value='';
//     price.value='';
//     qty.value=''
//     code.focus();

    
    


// }

function setLocalStorage()
{

    localStorage.setItem("cart",JSON.stringify(cart));

}
function getLocalStorage()
{
    //1. Get data from Local Storage
    //2. Store to cart array
    //3. Cart items UI
    if(localStorage.getItem("cart"))
        cart=JSON.parse( localStorage.getItem("cart"));

    console.log(cart);
    cart.forEach((item)=>{

        productAdd(item);

    })

}
getLocalStorage();
