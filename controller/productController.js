const itemschema = require("../model/item");

// get method

const getItems =(req,res) => {
    res.status(200).json(itemschema);
}

// post method
const createItems = (req,res)=>{
    const{name,quantity,price,description}=req.body;

    if(!name || !quantity || !price || !description){
        return res.status(400).json({message:"All fileds are required"});
     }
     const newItems ={
        id: itemschema.length ? itemschema[itemschema.length -1].id +1 :1,
        name,
        quantity,
        price,
        description

     }
     itemschema.push(newItems);
     res.status(201).json({message:"New Item Added Succesfully"});

    }
// put method
const editItem =(req,res) =>{
    const id = parseInt(req.params.id);
    const{name,quantity,price,description}= req.body;
    const product = itemschema.find(data =>data.id === id);


    if (product){
        product.name=name ?? product.name;
        product.quantity=quantity ?? product.quantity;
        product.price=price ?? product.price;
        product.description=description ?? product.description;
        res.status(200).json({message:"product  update succesfully"});

    }else{
        res.status(404).json({message:"product  not found"});
    }

}

// delete method

const deleteItem =(req,res) =>{
    const id =parseInt(req.params.id);
    const index = itemschema.findIndex(data => data.id === id);

    if(index !== -1){
        const deletedproduct = itemschema.splice(index ,1);
        res.status(200).json({message:"product item deleted"});

    }else{
        res.status(404).json({message:"product item not found"});
    }
}
module.exports={getItems ,createItems ,editItem ,deleteItem};