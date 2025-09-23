function skillsMember() {   
    return "This is a skills member function";
}

module.exports = { skillsMember };
const { calculateNumbers } = require('./skills');   
console.log(calculateNumbers(5, 10));
