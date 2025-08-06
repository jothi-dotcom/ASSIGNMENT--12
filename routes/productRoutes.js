const express =require("express");
const {getItems, createItems, editItem, deleteItem} = require("../controller/productController");

const router = express.Router();

router.get("/items", getItems);
router.post("/items/add" ,createItems);
router.put("/items/edit/:id" ,editItem);
router.delete("/items/delete/:id",deleteItem);

module.exports=router;