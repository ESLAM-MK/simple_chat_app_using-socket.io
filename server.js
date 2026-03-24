// work with common js
const express =require("express")
const mongoose =require("mongoose")
const dotenv =require("dotenv")
const router = express.Router();
const Message =require('./Model/chat.js')
const app =express()
const http =require("http")
const server =http.createServer(app) //app handel http
const {Server} =require("socket.io")
const io =new Server(server) //server of socket.io
// console.log(app)
dotenv.config()
const MONGO_URL =process.env.MONGO_URL
const PORT =process.env.PORT || 7010
mongoose.connect(MONGO_URL).then(() =>
    console.log("connected successfully"),
   server.listen(PORT,()=>{
console.log(`http://localhost:${PORT}`)}
)
).catch((error) => {
    console.log(error)
}).finally(() => {
    console.log("finally")
})
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.get('/',(req,res)=>{
    res.render('index')
})
//route handler
app.get('/messages',async(req,res)=>{
  const messages =await Message.find()
  res.render("Allmessages",{messages})
})
io.on('connection', (socket) => { //socket is connection know not server is object
//   console.log('a user connected');
console.log(socket)
  socket.on('message', (message) => {
    Message.create({message})
    socket.broadcast.emit("message",(message)) //SERVER TO CLIENT
    console.log(message)
  });
});
