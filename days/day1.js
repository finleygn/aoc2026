const text = await Bun.file("../input/day1.txt").text();
const i = text.trim().split("\n").map(Number);

let x,y,z,n,m=new Map
for(let v of i)m.set(v,(m.get(v)||0)+1)
z=[...m].sort((a, b)=>b[1]-a[1]).map(e =>+e[0]),n=z.length;
x=z[0]*z[1]*z[2],y=z[n-3]*z[n-2]*z[n-1];

console.log("1:", x, "2:", y);
