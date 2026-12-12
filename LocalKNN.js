// SPDX-License-Identifier: MIT
// Local weighted nearest-neighbour gaze estimator
function learnNeighbour(rows,points){
 const scale=makeScale(rows);
 const eyes=[0,2].map(i=>[i,i+1,4,5,6,7].filter(j=>j<scale.length));
 return r=>eyes.flatMap(keys=>{
  const near=rows.map((v,i)=>({i,d:keys.reduce((d,k)=>d+(k<4?1:.12)*((v[k]-r[k])/scale[k][1])**2,0)})).sort((a,b)=>a.d-b.d).slice(0,5);
  let x=0,y=0,total=0;
  for(const {i,d} of near){const w=1/(.035+d);total+=w;x+=w*points[i].x;y+=w*points[i].y}
  return [x/total,y/total]
 })
}
