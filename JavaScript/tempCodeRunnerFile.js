const product = {
  name: "Mayura Jhumkas",
  price: 799,
  color: "Antique Gold",
};

const addProduct = async () =>{
    
    try{
        const productdata = await fetch("https://jsonplaceholder.typicode.com/post",{
        method : "POST",
        headers : {
            "Content-Type" : "application/json"
        },
        body : JSON.stringify(product)
        });

        const data = await productdata.json();

        console.log(data);

    }catch(error)
    {
        console.log("Request Failed");
    }    
}

addProduct();