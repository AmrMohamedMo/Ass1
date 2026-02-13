
require( "dotenv" ).config();

// 1- req ex
const ex = require( "express" );

// --- req mongoose
const mongoose = require( "mongoose" );

// -- import post model
const Task = require( "./models/Task" );

// 2- call ex server
const App = ex();

// DB Connection
async function dbConnection () {
  try {
    await mongoose.connect( process.env.DB_URL );
    console.log( "Connected to MongoDB" );
  } catch ( error ) {
    console.error( "Error connecting to MongoDB:", error );
  }
}
dbConnection();

// 3- create port
const port = process.env.PORT || 4000;

// to work with postman 
App.use( ex.json() );

// create a new task route
App.post( "/task", async ( req, res ) => {
  try {

    const newTask = await Task.create( { title: req.body.title } );

    res.status( 201 ).json( newTask );

  } catch ( error ) {

    res.status( 400 ).json( { msg: "Server Error" } );

  }
} );


// GET tasks
App.get( '/task', async ( req, res ) => {
  try {

    const tasks = await Task.find();

    res.status( 200 ).json( tasks );

  } catch ( error ) {

    res.status( 500 ).json( { msg: "Server Error" } );

  }
} );

// 5- listen server
App.listen( port, () => {
  console.log( `http://localhost:${ port }` );
} );