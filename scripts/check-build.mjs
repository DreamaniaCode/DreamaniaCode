import {existsSync,readFileSync} from 'node:fs';
for (const path of ['dist/index.html','dist/en/index.html','dist/ar/index.html','dist/style.css','dist/script.js','dist/i18n.js']) {
 if (!existsSync(path)) throw new Error(`Missing deployment asset: ${path}`);
}
for (const [path,lang] of [['dist/index.html','fr'],['dist/en/index.html','en'],['dist/ar/index.html','ar']]) {
 const source=readFileSync(path,'utf8');
 if (!source.includes(`lang="${lang}"`) || !source.includes('WApp Manager Pro')) throw new Error(`Invalid page: ${path}`);
}
console.log('Static deployment ready: French, English, Arabic and WApp Manager Pro.');
