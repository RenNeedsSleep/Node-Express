const http = require('http');

const server = http.createServer((req,res)=>{
    console.log('request event')
if(req.url === '/'){
    return res.end('Welcome to our homepage')
}
if(req.url === '/about'){
    return res.end('Here is our short history')
}
else{
res.end(`
    <h1>Oops!</h1>
    <p>Boomer haha</p>
    <a href = '/'>home</a>
    `)
}
})

server.listen(5000, ()=>{
    console.log('running on localhost:5000')
})