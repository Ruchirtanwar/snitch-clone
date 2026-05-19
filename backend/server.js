import app from "./src/app.js";
import ConenctToDB from "./src/config/database.js";
// db connection 
ConenctToDB()
// server connection 
app.listen(3000,()=>{
console.log("server runnig on port 3000");

})
export default app