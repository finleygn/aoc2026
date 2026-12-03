let text = await Bun.file("./input/day3.txt").text();
let z = text.trim().split("\n").map(r => r.split("").map(v => v === '#'));
let d = z.length;

// my best work
let p1=0,p2=0,i=0,j=0,s=1,v=-1;for(i=0;i<d;i++)for(j=0;j<d;j++)for(s=1;s<Math.min(d-i,d-j);s++) {
  if(z[j][i]+z[j+1][i]+z[j][i+1]+z[j+1][i+1]==4){p1++;p2+=1*(s==1)};
  if(i&& j)for(v=-1;v<s;v++)if(z[j-1][i+v]+z[j+s][i+(s-1)-v]+z[j+(s-1)-v][i-1]+z[j+v][i+s]==4)p2++;
}

console.log("p1:", p1, "p2:", p2)
