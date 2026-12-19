import dotenv from "dotenv"
import ConnnectDb from "./db/index.js";
import { app } from "./app.js";


dotenv.config({
    path:'./.env'
})

// Last line of defence: log a stray promise rejection instead of letting Node
// exit with status 1 and take the whole server down.
process.on("unhandledRejection", (reason) => {
    console.error("Unhandled promise rejection:", reason?.message || reason);
});

ConnnectDb()
.then(
    ()=>{
        app.listen(process.env.PORT ||5000,()=>{
            console.log(`Your port is running at http://localhost:${process.env.PORT}`);
            
        })
    }
    
)
.catch((err)=>{
    console.log("Mongo db Connection failed !!!",err);

})