const http = require('http');

const server = http.createServer((req,res)=>{
if(req.url === '/'){
    res.end('Welcome to our homepage')
}
if(req.url === '/about'){
    res.end('Here is our short history')
}
else{
res.end(`
    <h1>Oops!</h1>
    <p>Boomer haha</p>
    <a href = '/'>home</a>
    `)
}
})

console.log('running on localhost:5000')
server.listen(5000)