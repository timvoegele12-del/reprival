// Stellt das iPhone-Projekt ein (läuft automatisch beim Bau): Texte, Hochformat, nur iPhone, Version, Datenschutz-Datei
import fs from 'node:fs';
const v=JSON.parse(fs.readFileSync('package.json','utf8')).version,build=String(process.argv[2]||'1');
const one=(s,a,b,n)=>{if(!s.includes(a))throw new Error('Nicht gefunden: '+n);return s.replaceAll(a,b)};
const P='ios/App/App/Info.plist';let s=fs.readFileSync(P,'utf8');
s=one(s,'<key>CFBundleDevelopmentRegion</key>\n\t<string>en</string>','<key>CFBundleDevelopmentRegion</key>\n\t<string>de</string>\n\t<key>CFBundleLocalizations</key>\n\t<array>\n\t\t<string>de</string>\n\t\t<string>en</string>\n\t</array>\n\t<key>ITSAppUsesNonExemptEncryption</key>\n\t<false/>\n\t<key>NSPhotoLibraryAddUsageDescription</key>\n\t<string>Damit du deine Rang-Karten und Trainingsbilder in deinen Fotos speichern kannst.</string>','Region');
s=one(s,'<string>armv7</string>','<string>arm64</string>','Gerät');
s=s.replace(/(<key>UISupportedInterfaceOrientations<\/key>\s*<array>)[\s\S]*?(<\/array>)/,'$1\n\t\t<string>UIInterfaceOrientationPortrait</string>\n\t$2');
fs.writeFileSync(P,s);
fs.writeFileSync('ios/App/App/PrivacyInfo.xcprivacy',`<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
	<key>NSPrivacyTracking</key>
	<false/>
	<key>NSPrivacyAccessedAPITypes</key>
	<array>
		<dict>
			<key>NSPrivacyAccessedAPIType</key>
			<string>NSPrivacyAccessedAPICategoryFileTimestamp</string>
			<key>NSPrivacyAccessedAPITypeReasons</key>
			<array>
				<string>C617.1</string>
			</array>
		</dict>
	</array>
</dict>
</plist>
`);
const X='ios/App/App.xcodeproj/project.pbxproj';let x=fs.readFileSync(X,'utf8');
if(!x.includes('PrivacyInfo.xcprivacy')){const A='A1B2C3D4E5F60718293A4B01',B='A1B2C3D4E5F60718293A4B02';
  const add=(re,t,n)=>{if(!re.test(x))throw new Error('Nicht gefunden: '+n);x=x.replace(re,m=>m+'\n'+t)};
  add(/.*\/\* Assets\.xcassets in Resources \*\/ = \{isa.*/,`\t\t${A} /* PrivacyInfo.xcprivacy in Resources */ = {isa = PBXBuildFile; fileRef = ${B} /* PrivacyInfo.xcprivacy */; };`,'BuildFile');
  add(/.*\/\* Assets\.xcassets \*\/ = \{isa = PBXFileReference.*/,`\t\t${B} /* PrivacyInfo.xcprivacy */ = {isa = PBXFileReference; lastKnownFileType = text.xml; path = PrivacyInfo.xcprivacy; sourceTree = "<group>"; };`,'FileRef');
  add(/^\t+\w+ \/\* Assets\.xcassets \*\/,$/m,`\t\t\t\t${B} /* PrivacyInfo.xcprivacy */,`,'Gruppe');
  add(/^\t+\w+ \/\* Assets\.xcassets in Resources \*\/,$/m,`\t\t\t\t${A} /* PrivacyInfo.xcprivacy in Resources */,`,'Resources')}
x=one(x,'MARKETING_VERSION = 1.0;',`MARKETING_VERSION = ${v};`,'Version');
x=one(x,'CURRENT_PROJECT_VERSION = 1;',`CURRENT_PROJECT_VERSION = ${build};`,'Build');
x=one(x,'TARGETED_DEVICE_FAMILY = "1,2";','TARGETED_DEVICE_FAMILY = 1;','iPhone');
fs.writeFileSync(X,x);console.log('iPhone-Projekt eingestellt: Version',v,'Build',build);
