let bookingModel = require("../models/bookingModel");
let addController = (req,res)=>{

    bookingModel.addBooking(req.body,res);
}

let getAllBooking = (req,res)=>
{
    bookingModel.getAllBooking(res);
}

let updateBooking =(req,res)=>

    {
        bookingModel.updateBooking(req.params.id,req.body,res)

    }

    let deleteController = (req, res) => 
 {
    bookingModel.deleteBooking(req.params.id, res);
};


module.exports = { addController , getAllBooking , updateBooking ,deleteController};
