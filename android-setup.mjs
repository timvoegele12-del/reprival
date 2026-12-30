// Stellt das Android-Projekt ein (läuft automatisch beim Bau): Version, Symbol für Mitteilungen, Hochformat
import fs from 'node:fs';
const v=JSON.parse(fs.readFileSync('package.json','utf8')).version,build=Number(process.argv[2]||1);
const G='android/app/build.gradle';let g=fs.readFileSync(G,'utf8');
const sub=(s,re,t,n)=>{if(!re.test(s))throw new Error('Nicht gefunden: '+n);return s.replace(re,t)};
g=sub(g,/versionCode \d+/,`versionCode ${build}`,'versionCode');g=sub(g,/versionName "[^"]*"/,`versionName "${v}"`,'versionName');fs.writeFileSync(G,g);
const D='android/app/src/main/res/drawable';fs.mkdirSync(D,{recursive:true});
fs.writeFileSync(D+'/ic_stat_repkrone.xml',`<?xml version="1.0" encoding="utf-8"?>
<vector xmlns:android="http://schemas.android.com/apk/res/android" android:width="24dp" android:height="24dp" android:viewportWidth="100" android:viewportHeight="100">
    <path android:fillColor="#FFFFFFFF" android:fillType="evenOdd" android:pathData="M37,38Q37,12 50,12Q63,12 63,38L57,38Q57,20 50,20Q43,20 43,38ZM50,34A27,27 0,1 1,50 88A27,27 0,1 1,50 34ZM40,48L40,74L47,74L47,66L50,66L56,74L64,74L57,65Q62,62 62,57Q62,48 53,48ZM47,54L52,54Q55,54 55,57Q55,60 52,60L47,60Z"/>
</vector>
`);
const M='android/app/src/main/AndroidManifest.xml';let m=fs.readFileSync(M,'utf8');
if(!m.includes('default_notification_icon')){m=sub(m,/(\s*)<activity\b/,`$1<meta-data android:name="com.google.firebase.messaging.default_notification_icon" android:resource="@drawable/ic_stat_repkrone" />$1<meta-data android:name="com.google.firebase.messaging.default_notification_channel_id" android:value="repkrone" />$1<activity`,'activity');
  m=sub(m,/android:name="\.MainActivity"/,'android:name=".MainActivity"\n            android:screenOrientation="portrait"','MainActivity')}
fs.writeFileSync(M,m);
if(fs.existsSync('android/app/google-services.json')){const s=JSON.parse(fs.readFileSync('android/app/google-services.json','utf8')),id=JSON.parse(fs.readFileSync('capacitor.config.json','utf8')).appId;
  if(!(s.client||[]).some(c=>c.client_info?.android_client_info?.package_name===id))throw new Error('google-services.json gehört nicht zu '+id+'. In Firebase die Android-App mit genau diesem Paketnamen anlegen.');
  fs.appendFileSync('www/config.js','\nwindow.RR_CONFIG.fcm=true;\n');console.log('Push über Firebase: an')}else console.log('Push über Firebase: aus (keine google-services.json)');
console.log('Android-Projekt eingestellt: Version',v,'Code',build);
