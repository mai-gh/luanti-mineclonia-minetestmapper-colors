![map](map.png)

make https://github.com/luanti-org/minetestmapper work with mineclonia!

```
git clone https://github.com/luanti-org/minetestmapper
cd minetestmapper

  ... follow minetestmapper build instructions ...

wget https://raw.githubusercontent.com/mai-gh/luanti-mineclonia-minetestmapper-colors/refs/heads/main/convert_colors.js
./minetestmapper -i ~/.minetest/worlds/world_name -o /tmp/map.png --colors ./mineclonia_colors.txt && feh /tmp/map.png

  ... ... ...

WORLD MAP!
```


I also included the file i generated if you dont want to run this script, but its tied to mineclonia v0.124.1 so if you use a different version, YMMV



(this is basically a remake of https://codeberg.org/mineclonia/make_colorstxt but as a standalone script and not a luanti mod. it didnt work for me)
