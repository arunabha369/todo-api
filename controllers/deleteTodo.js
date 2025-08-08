//import the model
const Todo = require("../models/Todo")

//Define route handler

exports.deleteTodo = async (req, res) => {
    try{
       const {id} = req.params;

       await Todo.findByIdAndDelete(id);

       res.status(200)
       .json({
            success: true,
            message: `Todo Deleted Successfully`,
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

    
