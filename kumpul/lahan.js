const lahan =[
    ["subur", "kering", "subur", "subur"],
    ["tandus", "kering", "kering", "subur"],
    ["subur", "subur", "subur", "kering"],
    ["kering", "kering", "kering", "kering"],
]

let totalSubur = 0;
for (let i=0; i<lahan.length; i++){
  let baris = lahan[i]
  let subur = 0
  for (let j=0; j<lahan[i].length; j++){
    if (baris[j] === "subur"){
      subur++
    }
  }
  let persenSubur = (subur/baris.length) * 100
  if (persenSubur < 50){
    for (let k=0; k<baris.length; k++){
      baris[k]="kering"
    }
  }
}
  for (let i=0; i<lahan.length; i++){
    for (let j=0; j<lahan[i].length; j++){
      if (lahan[i][j] === "subur"){
        totalSubur++
      }
    }
  }

let totalPetakSubur = totalSubur;
module.exports = {lahan, totalPetakSubur}