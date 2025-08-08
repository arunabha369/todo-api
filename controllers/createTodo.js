//import the model
const Todo = require("../models/Todo")

//Define route handler

exports.createTodo = async (req, res) => {
    try{
        //Extract data from request body
        const { title, description } = req.body;
        //Create a new Todo instance
        const response = await Todo.create({ title, description });
        //Send json response with success flag
        res.status(201).json(
            {
            success: true,
            data:response,
            message: "Todo created successfully"
         });
    }
    catch(err){
        console.error(err);
        console.log(err);
        res.status(500)
        .json({
            success: false,
            data : "Internal server error",
            message : err.message,
        })

    }
}

    
