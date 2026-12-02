# Gépkezelői Vizsgagyakorló – 57 tétel

Offline is működő, külső függőségektől mentes tanuló- és vizsgagyakorló webalkalmazás a gépkezelői hatósági vizsgához, kiegészítve nyomtatható Markdown jegyzetekkel.

## Mit tartalmaz a csomag?

- **57 kidolgozott szóbeli tétel** 4 vizsgamodulban:
  - **A – ÁMVEÜV** (22 tétel): Általános munkavédelmi és elsősegély-nyújtási ismeretek
  - **B – ÁÜTIV** (21 tétel): Általános üzemeltetési és technológiai ismeretek
  - **3312 – SZGI3312** (8 tétel): Gyalogkíséretű targonca
  - **4361 – SZGI4361** (6 tétel): Híddaru, futódaru
- **180+ feleletválasztós kvízkérdés** azonnali visszajelzéssel, magyarázattal, modulonkénti eredménnyel és a korábban elrontott kérdések célzott ismétlésével.
- **3 gyakorlási nézet** az alkalmazásban:
  - **Szóbeli tételek:** kulcspontok és részletes kidolgozás fokozatos felfedése, önértékelés (`Tudom` / `Részben` / `Nem tudom`), gyenge tételek szűrése, próbavizsga húzás és billentyűparancsok (`Szóköz`, `R`, `1`/`2`/`3`, `←`/`→`).
  - **Feleletválasztós kvíz:** választható kérdésszám (10, 20 vagy összes), kevert válaszlehetőségek, elrontottak újrapróbálása.
  - **Tananyag (Olvasó):** ékezetfüggetlen teljes szöveges keresés, nyitható/csukható tételek és nyomtatható elrendezés.
- **Nyomtatható Markdown jegyzetek** a `kidolgozott-tetelek/` mappában.

## Helyi használat (telepítés nélkül)

Nincs szükség Pythonra, Node.js-re vagy webszerverre.

1. Nyisd meg a projekt mappáját.
2. Kattints duplán az `index.html` fájlra (vagy húzd be bármely modern böngészőbe: Chrome, Edge, Firefox, Safari).
3. A haladásod és az elrontott kvízkérdéseid automatikusan a böngésződ helyi tárhelyébe (`localStorage`) mentődnek.

## Megosztás GitHub Pages segítségével

1. **Töltsd fel a repót GitHubra:** hozz létre egy új GitHub repository-t, és töltsd fel (`git push`) a projekt teljes tartalmát a `main` ágra (ügyelve arra, hogy az `index.html`, a `css/` és a `js/` mappák a gyökérben legyenek).
2. **Nyisd meg a Pages beállításokat:** a GitHub repository oldalán válaszd a **Settings** → **Pages** menüpontot.
3. **Kapcsold be a közzétételt:** a *Build and deployment* résznél a **Source** maradjon **Deploy from a branch**, a **Branch** legyen `main`, a mappa pedig `/ (root)`, majd kattints a **Save** gombra. Pár perc múlva az alkalmazás elérhető lesz a GitHub Pages URL-en.

## Nyomtatható kidolgozott tételek (Markdown)

- [A – ÁMVEÜV (22 tétel)](kidolgozott-tetelek/A-AMVEUV.md)
- [B – ÁÜTIV (21 tétel)](kidolgozott-tetelek/B-AUTIV.md)
- [3312 – Gyalogkíséretű targonca (8 tétel)](kidolgozott-tetelek/3312-gyalogkiseretu-targonca.md)
- [4361 – Híddaru, futódaru (6 tétel)](kidolgozott-tetelek/4361-hiddaru-futodaru.md)
