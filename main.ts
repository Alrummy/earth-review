const fs = require('node:fs');
const path = require('node:path');
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true });
// A one-star review of the afterlife's climate-control management.
fs.writeFileSync(path.join(outDir, 'entry.txt'), 'One star. Great views, terrible management. The locals keep setting the thermostat to extinction. Would not reincarnate here.\n', 'utf8');
