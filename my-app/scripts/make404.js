// After `react-scripts build`, copy the BUILT index.html (asset URLs already
// resolved) to 404.html so GitHub Pages serves the SPA on deep links.
// public/404.html is NOT processed by CRA, so it must be created here instead.
const fs = require('fs');
fs.copyFileSync('build/index.html', 'build/404.html');
console.log('build/404.html generated from build/index.html');
