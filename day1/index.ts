import { fileToArray } from '../util/input';

const ids = await fileToArray('../day1/input.txt');

const idMap = new Map<string, number>(); // create a map of id frequencies in the input
ids.map(id => {
  const curr = idMap.get(id);
  if (curr) {
    idMap.set(id, curr + 1);
  } else {
    idMap.set(id, 1);
  }
});

const sortedMap = [...idMap.entries()].sort((a, b) => b[1] - a[1]);
const mostCommon = sortedMap.slice(0, 3); // get 3 most-frequent ids
const leastCommon = sortedMap.slice(-3); // get 3 least-frequent ids

var mostCommonProduct = 1;
mostCommon.map(val => {
  mostCommonProduct *= Number(val[0]);
});
var leastCommonProduct = 1;
leastCommon.map(val => {
  leastCommonProduct *= Number(val[0]);
})

console.log(`Most common product: ${mostCommonProduct}`);
console.log(`Least common product: ${leastCommonProduct}`);
