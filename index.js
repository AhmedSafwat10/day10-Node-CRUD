let http = require("http");

let users = [
    {name: "ahmed", age:23, adress:"cairo"},
    {name: "ali", age:33, adress:"cairo"},
    {name: "omar", age:22, adress:"cairo"},

]

let server = http.createServer((req,res)=>{

    let { url , method } = req; // يعني ايه ديستراكت

    if ( url == "/users" && method == "GET" ){ // ليه حطينا ال "/"
        res.statusCode = 201;
        res.end(JSON.stringify(users))

    }
    else if ( url == "/users" && method == "POST" ){
        req.on("data", (any)=>{
            let user = JSON.parse(any)
            users.push(user);
            res.statusCode = 200;
            res.end("success")          
        })
    }
})

server.listen(3000,()=>{
    console.log("server is runing");
})