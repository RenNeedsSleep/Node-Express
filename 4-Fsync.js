const {readFileSync, writeFileSync} = require('fs');

console.log('start');
const first = readFileSync('./content/first.txt','utf8')
const second = readFileSync('./content/second.txt','utf8')

console.log(first,second)

writeFileSync('./content/result-sync.txt',
    `What does DJ khalid say: ${second}`,
    { flag : 'a'} //append new result when run again
)

console.log('done with this task')
console.log('starting the next one')