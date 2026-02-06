

const op = require("lodash")
const likee = [1, [2, [3, [4]]]]


const po = op.flattenDeep(likee)
console.log(po)
