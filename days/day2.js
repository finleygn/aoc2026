const text = await Bun.file("./input/day2.txt").text();
const pg = [...text.trim()].map(c => "roygbv".indexOf(c));

let m=(a,b)=>((a%b)+b)%b,
  d=[6,1,2,3,4,5],
  r=(p)=>{let t=0,c=0;for(let s of p){t+=d[mod(-c+s,6)];c=s;}return t}

console.log("1:",r(pg),"2:",r(pg.sort((a, b) => d[b] - d[a])));
