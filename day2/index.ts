import { fileToArray } from '../util/input';


const POSITION_MAP: Map<string, number> = new Map([
  ['r', 1],
  ['o', 2],
  ['y', 3],
  ['g', 4],
  ['b', 5],
  ['v', 6]
]);

function calculateDistance(startPos: string, endPos: string): number {
  if (startPos == endPos) {
    return 6;
  }
  
  const distance = POSITION_MAP.get(endPos)! - POSITION_MAP.get(startPos)!;

  if (distance < 0 ) {
    return distance + 6;
  }

  return distance;
}

// Read input
const programList = await fileToArray('../day2/input.txt');
const programString = programList[0]!;
console.log(programString);


// ALWAYS START AT r
let currPos = 'r';
let totalDistance = 0;

for (let i = 0; i < programString.length; ++i) {
  const destination = programString.at(i)!;
  const distance = calculateDistance(currPos, destination);

  console.log(`Traveling from ${currPos} to ${destination} == ${distance}`);

  totalDistance += distance;
  currPos = destination;
}

console.log(`Total distance: ${totalDistance}`);
