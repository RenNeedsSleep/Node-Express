console.log('firswt')
setTimeout(()=>{
    console.log('second')
},0)//it is asynchronous, hence it gets offloaded
console.log('third')

//firstly the job is registered in the callback, as js is line by line
//it first interprets the ones with no callback time taking
//because they are synchronous and run at the same time
//the asynchronous ones will be invoked when others are done OR
//when their time as come
//or their job is processed and ready to be executed