// require mongoose
const mongoose = require( "mongoose" );

// create schema
const taskSchema = new mongoose.Schema( {

  title: {
    type: String,
    required: true
  },

  isCompleted: {
    type: Boolean,
    default: false
  }
  
}, { timestamps: true } );


const Task = mongoose.model( "Task", taskSchema );

// export
module.exports = Task;