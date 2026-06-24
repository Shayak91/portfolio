const fs = require('fs');
const path = require('path');

function htmlToJsx(html) {
    if (!html) return '';
    let jsx = html;
    jsx = jsx.replace(/class=/g, 'className=');
    jsx = jsx.replace(/for=/g, 'htmlFor=');
    jsx = jsx.replace(/<!--[\s\S]*?-->/g, ''); // Remove comments
    
    // Fix self-closing tags
    jsx = jsx.replace(/<(img|hr|br|input|meta|link)([^>]*?)\/?>/gi, '<$1$2 />');
    
    // Escape unescaped braces
    jsx = jsx.replace(/(?<!={)[{](?!\s*[a-zA-Z0-9_]+\s*:|\s*\/\*)/g, '{"{"}');
    jsx = jsx.replace(/(?<!})[}](?!\s*;|\s*,)/g, '{"}"}');
    jsx = jsx.replace(/\{"\{"\}/g, '{"{"}').replace(/\{"\}"\}/g, '{"}"}'); // clean up just in case
    // Actually, simple regex for { and } in text is hard. Let's just fix the specific known issues.
    // Replace standalone { and } inside tags (assuming they are text)
    jsx = jsx.replace(/>([^<]*?)\{([^<]*?)</g, '>$1{"{"}$2<');
    jsx = jsx.replace(/>([^<]*?)\}([^<]*?)</g, '>$1{"}"}$2<');
    jsx = jsx.replace(/>([^<]*?)\{([^<]*?)</g, '>$1{"{"}$2<');
    jsx = jsx.replace(/>([^<]*?)\}([^<]*?)</g, '>$1{"}"}$2<');
    
    // Convert inline styles to React style objects
    jsx = jsx.replace(/style=\"([^\"]*)\"/gi, (match, p1) => {
        const styles = p1.split(';').filter(Boolean).map(s => {
            const parts = s.split(':');
            if(parts.length < 2) return '';
            const k = parts[0];
            const v = parts.slice(1).join(':');
            if(!k||!v) return '';
            const camelK = k.trim().replace(/-([a-z])/g, g => g[1].toUpperCase());
            return `${camelK}: '${v.trim()}'`;
        }).filter(Boolean).join(', ');
        return `style={{${styles}}}`;
    });
    
    // Fix svg attributes
    const attrs = ['stroke-width', 'stroke-linecap', 'stroke-linejoin', 'fill-rule', 'clip-rule', 'clip-path', 'stroke-miterlimit', 'fill-opacity'];
    attrs.forEach(attr => {
        const camel = attr.replace(/-([a-z])/g, g => g[1].toUpperCase());
        jsx = jsx.replace(new RegExp(attr, 'g'), camel);
    });
    
    // Fix reserved JSX words
    jsx = jsx.replace(/xmlns:xlink/g, 'xmlnsXlink');
    jsx = jsx.replace(/xml:space/g, 'xmlSpace');
    
    return jsx;
}

function processFile(file, outputPath, pageName) {
    const html = fs.readFileSync(path.join(__dirname, file), 'utf8');
    
    let mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
    let mainContent = mainMatch ? mainMatch[1] : '';
    
    // For Home page, extract Header and Footer as well
    if (pageName === 'Home') {
        const headerMatch = html.match(/<header[^>]*>([\s\S]*?)<\/header>/i);
        if (headerMatch) {
            let headerCode = htmlToJsx('<header className="fixed top-0 left-0 w-full z-50 bg-surface/60 backdrop-blur-xl border-b border-white/10">' + headerMatch[1] + '</header>');
            // change hrefs to next Link components
            headerCode = headerCode.replace(/<a /g, '<Link ').replace(/<\/a>/g, '</Link>');
            // Update links to use paths instead of hashes (for separate routes)
            headerCode = headerCode.replace(/href=\"#home\"/g, 'href=\"/\"');
            headerCode = headerCode.replace(/href=\"#skills\"/g, 'href=\"/work\"'); // Based on "Work" link mapping
            headerCode = headerCode.replace(/href=\"#projects\"/g, 'href=\"/skills\"'); // Based on "Skills" link mapping
            headerCode = headerCode.replace(/href=\"#contact\"/g, 'href=\"/contact\"');
            headerCode = `import Link from 'next/link';\n\nexport default function Header() {\n  return (\n    ${headerCode}\n  );\n}`;
            fs.mkdirSync(path.join(__dirname, '../app/components'), { recursive: true });
            fs.writeFileSync(path.join(__dirname, '../app/components/Header.tsx'), headerCode);
        }
        
        const footerMatch = html.match(/<footer[^>]*>([\s\S]*?)<\/footer>/i);
        if (footerMatch) {
            let footerCode = htmlToJsx('<footer className="bg-surface-container-lowest border-t border-white/10 pt-20 pb-10 px-margin-mobile">' + footerMatch[1] + '</footer>');
            footerCode = `export default function Footer() {\n  return (\n    ${footerCode}\n  );\n}`;
            fs.mkdirSync(path.join(__dirname, '../app/components'), { recursive: true });
            fs.writeFileSync(path.join(__dirname, '../app/components/Footer.tsx'), footerCode);
        }
    }
    
    const componentCode = htmlToJsx(mainContent);
    
    // We create the page component
    const dir = path.dirname(path.join(__dirname, '../', outputPath));
    fs.mkdirSync(dir, { recursive: true });
    
    let content = `import Header from '@/app/components/Header';\nimport Footer from '@/app/components/Footer';\n\nexport default function ${pageName}() {\n  return (\n    <>\n      <Header />\n      <main className="pt-20">\n        ${componentCode}\n      </main>\n      <Footer />\n    </>\n  );\n}`;
    
    fs.writeFileSync(path.join(__dirname, '../', outputPath), content);
    console.log(`Successfully wrote ${outputPath}`);
}

processFile('home.html', 'app/page.tsx', 'Home');
processFile('about.html', 'app/about/page.tsx', 'About');
processFile('skills.html', 'app/skills/page.tsx', 'Skills');
processFile('work.html', 'app/work/page.tsx', 'Work');
processFile('contact.html', 'app/contact/page.tsx', 'Contact');
