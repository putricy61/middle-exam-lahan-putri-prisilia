const {kondisi} = require('./kumpul/cuaca')
const {totalPetakSubur} = require('./kumpul/lahan')
let totalTanam = 0;

if (kondisi) {
  totalTanam = totalPetakSubur;
}

console.log("Total petak subur:", totalPetakSubur);
console.log("Total petak yang ditanami:", totalTanam);
