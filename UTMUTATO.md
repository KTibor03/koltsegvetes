# Napi költségvetés: beüzemelés

Kell hozzá egy Google-fiók (Firebase) és a GitHub-fiókod. Programot nem kell telepíteni, bankkártya sem kell.
A Firebase és a GitHub menüi időnként változnak, egy-egy gomb neve kicsit eltérhet.

## 1. Firebase-projekt
1. Nyisd meg: https://console.firebase.google.com
2. Hozz létre egy új projektet, például `koltsegvetes` néven. A Google Analytics nem kell.
3. Maradj az ingyenes **Spark** csomagon.

## 2. Bejelentkezés (Authentication)
1. Nyisd meg az **Authentication** részt, és indítsd el (**Get started**).
2. A **Sign-in method** fülön kapcsold be az **Email/Password** módot. Az alatta lévő e-mail-linkes mód nem kell.
3. A **Users** fülön az **Add user** gombbal vedd fel magad: a saját e-mail-címed és egy erős, máshol nem használt jelszó.
4. Ajánlott: a **Settings > User actions** résznél vedd ki a pipát az **Enable create (sign-up)** elől. Így más nem tud fiókot létrehozni a projektedben.

## 3. Adatbázis (Firestore)
1. Nyisd meg a **Firestore Database** részt, majd **Create database**.
2. Kiadás: **Standard**. Hely: egy európai, például `eur3`. Ezt később nem lehet módosítani.
3. Válaszd a **production mode** lehetőséget.
4. A **Rules** fülön töröld ki, ami ott van, másold be a `firestore.rules` fájl teljes tartalmát, aztán **Publish**.

Ettől mindenki csak a saját bejelentkezésével éri el a saját adatait. Ezt a lépést ne hagyd ki.

## 4. A projekt adatainak beírása
1. A fogaskeréknél: **Project settings > General > Your apps**, majd a **</>** (Web) ikon.
2. Adj neki egy nevet, és regisztráld. A Hosting nem kell.
3. Megjelenik egy `firebaseConfig = { ... }` rész. Az értékeit írd be a `firebase-config.js` fájlba az `IDE_MASOLD` szövegek helyére (Jegyzettömb is jó), és mentsd el.

Ezek az értékek nyilvánosak lehetnek. **A jelszavadat viszont ne írd bele egyik fájlba se.**

## 5. Feltöltés GitHubra
1. Hozz létre egy új, **Public** repót `koltsegvetes` néven. (Ingyenes csomagban a GitHub Pages nyilvános repót kér.)
2. **Add file > Upload files**, és húzd be a mappa **tartalmát**, ne magát a mappát. Aztán **Commit changes**.
3. **Settings > Pages**: a Source legyen **Deploy from a branch**, a branch **main**, a mappa **/ (root)**, majd **Save**.
4. Pár perc múlva itt lesz az oldal: `https://FELHASZNALONEV.github.io/koltsegvetes/`

A kód nyilvános, a költéseid nem: azok a Firestore-ban vannak, a bejelentkezésed mögött.

## 6. Laptop és telefon
1. Nyisd meg a címet mindkét eszközön, és lépj be ugyanazzal az e-maillel és jelszóval.
2. Telefonon tedd ki ikonként. Android, Chrome: menü > **Hozzáadás a kezdőképernyőhöz**. iPhone, Safari: Megosztás > **Főképernyőhöz adás**.

## A Claude-os változat adatainak áthozása
1. Ott: **Keret > Letöltés Excelhez (CSV)**.
2. Itt: **Keret > Korábban letöltött CSV betöltése**. Ha kétszer töltöd be, akkor sem duplázódik.
3. A havi keretet, a limiteket és az egyenlegeket a CSV nem tartalmazza. Ezeket a betöltés **után** írd be.

## Ha valami nem megy
- **„Még nincs beállítva”**: maradt `IDE_MASOLD` a `firebase-config.js` fájlban.
- **„Az adatbázis nem engedi a hozzáférést”**: a 3. lépés 4. pontja kimaradt.
- **„Nincs kapcsolat”**, pedig van internet: nézd meg a `projectId` értékét, és hogy létrejött-e a Firestore-adatbázis.
- Internet nélkül is rögzíthetsz tételt, ha már beléptél. Később magától szinkronizálódik.

## Fájlok
`index.html` az alkalmazás, `firebase-config.js` a beállításaid, `sync.js` a Firebase-kapcsolat összecsomagolva (a forrása: `sync.forras.mjs`), `sw.js` a netkapcsolat nélküli működés, `firestore.rules` a hozzáférési szabály.
