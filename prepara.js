// Uso: node prepara.js web  (prima di cap add)  |  node prepara.js android  (dopo)
const fs = require('fs');
const fail = m => { console.error('ERRORE: ' + m); process.exit(1); };
if (process.argv[2] === 'web') {
  fs.mkdirSync('www', { recursive: true });
  let html = fs.readFileSync('index.html', 'utf8');
  const cdn = /https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/three\.js\/r128\/three\.min\.js/;
  if (!cdn.test(html)) fail('riferimento a Three.js non trovato');
  html = html.replace(cdn, 'three.min.js');
  const tag = '<script src="native.js"></script>';
  html = html.includes('</body>') ? html.replace('</body>', tag + '\n</body>') : html + tag;
  if (/(src|href)=["']https?:/.test(html)) fail('il gioco usa ancora risorse online');
  fs.writeFileSync('www/index.html', html);
  for (const [, f] of html.matchAll(/(?:src|href)="([\w.-]+\.(?:js|css))"/g))
    if (f !== 'three.min.js') fs.copyFileSync(f, 'www/' + f);
  fs.copyFileSync('node_modules/three/build/three.min.js', 'www/three.min.js');
} else {
  const m = 'android/app/src/main/AndroidManifest.xml';
  let x = fs.readFileSync(m, 'utf8');
  if (!x.includes('<activity')) fail('manifest inatteso');
  x = x.replace('<activity', '<activity android:screenOrientation="sensorLandscape"');
  fs.writeFileSync(m, x);
  fs.copyFileSync('MainActivity.java', 'android/app/src/main/java/com/egoduel/app/MainActivity.java');
  if (!fs.existsSync('firma.keystore')) fail('manca la chiave di firma');
  fs.appendFileSync('android/app/build.gradle', `
android {
    signingConfigs { debug {
        storeFile file("\${rootDir}/../firma.keystore")
        storePassword 'android'
        keyAlias 'androiddebugkey'
        keyPassword 'android'
    } }
    defaultConfig { versionCode((System.getenv('GITHUB_RUN_NUMBER') ?: '1') as int) }
}
`);
}
