cd /home/user/kidpage && npx esbuild src/kid.js --bundle --minify --format=iife --target=es2020 --outfile=public/kid.js 2>&1 | grep -E "kb|rror"
V=$(cat public/kid.js public/kid.css | sha256sum | cut -c1-8)
sed -i -E "s/kid\.js(\?v=[a-z0-9]+)?\"/kid.js?v=$V\"/; s/kid\.css(\?v=[a-z0-9]+)?\"/kid.css?v=$V\"/" public/index.html
