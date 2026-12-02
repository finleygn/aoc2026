let a = [...(await Bun.file("./input/day2.txt").text()).trim()].map(c => "roygbv".indexOf(c));
let m=(a,b)=>((a%b)+b)%b,
  d=[6,1,2,3,4,5],
  r=(p)=>{let t=0,c=0;for(let s of p){t+=d[m(-c+s,6)];c=s;}return t}
console.log("1:",r(a),"2:",r(a.sort((a,b)=>d[b]-d[a])));
