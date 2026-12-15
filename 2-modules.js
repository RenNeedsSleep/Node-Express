const john = 'john'
const peter = 'peter'

const sayHi = (name) => {
    console.log(`Hello there ${name}`);
}

module.exports = sayHi

sayHi(john)
sayHi(peter)
sayHi('sohail')