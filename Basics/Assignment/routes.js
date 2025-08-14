const fs = require("fs");

const reqHandler = (req,res) => {
    const url = req.url;
        const method = req.method;
    
        if(url === "/") {
            res.write("<html>");
            res.write("<head><title>Message</title></head>");
            res.write("<body><form action='/create-user' method='POST'><input type='text' name='message'><button type='submit'>Send</button></form></body>");
            res.write("</html>");
            return res.end();
        }
    
        if(url === "/users") {
            res.write("<html>");
            res.write("<head><title>Users</title></head>");
            res.write("<body><ul><li>User 1</li><li>User 2</li></ul></body>");
            res.write("</html>");
            return res.end();
        }
    
        if(url === "/create-user" && req.method === "POST") {
            const body = [];
            req.on("data", (chunck) => {
                body.push(chunck);
            });
            req.on("end", () => {
                const parse = Buffer.concat(body).toString();
                console.log(parse);
                const message = parse.split("=")[1];
                fs.writeFileSync("message.txt", message);
            });
            res.statusCode = 302;
            res.setHeader("Location", "/");
            return res.end();
        }
}

module.exports = reqHandler;
