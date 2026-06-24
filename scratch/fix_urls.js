const fs = require('fs');
const glob = require('fs').readdirSync('app', { recursive: true }).filter(f => f.endsWith('.tsx'));
glob.forEach(f => {
    let p = 'app/' + f;
    let text = fs.readFileSync(p, 'utf8');
    text = text.replace(/url\(\'([^\']*)\'\)/g, 'url(\"$1\")');
    fs.writeFileSync(p, text);
});
console.log('Fixed urls');
