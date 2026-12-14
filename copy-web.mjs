// Kopiert die Website-Dateien aus dem Hauptordner nach app/www (das ist der Inhalt der App)
import fs from 'node:fs';import path from 'node:path';
const src=path.resolve('..'),dst=path.resolve('www');
fs.rmSync(dst,{recursive:true,force:true});fs.mkdirSync(dst,{recursive:true});
const ok=/\.(html|js|webmanifest|png|woff2?|txt|svg|json)$/i;
for(const f of fs.readdirSync(src)){if(!ok.test(f)||f==='package.json')continue;const p=path.join(src,f);if(fs.statSync(p).isFile())fs.copyFileSync(p,path.join(dst,f))}
fs.mkdirSync('assets',{recursive:true});fs.copyFileSync(path.join(src,'icon-512.png'),'assets/logo.png');
console.log('Web-Dateien kopiert:',fs.readdirSync(dst).join(', '));
