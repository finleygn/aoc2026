const text = await Bun.file("./input/day2.txt").text();
const program = [...text.trim()].map(c => "roygbv".indexOf(c));

const mod = (n, m) => ((n % m) + m) % m;
const dists = [6, 1, 2, 3, 4, 5]

function getDistance(p) {
  let current = 0
  let total = 0;
  for (const step of p) {
    total += dists[mod(-current + step, dists.length)]
    current = step;
  }
  return total
}

console.log(getDistance(program));
console.log(getDistance(program.sort((a, b) => dists[b] - dists[a])));
