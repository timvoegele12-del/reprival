# RepRival als echte App

Dieser Ordner verpackt die Website (index.html usw. im Hauptordner) mit **Capacitor** zu einer Android- und iPhone-App.
Die Website auf Vercel ist davon nicht betroffen.

## Android (automatisch über GitHub)
1. Auf github.com im Repository oben **Actions** öffnen.
2. Links **„Android-App bauen“** → rechts **Run workflow** → **Run workflow**.
3. Nach ca. 5–8 Minuten unten bei **Artifacts** die Datei **RepRival-Android** herunterladen, entpacken → `app-debug.apk`.
4. Die APK aufs Android-Handy schicken und öffnen (einmalig „Installation aus unbekannten Quellen“ erlauben).

Das ist eine **Test-Version**. Für Google Play braucht es später eine signierte Version (AAB) und ein Entwicklerkonto (einmalig 25 $).

## iPhone
Braucht einen Mac mit **Xcode** (kostenlos im Mac App Store) und für den App Store ein **Apple-Developer-Konto** (99 $/Jahr).
Im Terminal im Ordner `app`:
```
npm install
npm run www
npx cap add ios
npx @capacitor/assets generate --ios --iconBackgroundColor '#0b0d10' --splashBackgroundColor '#0b0d10'
npx cap open ios
```
In Xcode: oben das eigene Team wählen (Signing & Capabilities) → iPhone per Kabel anschließen → ▶ Start.
