const express =require("express");
require("dotenv").config();
const routes = require ("./routes/productRoutes");


const app = express();

app.use(express.json());
app.use(routes);

const port=process.env.port;


app.listen (port , ()=>{
    console.log(`server running on port  ${port}`);
    
});