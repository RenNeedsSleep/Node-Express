const { readFile, writeFile } = require('fs').promises;
const util = require('util');
const readFilePromise = util.promisify(readFile)
const writeFilePromise = util.promisify(writeFile)

//const getText = (path) => {
//    return new Promise((resolve, reject) => {
//        
//        readFile(path,'utf8',(err,data)=>{
//            if(err){
//                reject(err)
//            }
//            else{
//                resolve(data)
//            }
//        })
//    })
//}

//getText('./content/first.txt')
//.then(result => console.log(result))
//.catch(err => console.log(err))

const start = async() => { //async only waits for promises
    try{
        const first = await readFile('./content/first.txt','utf8');
        const second = await readFile('./content/second.txt','utf8');
        await writeFile('./content/result-async.txt',
            `THIS IS SHITTY: ${first} and ${second} is what DJ khalid says`
            ,{flag: 'a'})
        console.log(first, second)
    }
    catch(err){
        console.log(err)
    }
}

start()