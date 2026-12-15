const names = require('./2-names')
const sayHi = require('./2-modules')
const data = require('./2-altflavor')
require(`./2-functionsig`)

console.log(names)
sayHi(names.john)
console.log(data)