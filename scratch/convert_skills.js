const fs = require('fs');

function htmlToJsx(html) {
    if (!html) return '';
    let jsx = html;
    jsx = jsx.replace(/class=/g, 'className=');
    jsx = jsx.replace(/for=/g, 'htmlFor=');
    jsx = jsx.replace(/<!--[\s\S]*?-->/g, ''); 
    jsx = jsx.replace(/<(img|hr|br|input|meta|link)([^>]*?)\/?>/gi, '<$1$2 />');
    jsx = jsx.replace(/(?<!={)[{](?!\s*[a-zA-Z0-9_]+\s*:|\s*\/\*)/g, '{"{"}');
    jsx = jsx.replace(/(?<!})[}](?!\s*;|\s*,)/g, '{"}"}');
    jsx = jsx.replace(/style="([^"]*)"/gi, (match, p1) => {
        const styles = p1.split(';').filter(Boolean).map(s => {
            const parts = s.split(':');
            if(parts.length < 2) return '';
            const k = parts[0];
            const v = parts.slice(1).join(':');
            if(!k||!v) return '';
            const camelK = k.trim().replace(/-([a-z])/g, g => g[1].toUpperCase());
            return `${camelK}: '${v.trim()}'`;
        }).filter(Boolean).join(', ');
        return `style={{ ${styles} }}`;
    });
    
    // Fix specific hardcoded issues in skills
    jsx = jsx.replace(/xmlns:xlink/g, 'xmlnsXlink');
    jsx = jsx.replace(/xml:space/g, 'xmlSpace');
    // Fix standalone & inside html text 
    jsx = jsx.replace(/&/g, '&amp;');
    return jsx;
}

const html = fs.readFileSync('s:/portfolio/scratch/skills.html', 'utf8');
const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
let bodyContent = bodyMatch ? bodyMatch[1] : '';

// Remove nav and footer
bodyContent = bodyContent.replace(/<nav[^>]*>[\s\S]*?<\/nav>/gi, '');
bodyContent = bodyContent.replace(/<footer[^>]*>[\s\S]*?<\/footer>/gi, '');
bodyContent = bodyContent.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '');

const componentCode = htmlToJsx(bodyContent);

let content = `import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';

export default function Skills() {
  return (
    <>
      <Header />
      <main className="pt-20">
        ${componentCode}
      </main>
      <Footer />
    </>
  );
}`;

fs.writeFileSync('s:/portfolio/app/skills/page.tsx', content);
console.log('Done!');
