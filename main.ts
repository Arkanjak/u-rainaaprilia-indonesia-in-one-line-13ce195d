const line = "Come to Indonesia: 17,000 emerald islands where dawn breaks over volcanoes, coral gardens glow beneath turquoise seas, rendang perfumes the air, and every smile feels like home — book the flight, find your wonder.";
if (line.length > 280) {
  throw new Error(`Line too long: ${line.length} characters`);
}
console.log(line);
