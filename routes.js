const fs = require('fs');

function handleRoute(req, res)
{
    const pathname = new URL(req.url, 'http://localhost:3000').pathname;

    const method = req.method;

    if(pathname === "/" && method === "GET")
    {
        res.write("<html>");
        res.write("<head><title>First Assignment</title></head>");
        res.write("<body><form action='/users' method='POST'><input type='text' name='message'><button type='submit'>Submit</button></form></body>")
        res.write("</html>");

        return res.end();
    }
    else if(pathname === "/users" && method === "POST")
    {
        const body = [];
        
        req.on('data', (chunk) => {

            // chunk is a Buffer (raw binary data)
            console.log(chunk);

            // Store each chunk in the array
            body.push(chunk);
        });

        req.on('end', () => {
            // Combine all chunks into one Buffer
            // Then convert it into a readable string
            const parsedBody = Buffer.concat(body).toString();

            // Example parsedBody:
            // "message=HelloWorld"
            // Split the string to get only the message value
            let message = parsedBody.split('=')[1];
            console.log(message);
            message = message.replaceAll('+'," ");
            console.log(message);
            res.write("<html>");
            res.write("<head><title>Users</title></head>");
            res.write("<body><h5>"+message+"</h5><form action='/' method='GET'><button type='submit'>Back</button></form></body>");
            res.write("</html>");
            
            return res.end();
        });

        return;
    }

    // Fallback so the browser never hangs on unknown routes
    res.statusCode = 404;
    res.write("404 Not Found");
    return res.end();
}

module.exports = handleRoute;