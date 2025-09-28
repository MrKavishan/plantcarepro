const app =require('./app');
const db = require('./config/db');
const User =require('./model/user.js');

const port = process.env.PORT || 5001;


app.listen(port,()=>{
    console.log(`Server run on port ${port}`);

});