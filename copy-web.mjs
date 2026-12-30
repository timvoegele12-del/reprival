// Kopiert die Website-Dateien aus dem Hauptordner nach app/www (das ist der Inhalt der App)
// und die Logo-Dateien nach app/assets (daraus werden App-Icon und Startbild erzeugt).
import fs from 'node:fs';import path from 'node:path';
const src=path.resolve('..'),dst=path.resolve('www');
fs.rmSync(dst,{recursive:true,force:true});fs.mkdirSync(dst,{recursive:true});
const skip=new Set(['package.json','package-lock.json','capacitor.config.json','icon-1024.png','icon-foreground.png','icon-background.png','splash.png']);
const ok=/\.(html|js|webmanifest|png|woff2?|txt|svg|json)$/i;
for(const f of fs.readdirSync(src)){if(!ok.test(f)||skip.has(f)||/-sql\.txt$|-workflow\.txt$|-code\.txt$/.test(f))continue;const p=path.join(src,f);if(fs.statSync(p).isFile())fs.copyFileSync(p,path.join(dst,f))}
fs.rmSync('assets',{recursive:true,force:true});fs.mkdirSync('assets',{recursive:true});
const has=f=>fs.existsSync(path.join(src,f));
if(has('icon-1024.png')&&has('icon-foreground.png')&&has('icon-background.png')){
  fs.copyFileSync(path.join(src,'icon-1024.png'),'assets/icon-only.png');
  fs.copyFileSync(path.join(src,'icon-foreground.png'),'assets/icon-foreground.png');
  fs.copyFileSync(path.join(src,'icon-background.png'),'assets/icon-background.png');
  if(has('splash.png')){fs.copyFileSync(path.join(src,'splash.png'),'assets/splash.png');fs.copyFileSync(path.join(src,'splash.png'),'assets/splash-dark.png')}
  console.log('App-Icon: eigenes Logo (icon-1024/foreground/background)');
}else{fs.copyFileSync(path.join(src,'icon-512.png'),'assets/logo.png');console.log('App-Icon: icon-512.png')}
console.log('Web-Dateien kopiert:',fs.readdirSync(dst).join(', '));
