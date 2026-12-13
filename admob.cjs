const fs = require("node:fs");
const path = require("node:path");
const manifest = path.join(__dirname, "android/app/src/main/AndroidManifest.xml");
const units = path.join(__dirname, "src/Game/Ads/units.js");
const [app, interstitial, rewarded] = process.argv.slice(2);
const match = /^ca-app-pub-(\d{16})~\d{10}$/.exec(app || "");
const valid = id => /^ca-app-pub-\d{16}\/\d{10}$/.test(id) && id.startsWith("ca-app-pub-" + match[1] + "/");
if (!match || match[1] === "3940256099942544" || !valid(interstitial) || !valid(rewarded) || interstitial === rewarded)
  throw Error("Podaj kolejno ID aplikacji, pełnoekranowe i nagradzane z jednego konta AdMob.");
const xml = fs.readFileSync(manifest, "utf8");
const old = fs.readFileSync(units, "utf8");
const key = "com.google.android.gms.ads.APPLICATION_ID";
const tags = (xml.match(/<meta-data\b[^>]*>/g) || []).filter(t => t.includes(key));
if (tags.length > 1 || !xml.includes("</application>") || (tags.length && !/android:value="ca-app-pub-\d{16}~\d{10}"/.test(tags[0])))
  throw Error("Niestandardowy manifest. Sprawdź android:value lub plik strings.xml.");
const updated = tags.length ? xml.replace(tags[0],tags[0].replace(/ca-app-pub-\d{16}~\d{10}/,app)) :
  xml.replace("</application>",'<meta-data android:name="'+key+'" android:value="'+app+'" />\n    </application>');
const backup = path.join(__dirname, "backup-admob-"+Date.now());
fs.mkdirSync(backup);
fs.writeFileSync(path.join(backup,"AndroidManifest.xml"),xml);
fs.writeFileSync(path.join(backup,"units.js"),old);
try {
  fs.writeFileSync(manifest, updated);
  fs.writeFileSync(units, "export const liveUnits = "+JSON.stringify({interstitial,rewarded},null,2)+";\n");
} catch(e) {fs.writeFileSync(manifest,xml);fs.writeFileSync(units,old);throw e}
console.log("Ustawiono identyfikatory do wydania na Androida. Kopia: "+backup);
