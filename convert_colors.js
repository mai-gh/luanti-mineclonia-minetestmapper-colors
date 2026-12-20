#!/usr/bin/env node

const fs = require('node:fs/promises');

// await fs.writeFile(filePath, data);

//  const raw = await fs.readFile(p);
//  const d = JSON.parse(raw);

(async () => {
  const rawJson = await fs.readFile(`${process.env.HOME}/.minetest/games/mineclonia/mods/ITEMS/mcl_maps/colors.json`);
  const d = JSON.parse(rawJson);

  const a = []
  for (let [k, v] of Object.entries(d)) {
    if (Array.isArray(v[0])) {
      v = v[0];
    }
    a.push(`${k} ${v[0]} ${v[1]} ${v[2]}`);
    //console.log(`${k} ${v[0]} ${v[1]} ${v[2]}`);
  }

  //console.log(a.join('\n'));
  await fs.writeFile('./mineclonia_colors.txt', a.join('\n'));

})()
