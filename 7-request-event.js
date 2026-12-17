const EventEmitter = require('events');//EventEmiiter is a class itself

const customEmitter = new EventEmitter()

customEmitter.on('response', (name,id)=>{
    console.log(`data received ${name}: ${id}`)
})


customEmitter.on('response', ()=>{
    console.log(`Thats the user data`)
})



customEmitter.emit('response','john',24)//the tags 'response' need to match in both {on} and {emit}

