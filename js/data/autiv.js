(function () {
  "use strict";

  window.VIZSGA_DATA.registerModule({
    id: "B",
    shortName: "ÁÜTIV",
    name: "Általános üzemeltetési és technológiai ismeretek",
    topics: [
      {
        id: "B-01",
        number: 1,
        title: "A munkagép információs anyagai, dokumentációs előírások és a gépkezelő teendői",
        subQuestions: [
          "Sorolja fel, milyen információs anyagok állnak a gépkezelő rendelkezésére a munkagépével kapcsolatban!",
          "Milyen előírások vonatkoznak ezekre a dokumentációkra?",
          "Mi a teendője a gépkezelőnek ezekkel kapcsolatban?",
        ],
        keyPoints: [
          "A munkagéphez tartozó legfontosabb információs anyagok a gépkönyv, a kezelési utasítás, a karbantartási utasítás és a gépnapló (emelőgépnél emelőgépnapló).",
          "A gépkönyvet (kezelési utasítást) a gépkezelő részére át kell adni, és az adott ország nyelvén mindig a gépnél kell tartani az azonnali tájékozódáshoz.",
          "A gépnaplót minden műszak megkezdése előtt (helyi rendelkezés szerint a végén és átadás-átvételkor is) naprakészen kell vezetni; a gépkezelő aláírása jognyilatkozat.",
          "A műszakos vizsgálat eredményét be kell írni: hibátlan állapotnál „műszakos vizsgálatot elvégeztem, a berendezés üzemképes”, biztonsági hiba esetén „berendezés üzemképtelen”.",
          "Hibás biztonsági berendezésekkel a gépet üzemeltetni TILOS; csak szakszerelői javítás és annak naplóba történő rögzítése után használható újra.",
          "A gépnaplóba bejegyzésre jogosultak: vizsgázott, megbízott gépkezelő, ellenőrzésre jogosult személyek, emelőgép-ügyintéző, gépvizsgálatot végző személy, szakszerviz/karbantartó.",
        ],
        sections: [
          {
            heading: "A munkagép információs anyagai és a gépkönyv tartalma",
            paragraphs: [
              "A munkagép biztonságos és szakszerű üzemeltetéséhez a gépkezelő rendelkezésére álló fő dokumentációk: gépkönyv, kezelési utasítás, karbantartási utasítás és gépnapló (emelőgépeknél emelőgépnapló).",
            ],
            bullets: [
              "Gépkönyvvel szembeni követelmények: a gépkezelő részére át kell adni, mindig a munkagép mellett kell tartani (emelőgépnél a kezelési utasítást és a naplót az adott ország nyelvén a gépnél, a gépkönyvet és karbantartási utasítást az emelőgép-ügyintézőnél is kezelik), és a kezelő köteles az előírásokat elsajátítani és betartani.",
              "A gépkönyv tartalma: a gép műszaki adatai; kezelési útmutató; a kezelőszervek, műszerek és visszajelzők használata; napi ápolási és ellenőrzési feladatok.",
              "További gépkönyvi elemek: javítási és karbantartási tudnivalók; karbantartási ütemterv; ajánlott üzemanyagok és egyéb folyadékok típusa, tulajdonságai és csereperiódusa; különleges üzemeltetési feltételek és óvintézkedések.",
            ],
          },
          {
            heading: "Az emelőgépnapló / gépnapló tartalma és a bejegyzésre jogosultak",
            paragraphs: [
              "Az emelőgépnapló (gépnapló) szakszerű vezetése tájékoztat a gép műszaki állapotáról és minden biztonságot érintő beavatkozásról. Naprakészen kell vezetni és a berendezésnél kell elhelyezni.",
            ],
            bullets: [
              "Kötelező azonosító és eseményadatok: üzemeltető, gép típusa, gyári száma; műszakos vizsgálatok (műszakkezdés, átadás-átvétel, műszak vége); javítások; egyéb ellenőrző felülvizsgálatok (a vizsgálatot végző, vezető, ellenőrző, javító személy megjelölésével).",
              "Naplóoszlopok felépítése: dátum és műszak; esemény leírása; a gépkezelő (emelőgép-vezető) aláírása; a bejegyzést tudomásul vevő felelős vezető keltezése és aláírása.",
              "Bejegyzésre jogosultak köre: vizsgázott, a gép kezelésével megbízott gépkezelő; ellenőrzésre jogosult személyek; emelőgép-ügyintéző; gépvizsgálatot végző személy; szakszerviz és karbantartó.",
            ],
          },
          {
            heading: "A gépkezelő dokumentációs teendői és a hibák rögzítése",
            bullets: [
              "Használat előtti kötelezettség: a gépkezelő a munkavégzés előtt köteles megismerni a gépkönyvet, a kezelési és karbantartási utasítást, és az azokban foglaltak szerint eljárni.",
              "Műszak előtti naplókitöltés: minden munkakezdés előtt (helyi szabályozás szerint műszak végén is) be kell írni a dátumot (esetleg műszakot), az üzemóraállást, a műszakos vizsgálat eredményét, az észlelt hibákat, rendellenességeket, és aláírással kell hitelesíteni.",
              "Jognyilatkozat tartalma: megfelelő állapotnál „műszakos vizsgálatot elvégeztem, a berendezés üzemképes”; a biztonsági berendezések hibája esetén a hiba leírásával együtt „berendezés üzemképtelen” minősítés kerül be.",
              "Üzemeltetési tilalom és újraindítás: hibás biztonsági berendezéssel dolgozni TILOS! A hibát a felelős vezető aláírásával tudomásul veszi, a gépet szakszerelővel kell megjavíttatni, majd a karbantartó vagy üzemeltető bejegyzése (üzemképesség igazolása) után szabad újra üzemeltetni.",
            ],
          },
        ],
        quiz: [
          {
            id: "B-01-q1",
            question: "Mikor kell kötelezően kitölteni a gépnaplót (emelőgépnaplót)?",
            options: [
              "Minden műszak megkezdése előtt (és helyi rendelkezés szerint a végén, illetve átadás-átvételkor is)",
              "Csak akkor, ha a gép meghibásodik",
              "Hetente egyszer, a pénteki műszak végén",
              "Kizárólag az időszakos felülvizsgálatok alkalmával",
            ],
            correctIndex: 0,
            explanation: "A gépnaplót minden műszak megkezdése előtt kötelező kitölteni, rögzítve a műszakos vizsgálat eredményét, a dátumot, az üzemóraállást és az esetleges hibákat.",
          },
          {
            id: "B-01-q2",
            question: "Mit kell bejegyezni a gépnaplóba, ha a műszakos vizsgálat során a biztonsági berendezésben hibát észlel a gépkezelő?",
            options: [
              "„Feltételesen üzemképes, fokozott figyelemmel használható”",
              "A hiba megnevezését és a „berendezés üzemképtelen” minősítést",
              "Csak szóban kell jelezni a felettes vezetőnek, beírni nem kell",
              "Elég az üzemóraállást rögzíteni, a hibát a karbantartó írja be",
            ],
            correctIndex: 1,
            explanation: "Biztonsági berendezés hibája esetén be kell írni a hibát és a „berendezés üzemképtelen” minősítést; a gépet üzemeltetni tilos a szakszerelői javítás és naplózás megtörténtéig.",
          },
          {
            id: "B-01-q3",
            question: "Az alábbiak közül ki NEM jogosult bejegyzést tenni az emelőgépnaplóba?",
            options: [
              "A vizsgázott, a gép kezelésével megbízott gépkezelő",
              "Az emelőgép-ügyintéző",
              "A szakszerviz vagy karbantartó",
              "A munkaterületen tartózkodó, megbízással nem rendelkező látogató",
            ],
            correctIndex: 3,
            explanation: "Bejegyzésre csak a vizsgázott, megbízott gépkezelő, az ellenőrzésre jogosult személyek, az emelőgép-ügyintéző, a gépvizsgálatot végző személy és a szakszerviz/karbantartó jogosult.",
          },
          {
            id: "B-01-q4",
            question: "Melyik állítás igaz a gépkönyvre és a kezelési utasításra?",
            options: [
              "Elég a gyártó honlapján elérni, a munkahelyen nem szükséges tartani",
              "Kizárólag a szakszerviz használhatja, a gépkezelőnek nem kell ismernie",
              "A gépkezelő részére át kell adni, a gépnél kell tartani, és előírásait a kezelő köteles betartani",
              "Csak idegen nyelvű, eredeti példányban érvényes",
            ],
            correctIndex: 2,
            explanation: "A gépkönyvet át kell adni a kezelőnek, a gép mellett kell tartani (az adott ország nyelvén), a kezelő pedig köteles elsajátítani és betartani a benne foglaltakat.",
          },
        ],
      },
      {
        id: "B-02",
        number: 2,
        title: "Karbantartás és javítás szabályai; hűtő- és kenőanyagok jellemzői, ellenőrzése, cseréje",
        subQuestions: [
          "Beszéljen a gépeken elvégzendő karbantartásokról és javításokról!",
          "Ki végezheti ezeket a tevékenységeket?",
          "Milyen anyagokat és eszközöket szabad használni a karbantartási és javítási műveleteknél?",
          "Jellemezze a hűtő- és kenőanyagokat!",
          "Beszéljen ezek ellenőrzéséről, cseréjéről!",
        ],
        keyPoints: [
          "A karbantartás célja a munkagép fő funkciójának megtartása; részei a kezelés/gondozás, a vizsgálat, valamint a helyreállítás/javítás (ideértve a tervszerű megelőző karbantartást és nagyjavítást).",
          "Munkagépek karbantartását és javítását csak megfelelő szakképesítéssel rendelkező, a munkáltató által megbízott szakember végezheti, szakszervizben vagy engedéllyel rendelkező műhelyben.",
          "Csak szabványos, a gépkönyvben előírt anyagok, illetve a baleset-, tűz- és környezetvédelmi előírásoknak megfelelő szabványos eszközök használhatók.",
          "A hűtőanyag megfelelő hűtőképességű, korrózióálló (ne okozzon korróziót) és télen fagyálló legyen; különböző hűtőfolyadék-adalékok összekeverése tilos, az előkészítést a motoron kívül kell elvégezni.",
          "A kenőanyagok feladata a súrlódás és kopás csökkentése, valamint a súrlódási hő elvezetése; fő fajtáik a kenőolajok, a kenőzsírok (NLGI 000–6; közlekedésben tipikusan NLGI 2) és a szilárd kenőanyagok (grafit, MoS₂, talkum).",
          "A hűtő- és kenőanyagok szintjét nívópálcával vagy elektromos érzékelővel ellenőrizzük; minimum alatti szintnél utántöltés, az előírt üzemóra vagy időpont elérésekor leeresztés és teljes csere szükséges.",
        ],
        sections: [
          {
            heading: "Karbantartás, tervszerű megelőző karbantartás (TMK) és hosszú távú tárolás",
            paragraphs: [
              "A karbantartás célja a munkagép fő funkciójának fenntartása a folyamatos elhasználódás rendszeres helyreállításával. Három fő része: kezelés és gondozás, vizsgálat, valamint helyreállítás és javítás.",
            ],
            bullets: [
              "Tervszerű megelőző karbantartás (TMK) előnyei: a javítások könnyen tervezhetők és ütemezhetők; egyenletes a karbantartás leterheltsége; jól tervezhetők az emberi és anyagi erőforrások; csökkennek az üzemzavarok és állásidők, nő a rendelkezésre állás.",
              "TMK hátrányai: magas karbantartási költség (még működőképes alkatrészek korai cseréje miatt rossz elhasználódás-kihasználtság); nagy raktárkészlet- és karbantartói létszámigény; a nagyjavítások néha új meghibásodást idéznek elő.",
              "Működőképesség megőrzése és 1000 órás / éves karbantartás: csatlakozók, vezérlők, oszlopkar és görgősor kenése; kerekek, abroncsok, akkumulátor, biztosítékok, ülés, biztonsági öv, hajtótengely-, fékfolyadék- és hidraulikaolaj-szint és szivárgás ellenőrzése; 1000 óránként/évente kábelcsatlakozások, pedálok, fékfunkció, emelőhengerek és emelővillák vizsgálata.",
              "Több mint 1 hónapos leállás (állapotmegóvás): nagynyomású mosás és átvizsgálás; napi kenések elvégzése, szabad fémfelületek (dugattyúrudak, vezérlőrudazat) vékony könnyűolaj-bevonása; akkumulátorleválasztó kapcsoló „KI” állásba; fagyálló ellenőrzése (90 naponként hidrométerrel); a hidraulikarendszer védelmére havonta egyszer motorindítás.",
            ],
          },
          {
            heading: "Javítási szabályok, jogosultságok, megengedett anyagok és eszközök",
            bullets: [
              "Ki végezheti: karbantartást és javítást csak megfelelő szakképesítéssel rendelkező és munkáltatói megbízással ellátott szakember végezhet; javítás szakszervizben vagy hatósági engedéllyel rendelkező műhelyben történhet.",
              "A javítás fő lépései: a gép hibájának megállapítása → gépegység alkatrészekre bontása → alkatrész hibájának megállapítása → csere vagy felújítás → összeszerelés → próbaüzemeltetés. (Gépelem: különféle gépekben azonos feladatú elem; gépegység: gépelemek nagyobb csoportja, pl. motor, váltó, szelep.)",
              "A karbantartó 6 fő kötelezettsége: eredeti vagy egyenértékű biztonsági állapot fenntartása (vitánál emelőgép-szakértő dönt); rejtett, biztonságot veszélyeztető hibáról haladéktalan írásbeli értesítés; biztonságos munkahely kijelölése; dokumentációba (naplóba) történő bejegyzés és tanúsítás (szükség esetén letiltás); műbizonylatok és dokumentumok átadása; részletes bizonylatolás (elvégzett munka, időpont, anyagok, végzők és ellenőrzők neve).",
              "Szabadon használható anyagok és eszközök: csak szabványos, a gépkönyvben előírt anyagok (olaj, zsír, szerelési ragasztók, tömítések, ioncserélt/desztillált víz, festékek) és szabványos, a baleset-, tűz- és környezetvédelmi előírásoknak megfelelő eszközök (nagynyomású mosó, karos zsírozó, kulcsok, fogók, kalapács, csavarhúzó, csapágylehúzók, emelők, hegesztőkészülékek), amelyek nem veszélyeztetik a dolgozók egészségét.",
            ],
          },
          {
            heading: "Hűtőanyagok jellemzői és alkalmazási szabályai",
            paragraphs: [
              "A hűtőrendszer a motor üzemi hőmérsékletét szabályozza: túl meleg hűtőfolyadéknál a motor túlhevül és károsodik, túl hidegnél fokozódik a kopás és a környezetszennyezés.",
            ],
            bullets: [
              "Alapkövetelmények: megfelelő hűtőképesség, ne okozzon korróziót, legyen korrózióálló, téli időszakban illetve szükség esetén fagyálló.",
              "Összetétel és előkészítés: hűtőfolyadék-adalék (koncentrátum) + tiszta, friss víz (alkáliföldfém-tartalom max. 2,7 mmol/l, szükség esetén sótlanított vízzel hígítva) előírt arányban, mindig a motoron kívül keverve. Különböző hűtőfolyadék-adalékok összekeverése tilos!",
              "Korrózióvédelem: jellemzően csak teljesen feltöltött hűtőkör garantálja (kivétel pl. olajfilmet képző konzerváló anyag, mint az Oil 9156). Emulgeálható korróziógátló olajoknál 1,0–2,0 tf% (feltöltéskor 2 tf%) koncentráció alkalmazandó, előoldatként 4–5-szörös friss vízben keverve.",
              "Fagyálló hűtőfolyadékok: jellemzően etilénglikol alapúak (kivétel pl. propilénglikol alapú vagy vegyes keverékű típusok), és csak az engedélyezett koncentrációban nyújtanak teljes korrózióvédelmet.",
            ],
          },
          {
            heading: "Kenőanyagok feladata, fajtái, tulajdonságai és NLGI osztályai",
            paragraphs: [
              "A kenőanyagok megakadályozzák az egymáson elmozduló felületek közvetlen érintkezését: csökkentik a súrlódást és a kopást, valamint elvezetik a súrlódási hőt. A súrlódás fajtái: száraz (közvetlen érintkezés), félnedves/vegyes (nincs összefüggő kenőfilm) és tiszta folyadéksúrlódás (összefüggő kenőfilm).",
            ],
            bullets: [
              "Csoportosítás: konzisztencia szerint (folyékony, konzisztens/plasztikus zsír, szilárd, esetleg légnemű); eredet szerint (kőolaj/ásványi – olcsóbb, lassabban bomlik; növényi – környezetbarát, gyorsan bomlik; állati; szintetikus – drágább, nagy hőállóságú); gépi berendezés szerint (motor-, hajtómű-, hidraulika-, kompresszorolaj).",
              "Fő tulajdonságok: viszkozitás (belső súrlódás: dinamikai η [Pa·s] és kinematikai ν [m²/s vagy mm²/s]; hőmérséklet növelésével csökken), kenőképesség (adhézió), lobbanáspont (~250 °C – gőze begyullad), gyulladáspont (~350 °C – önállóan tovább ég), kémiai stabilitás, víz- és levegőleválasztó képesség, teljesítményszint (API S – benzin, API C – dízel; ACEA A/B/E), cseppenéspont (zsíroknál; a max. használati hőmérséklet 5–20 °C-kal alatta marad).",
              "Kenőolajok és adalékok: ISO szerint 40 °C-on 18 viszkozitási osztály; viszkozitás szerint hígfolyós, közepes és vastagon folyós; adalékok: viszkozitásindex-növelők, detergens-diszpergensek, dermedéspont-csökkentők, kopás- és korróziógátlók, habzásgátlók, EP (nagy nyomású) adalékok (pl. grafit, MoS₂, cinkvegyületek).",
              "Kenőzsírok: alapolaj (ásványi 177 °C-ig, félszintetikus, szintetikus 500 °C-ig), szappan (lítium: általános célú, vízálló, korrózióvédő; kalcium: vízálló, -40 °C-tól +70 °C-ig; nátrium: nem vízálló, max. 100 °C; komplex szappanok 177 °C-ig; különböző szappanú zsírok keverése TILOS!) és adalékok keveréke. A vazelin rossz kenőképességű, korrózióvédő szer. Nyírásstabilitás: tixotróp (nyomásra lágyul), reopektikus (nyomásra keményedik).",
              "Szilárd kenőanyagok: grafit (nagy terhelés/hőmérséklet, bejáratás), molibdén-diszulfid – MoS₂ (nagy felületi nyomás és hőmérséklet), talkum/zsírkő – magnézium-szilikát (gumialkatrészek kenése és elválasztása).",
            ],
            table: {
              headers: ["NLGI osztály", "Penetráció (0,1 mm)", "Konzisztencia / jellemző alkalmazás"],
              rows: [
                ["000", "445–475", "Félfolyékony (speciális központi rendszerek)"],
                ["00", "400–430", "Félfolyékony (haszongépjárművek központi zsírzóberendezései)"],
                ["0", "355–385", "Nagyon lágy"],
                ["1", "310–340", "Lágy"],
                ["2", "265–295", "Közönséges zsír (közlekedésben leggyakoribb)"],
                ["3", "220–250", "Félkemény"],
                ["4", "175–205", "Kemény"],
                ["5", "130–160", "Nagyon kemény (ipari alkalmazás)"],
                ["6", "85–115", "Szilárd (ipari alkalmazás)"],
              ],
            },
          },
          {
            heading: "Hűtő- és kenőanyagok ellenőrzése és cseréje",
            bullets: [
              "Szintellenőrzés: a hűtőfolyadék és a motorolaj mennyiségét nívópálcával (vagy szintjelzővel) ellenőrizzük; modern munkagépeken elektromos érzékelő is jelzi, ha a szint megközelíti a biztonságos minimumot.",
              "Utántöltés: ha a szint a minimum alá csökken, az előírt típusú és minőségű anyaggal pótolni kell (hűtőemulziónál a koncentráció ugrásszerű csökkenésekor azonnali csere szükséges).",
              "Időszakos csere: a gépkönyvben meghatározott üzemóra vagy időtartam elérésekor a régi hűtő- vagy kenőanyagot le kell ereszteni, majd az előírt új anyaggal fel kell tölteni. Szilárd adalékot tartalmazó zsíroknál pótlás helyett sűrűbb csere szükséges a felhalmozódás elkerülésére.",
            ],
          },
        ],
        quiz: [
          {
            id: "B-02-q1",
            question: "Ki végezheti a munkagépek karbantartását és javítását?",
            options: [
              "Bármelyik gépkezelő, ha van hozzá szerszáma",
              "Csak a megfelelő szakképesítéssel rendelkező, munkáltatói megbízással ellátott szakember (javítás szakszervizben vagy engedélyes műhelyben)",
              "Kizárólag a munkaterület vezetője",
              "Bárki, aki elolvasta a kezelési utasítást",
            ],
            correctIndex: 1,
            explanation: "A munkagépek karbantartását és javítását csak megfelelő szakképesítéssel rendelkező, megbízott szakember végezheti, a javítás pedig szakszervizben vagy hatósági engedéllyel rendelkező műhelyben történhet.",
          },
          {
            id: "B-02-q2",
            question: "Melyik NLGI konzisztenciaosztályú kenőzsír a legtipikusabb a közlekedésben, és melyik a központi zsírzóberendezésekben?",
            options: [
              "Közlekedésben NLGI 6, központi zsírzóban NLGI 4",
              "Közlekedésben NLGI 000, központi zsírzóban NLGI 5",
              "Közlekedésben NLGI 2, központi zsírzóberendezésekben NLGI 00",
              "Mindkét területen kizárólag NLGI 3 használatos",
            ],
            correctIndex: 2,
            explanation: "A közlekedésben leggyakrabban az NLGI 2 (közönséges) kenőzsírt használják, míg a haszongépjárművek központi zsírzóberendezéseiben a félfolyékony NLGI 00 elterjedt.",
          },
          {
            id: "B-02-q3",
            question: "Hogyan változik a kenőolajok viszkozitása a hőmérséklet emelkedésével?",
            options: [
              "A hőmérséklet emelkedésével csökken (az olaj hígabbá válik)",
              "A hőmérséklet emelkedésével nő (az olaj sűrűbbé válik)",
              "A hőmérséklet nem befolyásolja a viszkozitást",
              "Csak fagypont alatt változik",
            ],
            correctIndex: 0,
            explanation: "A folyadékok viszkozitása a hőmérséklet emelkedésével csökken, csökkenésével nő; minél kisebb ez a változás, annál értékesebb a kenőolaj.",
          },
          {
            id: "B-02-q4",
            question: "Mi a szabály a különböző szappanbázisú kenőzsírok, illetve a különböző hűtőfolyadék-adalékok keverésére?",
            options: [
              "Szükséghelyzetben 1:1 arányban keverhetők",
              "Csak azonos szín esetén szabad keverni őket",
              "Üzemmeleg állapotban összekeverhetők",
              "Összekeverésük szigorúan tilos",
            ],
            correctIndex: 3,
            explanation: "Sem a különböző szappanokra épülő kenőzsírok, sem a különböző hűtőfolyadék-adalékok nem keverhetők össze, mert elveszítik védő- és kenőképességüket.",
          },
        ],
      },
      {
        id: "B-03",
        number: 3,
        title: "Fékek csoportosítása, munkagépek fékrendszerei, részei, működése és meghibásodásai",
        subQuestions: [
          "Milyen fékeket ismer?",
          "Beszéljen a munkagépeken található fékekről!",
          "Mutassa be a fékrendszer részeit, működési elvét!",
          "Miből adódhat a fékek helytelen működése, meghibásodása?",
        ],
        keyPoints: [
          "A fékek rendeltetés szerint: motorfék, üzemi fék (lábbal működtetett), rögzítőfék (kézzel működtetett) és tartós lassító fék (retarder/intarder – munkagépekben nem jellemző).",
          "Energiafajta szerint izomerővel, segéderővel vagy külső erővel működtetett; erőátvitel szerint mechanikus, hidraulikus, pneumatikus, elektromos és vegyes fékeket különböztetünk meg.",
          "Munkagépeken üzemi fékként főként hidromechanikus belső dobféket és olajban futó többtárcsás féket, rögzítőfékként mechanikus belső dob-, tárcsa-, szalag- vagy olajban futó többtárcsás féket alkalmaznak.",
          "Biztonsági alapelv, hogy az üzemi fék és a rögzítőfék egymástól független működtetésű legyen; önműködő féknél energiaellátás kimaradásakor is biztosítani kell a fékezést (pl. rugóerő zárja össze a tárcsákat).",
          "A hidraulikus fékrendszer fő részei: fékpedál mechanikus áttétellel, fékrásegítő (vákuumos vagy hidraulikus), fékfolyadék-tartály, főfékhenger, fékcsövek és elágazások, fékerő-módosítók, fékmunkahengerek.",
          "Jellemző pedálhibák: padlóig beesik (elfolyt a fékfolyadék), mélyebbre nyomható de szilárd (kopott betétek), rugalmas/pumpálásra keményedik (levegős a fékrendszer).",
        ],
        sections: [
          {
            heading: "Fékek csoportosítása, dob- és tárcsafékek összehasonlítása",
            bullets: [
              "Rendeltetés szerint: motorfék (gázelvételnél vagy visszakapcsolásnál a jármű mozgási energiája a motort hajtja), üzemi fék (lábbal működtetett súrlódó fék), rögzítőfék (kézzel működtetett, álló helyzetben rögzít), tartós lassító fék (kipufogófék, örvényáramú intarder/retarder – munkagépekben nem használatos).",
              "Energiafajta szerint: izomerővel, segéderővel (rásegítővel) vagy külső erővel működtetett.",
              "Erőátvitel szerint: mechanikus, hidraulikus, pneumatikus, elektromos és vegyes.",
              "Dobfék: a fékdob a kerékaggyal együtt forog, belsejében a futóműhöz rögzített munkahenger és fékpofák (felfutó és lefutó, visszahúzó rugókkal) találhatók; a kopás miatt kézi vagy automatikus utánállítás szükséges.",
              "Tárcsafék: a féktárcsa a kerékagyhoz, a munkahengert tartalmazó féknyereg a futóműhöz rögzített. Előnyei: jobb hőelvezetés, hőre nem deformálódik, kisebb érzékenység és fékkésedelem, öntisztító, egyszerűbb betétellenőrzés, automatikus utánállítás. Hátrányai: nagy pedálerő (szervo kell), 50–80 bar üzemi nyomás, magasabb forráspontú fékfolyadék igénye, szennyeződésre érzékeny, gyorsabb kopás, rögzítőfékként körülményes.",
            ],
          },
          {
            heading: "Munkagépeken található üzemi és rögzítőfékek",
            bullets: [
              "Üzemi fék típusai munkagépeken: mechanikus belső dobfék (ritka), hidromechanikus belső dobfék, valamint az egyre elterjedtebb, kis karbantartási igényű olajban futó többtárcsás fék.",
              "Olajban futó többtárcsás fék működése: hidrosztatikus targoncákon alaphelyzetben rugóerő szorítja össze (befékezve tartja) a tárcsákat, menethelyzetben a menetvezérlő rendszer hidraulikusan oldja; rögzítőféknél a nyomás leengedésével a rugóerő zár. Hidrodinamikus, elektromos és hibrid gépeken fékpedálról hidromechanikusan működik.",
              "Rögzítőfék típusai: mechanikus belső dobfék, mechanikus tárcsafék, mechanikus szalagfék és mechanikusan működtetett, olajban futó többtárcsás fék.",
              "Rögzítőfék elrendezések: legjellemzőbben az üzemi dobféket működteti bowdennel/rudazattal és kilincsszerkezettel; másik gyakori megoldás a differenciálmű bemenő tengelyére vagy váltómű-kihajtásra szerelt dob-, tárcsa-, szalag- vagy többtárcsás fék (kisebb méretű, mert a differenciálmű áttételén át hat, és független az üzemi fék állapotától).",
              "Biztonsági alapelvek: független működtetésű üzemi és rögzítőfék; önműködő féknél az energiaellátás kimaradása nem okozhatja a fék hatástalanságát.",
            ],
          },
          {
            heading: "A hidraulikus fékrendszer részei, működési elve és ellenőrzése",
            paragraphs: [
              "A fékpedál lenyomásakor a mechanikus áttétel növeli a pedálerőt, zár a féklámpakapcsoló, majd a fékrásegítő (motor szívócső-vákuumával vagy dízelmotornál vákuumszivattyúval, illetve hidraulikusan) tovább növeli az erőt. Ez elmozdítja a kétkörös főfékhenger dugattyúit, hidraulikus nyomást keltve két különálló fékkörben. A nyomás a fékcsöveken át a fékmunkahengerekhez jut, amelyek dugattyúi a fékpofákat/fékbetéteket a fékdobhoz vagy féktárcsához szorítják, súrlódással fékező nyomatékot létrehozva.",
            ],
            bullets: [
              "Fékrendszer fő részei: fékpedál mechanikus áttétele, fékrásegítő (vákuumos vagy hidraulikus), fékfolyadék-tartály, főfékhenger, fékcsövek és elágazó idomok, fékerő-módosítók, fékmunkahengerek.",
              "Kétkörös főfékhenger elemei: nyomócsap, hátsó és első dugattyú, nyomórugók, nyomóterek, kiegyenlítő furatok, fékfolyadék-tartály (szelepei lehetővé teszik a pumpálásos légtelenítést).",
              "Fékmunkahenger elemei: henger, dugattyú, tömítőgyűrű, nyomórugó, nyomótárcsa, nyomócsap, porvédő gumi, fékfolyadék beömlőnyílás és légtelenítő.",
              "Fékek ellenőrzése: üzemi fékpedál fokozatosan keményedik és a felső egyharmadnál megáll; rögzítőfék karja 4–9 kattanás között megfeszül és feszes marad; fékfolyadék szintje a min–max jelzés között van; csövek és csatlakozások szivárgásmentesek; végül elindulás után határozott próbafékezéssel fékhatás-ellenőrzés.",
            ],
          },
          {
            heading: "A fékek hibalehetőségei és helytelen működésük okai",
            bullets: [
              "Három alapvető meghibásodási ok: a hidraulikus rendszer tömítetlensége, a fékbetétek kopása, valamint a mechanikai elemek sérülése vagy szennyeződése.",
              "Fékbetét-sérülések konkrét okai: fémes bemaródás (forró tárcsát ért hirtelen vízsugár miatti felpattogzás); ferde vagy egyenetlen kopás (szoruló féknyereg-vezető, görbe tartó, megszorult dugattyú, használt tárcsára szerelt új betét); túlmelegedés/megégés és üvegesedés (nem visszatérő dugattyú, fékpedálon pihentetett láb, hosszas lejtőn fékezés, gyakori erős fékezés); olaj-/zsírszennyeződés (munkahenger- vagy kerékcsapágy-szivárgás); repedezés vagy ferodol leválása (tartólemez deformáció, rossz minőség, hibás szerelés); teljes elkopás (elmulasztott ellenőrzés).",
            ],
            table: {
              headers: ["Észlelt pedáljelenség", "Valószínű hibaok"],
              rows: [
                ["A fékpedál padlóig beesik", "Elfolyt a fékfolyadék (súlyos tömítetlenség)"],
                ["Mélyebbre nyomható, de szilárdan ellenáll", "Megkoptak a fékbetétek (régi, nem önbeálló dobféknél jellemző)"],
                ["Nem szilárd az ellenállás, pumpálásra felkeményedik", "Levegős a hidraulikus fékrendszer"],
              ],
            },
          },
        ],
        quiz: [
          {
            id: "B-03-q1",
            question: "Mire utal, ha a hidraulikus üzemi fék pedáljánál az ellenállás nem szilárd, de pumpálásra felkeményedik?",
            options: [
              "A fékrendszer levegős",
              "Elfolyt az összes fékfolyadék",
              "Üvegesedett a féktárcsa",
              "Túl feszes a rögzítőfék bowdenje",
            ],
            correctIndex: 0,
            explanation: "Ha a pedál rugalmas és pumpálásra keményedik, levegő került a hidraulikus fékrendszerbe (elfolyt fékfolyadéknál padlóig beesik a pedál).",
          },
          {
            id: "B-03-q2",
            question: "Hány kattanás között kell megfeszülnie a kézifék (rögzítőfék) karjának az ellenőrzés során?",
            options: [
              "1–2 kattanás között",
              "4–9 kattanás között",
              "12–15 kattanás között",
              "Legalább 20 kattanásnál",
            ],
            correctIndex: 1,
            explanation: "A kézifék ellenőrzésekor a kart felfelé húzva 4–9 kattanás között meg kell feszülnie, és elengedve feszesnek kell maradnia.",
          },
          {
            id: "B-03-q3",
            question: "Melyik a tárcsafék egyik hátránya a dobfékhez képest?",
            options: [
              "Rosszabb hőelvezetés",
              "Hőhatásra könnyen deformálódik",
              "Nagyobb pedálerőt igényel (szervorásegítés szükséges) és szennyeződésre érzékenyebb",
              "Nehezebben ellenőrizhető a fékbetét állapota",
            ],
            correctIndex: 2,
            explanation: "A tárcsafék kisebb belső áttétele miatt nagy pedálerőt (szervorásegítést) és 50–80 bar üzemi nyomást igényel, nyitottabb kialakítása miatt pedig érzékenyebb a nedvességre és szennyeződésre.",
          },
          {
            id: "B-03-q4",
            question: "Hogyan működik az olajban futó többtárcsás fék a hidrosztatikus targoncákban alaphelyzetben?",
            options: [
              "Alaphelyzetben nyitva van, és csak elektromos árammal zárható",
              "Csak a motorfék működése közben aktiválódik",
              "Vákuummal szorítja össze a tárcsákat menet közben",
              "Alaphelyzetben rugóerő szorítja össze és tartja befékezve a tárcsákat, menethelyzetben hidraulikus nyomás oldja",
            ],
            correctIndex: 3,
            explanation: "Hidrosztatikus targoncáknál az olajban futó többtárcsás féket alaphelyzetben rugóerő zárja (így energiaellátás kimaradásakor is fékez), menethelyzetben a menetvezérlő rendszer oldja fel.",
          },
        ],
      },
      {
        id: "B-04",
        number: 4,
        title: "A munkagépek futóművének felépítése, kerekei, ellenőrzése és a hajtáslánc szerkezeti egységei",
        subQuestions: [
          "Beszéljen a munkagépek futóművének felépítéséről, részeiről!",
          "Milyen szerkezeti egységeken keresztül visszük át a hajtást a kerekekre?",
        ],
        keyPoints: [
          "A munkagép vázszerkezete az első és hátsó futóműveken (hidakon) keresztül támaszkodik a kerekekre; a hidak rugókkal (pl. torziós rugókkal) csatlakoznak az alvázhoz.",
          "A kormányzott futómű merev hídból, elfordítható tengelycsonkokból, csapokból, nyomtávkarokból, nyomtávrúdból, irányzókarból és a kormányműhöz kapcsolódó kormánytolórúdból áll.",
          "A nem kormányzott, hajtott futómű fő részei: merev híd, differenciálmű, féltengelyek és a kerekek.",
          "A kerekek lehetnek tömörgumi abroncsok (sima talaj, nagy terhelés, olajos/forgácsos út) vagy fúvott gumiabroncsok (jó rugózás és tapadás egyenetlen talajon, rázkódásra érzékeny árunál).",
          "A hajtásrendszer 3 fő egysége: erőgép (teljesítmény előállítása), erőátvitel/hajtómű és munkagép (hajtott kerekek); a hajtáslánc primer (motor → váltó) és szekunder (váltó → kerék) szakaszra bontható.",
          "Jellemző hajtáslánc-megoldások: mechanikus (Motor → Tengelykapcsoló → Sebességváltó → Differenciálmű → Kerék) és hidrosztatikus (Motor → Hidraulikaszivattyú → Hidromotor → [Lánchajtás] → Kerék).",
        ],
        sections: [
          {
            heading: "A futómű általános felépítése és részei",
            paragraphs: [
              "A munkagép vázszerkezete az első és a hátsó futóműveken keresztül támaszkodik a kerekekre. A hidak rugókkal – például torziós rugókkal – csatlakoznak az alvázhoz.",
            ],
            bullets: [
              "Kormányzott futómű: rendszerint merev hídból (tengelyből) áll, amelynek végein csapok körül elfordítható tengelycsonkok találhatók. A két oldal összehangolt elfordulását a nyomtávkarok, a nyomtávrúd, az irányzókar és a kormányműhöz csatlakozó kormánytolórúd biztosítja.",
              "Nem kormányzott, hajtott futómű: merev hídból, differenciálműből, féltengelyekből és a féltengelyek végén elhelyezett hajtott kerekekből áll.",
            ],
          },
          {
            heading: "Gumiabroncs-típusok és a futómű ellenőrzése",
            bullets: [
              "Tömörgumi abroncsok: sima, szilárd talajon, nagy terhelésnél alkalmazzák, valamint akkor, ha a közlekedési út olajos, zsíros vagy forgáccsal szennyezett (defektmentesek).",
              "Fúvott (levegős) gumiabroncsok: jól rugóznak és jó a tapadásuk egyenetlen útviszonyok között is; rázkódásra érzékeny áruk szállításához ideálisak.",
              "Futómű ellenőrzési szempontjai: kerekek felerősítése, kerékcsavarok megléte és meghúzása; kerékabroncsok állapota (levegőnyomás, futófelület); kormányszerkezet akadálymentes működése; kormánykerék holtjátéka üzemszerű állapotban (legfeljebb 20°); kormány-összekötő szerkezet állapota és szivárgásmentessége.",
            ],
          },
          {
            heading: "A hajtáslánc felépítése a motortól a kerekekig",
            paragraphs: [
              "A hajtáslánc az energia átvitelét jelenti a meghajtó motortól a kerekekig. Általános esetben a hajtásrendszer 3 fő egységből áll: az erőgépből (mechanikus teljesítmény előállítása), az erőátvitelből/hajtóműből és a munkagépből (hajtott kerekek).",
            ],
            bullets: [
              "Hagyományos hajtáslánc két szakasza: PRIMER rész (a motortól a sebességváltóig) és SZEKUNDER rész (a sebességváltótól a kerékig).",
              "Mechanikus hajtáslánc: Motor → Tengelykapcsoló → Sebességváltó → Differenciálmű → Kerék.",
              "Hidrosztatikus hajtáslánc lánchajtással: Motor → Hidraulika (szivattyú) → Hidromotor → Láncmeghajtás → Kerék.",
              "Közvetlen hidrosztatikus hajtáslánc: Motor → Hidraulika (szivattyú) → Hidromotor → Kerék.",
            ],
            table: {
              headers: ["Hajtáslánc típusa", "Szerkezeti egységek sorrendje"],
              rows: [
                ["Hagyományos mechanikus", "Motor → Tengelykapcsoló → Sebességváltó → Differenciálmű → Kerék"],
                ["Hidrosztatikus (lánchajtással)", "Motor → Hidraulikaszivattyú → Hidromotor → Láncmeghajtás → Kerék"],
                ["Közvetlen hidrosztatikus", "Motor → Hidraulikaszivattyú → Hidromotor → Kerék"],
              ],
            },
          },
        ],
        quiz: [
          {
            id: "B-04-q1",
            question: "Milyen munkakörülmények között célszerű tömörgumi abroncsot alkalmazni?",
            options: [
              "Laza, egyenetlen terepen és rázkódásra érzékeny áruk szállításánál",
              "Sima talajon nagy terhelésnél, illetve olajos, zsíros vagy forgácsos közlekedési úton",
              "Kizárólag nagy sebességű közúti közlekedésnél",
              "Mély hóban és sáros talajon",
            ],
            correctIndex: 1,
            explanation: "A tömörgumi abroncsokat sima talajon nagy terhelésnél, valamint olajos, zsíros vagy forgáccsal szennyezett felületeken alkalmazzák; egyenetlen úton és rázkódásra érzékeny árunál a fúvott abroncs előnyösebb.",
          },
          {
            id: "B-04-q2",
            question: "Melyik egységekből áll a hagyományos hajtáslánc PRIMER és SZEKUNDER szakasza?",
            options: [
              "Primer: tengelykapcsolótól a differenciálműig; Szekunder: féktől a kormányig",
              "Primer: keréktől a váltóig; Szekunder: váltótól a motorig",
              "Primer: motortól a váltóig; Szekunder: váltótól a kerékig",
              "Primer: akkumulátortól a szivattyúig; Szekunder: szivattyútól a fékig",
            ],
            correctIndex: 2,
            explanation: "A hagyományos hajtáslánc primer szakasza a motortól a sebességváltóig, a szekunder szakasza pedig a sebességváltótól a kerékig tart.",
          },
          {
            id: "B-04-q3",
            question: "Mely elemek tartoznak a nem kormányzott, hajtott futóműhöz?",
            options: [
              "Merev híd, differenciálmű, féltengelyek és kerekek",
              "Kormánytolórúd, irányzókar, nyomtávrúd és tengelycsonkok",
              "Kizárólag a torziós rugók és a kormánykerék",
              "Főfékhenger, fékrásegítő és nyomtávkarok",
            ],
            correctIndex: 0,
            explanation: "A nem kormányzott, hajtott futómű a merev hídból, a differenciálműből, a féltengelyekből és a kerekekből áll.",
          },
        ],
      },
      {
        id: "B-05",
        number: 5,
        title: "Az irányító személy, a kommunikáció módjai és a rendeletben előírt karjelzések",
        subQuestions: [
          "Ki lehet irányító személy a munkavégzés során?",
          "Hogyan kommunikálhat egymással az irányító személy és a gép kezelője?",
          "Mutassa be az irányító személy rendeletben előírt karjelzéseit!",
        ],
        keyPoints: [
          "Irányító személyre akkor van szükség, ha a munkaterület nem belátható, vagy a teher mérete akadályozza a gépkezelő kilátását.",
          "Irányító személy az (általában a kötöző, de más is lehet), aki a jelzéseket és szóbeli információkat adja, és erre a feladatra az üzemeltetőtől (felelős vezetőtől) megbízást kapott.",
          "Több irányító személy közreműködése esetén egy vezetőt kell kijelölni, és a munka megkezdése előtt minden résztvevővel egyeztetni kell az irányítás módját, eszközeit és jelzéseit.",
          "A kommunikáció módjai: karjelzések, szóbeli kommunikáció (természetes hangon, mobiltelefonon vagy zártláncú üzemi adó-vevőn), jelzőtáblák felmutatása és hangjel (pl. kürt).",
          "A rendeletben előírt karjelzések 4 csoportra oszlanak: alapjelzések (Figyelem, Állj, Vége), függőleges mozgás (Fel, Le, Függőleges távolság), vízszintes mozgás (Előre, Hátra, Jobbra, Balra, Vízszintes távolság) és vészjelzések (Vigyázz! Azonnal állj!, Gyorsan, Lassan).",
          "A „Vigyázz! Azonnal állj!” vészjelzésnél mindkét kar felfelé mutat, a tenyerek előre néznek (míg a normál „Állj” jelzésnél csak a jobb kar felfelé, tenyér előre).",
        ],
        sections: [
          {
            heading: "Ki lehet irányító személy és mikor kötelező az alkalmazása?",
            bullets: [
              "Alkalmazás szükségessége: amennyiben a munkaterület nem belátható, vagy a szállítandó teher mérete akadályozza a gépkezelő látását, irányító személy(ek) segítségét kell igénybe venni.",
              "Irányító személy jogosultsága: az a személy (általában a kötöző, de lehet más kijelölt dolgozó is), aki a jelzéseket, szóbeli utasításokat adja, és erre az üzemeltetőtől (felelős vezetőtől) megbízást kapott.",
              "Több irányító és előzetes egyeztetés: több irányító személy esetén egy vezetőt kell kijelölni; a munka megkezdése előtt az irányító, a gépkezelő és a közreműködők között előzetesen egyeztetni kell az irányítás módját, eszközeit és jelzéseit.",
            ],
          },
          {
            heading: "Az irányító személy és a gépkezelő közötti kommunikáció módjai",
            bullets: [
              "Rendeletben előírt karjelzések alkalmazása.",
              "Szóbeli kommunikáció: természetes emberi hangon, mobiltelefonon, illetve zártláncú üzemi adó-vevő készülék segítségével.",
              "Jelzőtáblák felmutatásával történő irányítás.",
              "Hangjelzés használata (pl. kürt hangjelzéssel).",
            ],
          },
          {
            heading: "A rendeletben előírt irányítói karjelzések",
            paragraphs: [
              "A rendeletben szabályozott karjelzések egyértelműek és négy fő csoportba sorolhatók: alapjelzések, függőleges mozgás jelzései, vízszintes mozgás jelzései és vészjelzések (sebességmódosítással).",
            ],
            table: {
              headers: ["Csoport", "Jelzés / jelentés", "Végrehajtás pontos leírása"],
              rows: [
                ["Alapjelzés", "FIGYELEM (utalás következő jelzésre)", "Mindkét kar vízszintesen kinyújtva, tenyerek előre néznek"],
                ["Alapjelzés", "ÁLLJ (mozgás megszakítása/befejezése)", "Jobb kar felfelé mutat, a tenyér előre néz"],
                ["Alapjelzés", "VÉGE (a munkafolyamat vége)", "A két kéz mellmagasságban összefogva"],
                ["Függőleges mozgás", "FEL", "Jobb kar felfelé mutat, tenyér előre néz és lassan köröz"],
                ["Függőleges mozgás", "LE", "Jobb kar lefelé mutat, tenyér befelé néz és lassan köröz"],
                ["Függőleges mozgás", "FÜGGŐLEGES TÁVOLSÁG", "A két kéz közötti függőleges távolság mutatja a maradék távolságot"],
                ["Vízszintes mozgás", "ELŐRE", "Mindkét kar behajlítva, tenyerek felfelé néznek, az alkarok lassú mozgást végeznek a test irányába"],
                ["Vízszintes mozgás", "HÁTRA", "Mindkét kar behajlítva, tenyerek lefelé néznek, az alkarok lassú mozgást végeznek a testtől távolodva"],
                ["Vízszintes mozgás", "A JELET ADÓTÓL JOBBRA", "Jobb kar vízszintesen kinyújtva, tenyér lefelé néz, lassú mozgást végez jobbra"],
                ["Vízszintes mozgás", "A JELET ADÓTÓL BALRA", "Bal kar vízszintesen kinyújtva, tenyér lefelé néz, lassú mozgást végez balra"],
                ["Vízszintes mozgás", "VÍZSZINTES TÁVOLSÁG", "A két kéz közötti vízszintes távolság mutatja a távolságot"],
                ["Vészjelzés", "VIGYÁZZ! Azonnal állj!", "Mindkét kar felfelé mutat, a tenyerek előre néznek"],
                ["Vészjelzés / tempó", "GYORSAN / LASSAN", "Az adott kézjelzés gyorsabban, illetve lassabban végezve"],
              ],
            },
          },
        ],
        quiz: [
          {
            id: "B-05-q1",
            question: "Melyik karjelzés jelenti a „VIGYÁZZ! Azonnal állj!” vészjelzést?",
            options: [
              "Jobb kar felfelé mutat, a tenyér előre néz",
              "Mindkét kar vízszintesen kinyújtva, tenyerek előre néznek",
              "Mindkét kar felfelé mutat, a tenyerek előre néznek",
              "A két kéz mellmagasságban összefogva",
            ],
            correctIndex: 2,
            explanation: "A vészjelzés („Vigyázz! Azonnal állj!”) esetén mindkét kar felfelé mutat előre néző tenyerekkel; a normál „Állj” jelzésnél csak a jobb kar mutat felfelé.",
          },
          {
            id: "B-05-q2",
            question: "Hogyan mutatja az irányító személy az „ELŐRE” (közeledés) vízszintes mozgást?",
            options: [
              "Mindkét kar behajlítva, tenyerek felfelé néznek, az alkarok lassú mozgást végeznek a test irányába",
              "Mindkét kar behajlítva, tenyerek lefelé néznek, az alkarok a testtől távolodva mozognak",
              "Jobb kar felfelé mutat és lassan köröz",
              "Jobb kar vízszintesen kinyújtva, tenyér lefelé néz",
            ],
            correctIndex: 0,
            explanation: "Az „Előre” jelzésnél mindkét kar behajlítva, tenyerek felfelé néznek, és az alkarok a test felé intenek; a „Hátra” jelzésnél a tenyerek lefelé néznek és a testtől távolodva mozognak.",
          },
          {
            id: "B-05-q3",
            question: "Mi a teendő, ha a munkavégzés során több irányító személy működik közre?",
            options: [
              "Minden irányító szabadon adhat egyszerre utasítást a gépkezelőnek",
              "Egy vezetőt kell kijelölni közülük, és a munka előtt egyeztetni kell a jelzéseket",
              "Több irányító személy alkalmazása minden esetben tilos",
              "Csak a gépkezelő adhat utasítást az irányítóknak",
            ],
            correctIndex: 1,
            explanation: "Több irányító személy esetén egy vezetőt kell kijelölni, és a munka megkezdése előtt minden közreműködővel egyeztetni kell az irányítás módját, eszközeit és jelzéseit.",
          },
          {
            id: "B-05-q4",
            question: "Mit jelent a két kéz mellmagasságban történő összefogása?",
            options: [
              "Figyelem, következő karjelzés jön",
              "Függőleges távolság jelzése",
              "Vészmegállás",
              "Vége, a munkafolyamat befejezése",
            ],
            correctIndex: 3,
            explanation: "A két kéz mellmagasságban történő összefogása a „VÉGE” alapjelzés, amely a munkafolyamat befejezését jelenti.",
          },
        ],
      },
      {
        id: "B-06",
        number: 6,
        title: "A gépiparban használt fémes és nemfémes anyagok, jellemzőik és főbb felhasználási területeik",
        subQuestions: [
          "Sorolja fel a gépiparban használt fémes és nemfémes anyagokat!",
          "Nevezze meg jellemzőiket, főbb felhasználási területüket!",
        ],
        keyPoints: [
          "A gépipari fémes anyagok fő csoportjai: vasötvözetek (acélok – C < 2,06%, öntöttvasak), színesfémek és ötvözeteik (réz, cink, ón, ólom), valamint könnyűfémek és ötvözeteik (alumínium, magnézium, titán).",
          "Az acélokat összetétel (ötvözetlen/ötvözött; alap-, minőségi és nemesacél), széntartalom (szerkezeti < 0,6% C, szerszámacél > 0,6% C) és edzhetőség (< 0,25% C nem edzhető, > 0,25% C edzhető) szerint csoportosítjuk; az öntöttvas jól bírja a nyomó igénybevételt (pl. fékpofa).",
          "A réz kiváló elektromos és hővezető (patina védi), fő ötvözetei a sárgaréz (Cu-Zn), az ónbronz (Cu-Sn, pl. gép- és csapágybronz) és az alumíniumbronz (Cu-Al); a cink horganyzásra, az ón konzervdobozra és forraszra (cin), az ólom akkumulátorlemezekhez használatos.",
          "Az alumínium kis sűrűségű (2,7 kg/dm³), korrózióálló (Al₂O₃ réteg, eloxálható), fő ötvözetei a dural (Al-Cu), hidronálium (Al-Mg) és szilumin (Al-Si); a magnézium (1,8 g/cm³) elektronötvözetként, a titán (4,5 g/cm³) nagy melegszilárdságú, korrózióálló szerkezetekhez és implantátumokhoz használt.",
          "A nemfémes anyagok fő csoportjai: műanyagok (hőre lágyuló és hőre keményedő; pl. PVC, PC, PP, PTFE/teflon), gumi (abroncsok, tömlők, légrugók, szigetelések) és kerámiák (egyatomos és vegyületkerámiák).",
          "A műanyagok előnye a kis sűrűség (1200–1400 kg/m³) és a jó villamos szigetelés, hátrányuk a gyors UV-öregedés, a rossz tűzállóság és a lassú lebomlás; a kerámiák kemények, hő- és kopásállók, de ridegek és törékenyek.",
        ],
        sections: [
          {
            heading: "Vasötvözetek: színvas, acélok és öntöttvasak",
            bullets: [
              "Színvas: ezüstfehér, olvadáspontja 1539 °C, sűrűsége 7,87 g/cm³ (a tananyagban 7,87 daN/cm³-ként említve), nedves levegőn gyorsan rozsdásodik, lágy és kis szilárdságú – tulajdonságait ötvözéssel javítják.",
              "Acél fogalma és minőségi osztályai: vas–szén ötvözet, amelynek széntartalma kisebb mint 2,06%. Alapacélok (kis tisztaságú, ötvözetlen), minőségi acélok (egyenletesebb szemcse, szigorúbb követelmények, pl. szemcsefinomítók: Cr, Cu, Ti) és nemesacélok (nagy tisztaság, kevés S/P szennyező, edzhető/nemesíthető, pl. korrózióálló acél C < 1,2%, Cr > 10,5%).",
              "Acélok csoportosítása: összetétel szerint ötvözetlen (C < 2%, Mn ≤ 1,65%, Si ≤ 0,5%, S+P ≤ 0,07%) és ötvözött (gyengén < 5%, közepesen 5–20%, erősen ≥ 20%; karbidképző ötvözők: Mn, Cr, Mo, W, Ti, V; nem karbidképzők: Al, Si, Cu); széntartalom szerint szerkezeti (< 0,6% C – alátétek, csapok, idomacélok) és szerszámacél (> 0,6% C – kéziszerszámok, tengelyek, csapágyak, fogaskerekek); edzhetőség szerint nem edzhető (< 0,25% C) és edzhető (> 0,25% C).",
              "Öntöttvasak: kis szakítószilárdságúak, de kiválóan ellenállnak a nyomó igénybevételnek, ezért felületi nyomásnak kitett alkatrészek (pl. fékpofa, házak) gyártására használják.",
            ],
          },
          {
            heading: "Színesfémek és könnyűfémek, valamint főbb ötvözeteik",
            paragraphs: [
              "A tiszta színes- és könnyűfémek általában kis szilárdságúak, ezért a gépiparban legtöbbször ötvözeteiket használják a szilárdság, önthetőség és kopásállóság javítására.",
            ],
            table: {
              headers: ["Fém", "Főbb fizikai / kémiai jellemzők", "Fontosabb ötvözetek és gépipari felhasználás"],
              rows: [
                [
                  "Réz (Cu)",
                  "1083 °C, 8,9 kg/dm³, ezüst után a 2. legjobb villamos vezető, patina védi, Rm = 150–200 MPa (hidegalakítva 400–500 MPa)",
                  "Villamos vezetők, motorok, tömítőalátétek; Sárgaréz (Cu-Zn: forraszanyagok); Ónbronz (Cu-Sn: gépbronz fogaskerekekhez, csapágybronz siklócsapágyakhoz); Vörösfém (Cu-Sn-Zn), Foszforbronz, Alumíniumbronz (Cu-Al), Ólombronz, Konstantán és Manganin (ellenállásanyagok)",
                ],
                [
                  "Cink / horgany (Zn)",
                  "419 °C, 7,14 g/cm³, korrózióálló, 150–200 °C-on kovácsolható, 200 °C felett rideg; élelmiszerhez nem használható",
                  "Horganyzott lemez (szürkebádog: tetőfedés, csatornák), galvánelemek, réz- és alumíniumötvözetek ötvözője; Zn-Al és Zn-Al-Cu öntészeti ötvözetek",
                ],
                [
                  "Ón (Sn)",
                  "232 °C, 7,28 g/cm³, sav- és korrózióálló, nem mérgező, lágy (Rm = 15–30 MPa); 18 °C alatt ónpestis, hajlításkor ónzörej",
                  "Fehérbádog (konzervdoboz), lágyforraszok (cin: Sn63Pb; Wood-, Lipowitz-fém), csapágyfém (fehérfém: Sn-Pb-Cu-Sb)",
                ],
                [
                  "Ólom (Pb)",
                  "327 °C, 11,34 g/cm³, nagyon lágy (Rm = 10–15 MPa), saválló, sugárzásvédő, felhalmozódva mérgező",
                  "Akkumulátorlemezek, saruk, csatlakozók, kábelköpeny, forraszok, csapágyötvöző; ötvözői: Sb, Sn, As (betűfém)",
                ],
                [
                  "Alumínium (Al)",
                  "660 °C, 2,7 kg/dm³, jó villamos és hővezető, jó fényvisszaverő, amfoter, Al₂O₃ oxidréteg védi (eloxálás), 100%-ban újrahasznosítható",
                  "Alakítható (EN AW) és önthető (EN AC) ötvözetek: Dural (Al-Cu, nemesíthető, plattírozott szerkezeti elemek, Y-fém dugattyúhoz), Hidronálium (Al-Mg, csővezetékek, tartályok), Szilumin (Al-Si, 11,7% eutektikus, kiváló öntvény), Al-Mn tartályok",
                ],
                [
                  "Magnézium (Mg)",
                  "650 °C, 1,8 g/cm³ (acél negyede), nem korrózióálló, gyúlékony (szárazon forgácsolandó, öntésnél fedősó kell)",
                  "Tiszta állapotban ötvöző; Elektron ötvözetek (Mg-Al-Zn-Mn): repülőgép-, űr- és autóipar (motorblokk), könnyű vékonyfalú öntvények, készülékvázak",
                ],
                [
                  "Titán (Ti)",
                  "1668 °C, 4,5 g/cm³, nem mágnesezhető, TiO₂ miatt kiváló korrózióállóság (tengervíz, savak), Rm = 300–740 MPa, melegszilárd 480–500 °C-ig",
                  "Ötvözetei (pl. TiAl6V4): vegyipar, hajóipar, repülőgép- és űrtechnika, könnyűszerkezetek, műszerek, egészségügyi implantátumok",
                ],
              ],
            },
          },
          {
            heading: "Nemfémes anyagok: műanyagok, gumi és kerámiák",
            bullets: [
              "Műanyagok csoportosítása: eredet szerint természetes (pl. kaucsuk alapú) és mesterséges (kőolaj, földgáz alapú); hővel szembeni viselkedés szerint hőre lágyuló és hőre keményedő.",
              "Műanyagok előnyei és hátrányai: előny a kis sűrűség (1200–1400 kg/m³), a tág határok közt választható mechanikai jellemzők és a kiváló villamos szigetelés; hátrány a kedvezőtlen tűzállóság (csepegés, füst/korom), gyors UV-/időjárási öregedés, kis hajlítómerevség és nyomásérzékenység, valamint lassú környezeti lebomlás.",
              "Fontos műanyagok alkalmazása: Kemény PVC (vízcsövek, kábelcsatornák, elosztódobozok, tartályok); Lágy PVC (villamos szigetelések, tömítések, fóliák, műbőr); Polikarbonát – PC (átlátszó védőburkolatok, sisakok, lámpabúrák, műszerdobozok, üvegnél könnyebb); Polipropilén – PP (ütköző, műszerfal, ventilátorlapát); PTFE / teflon (siklócsapágy, szilárd kenőanyag, tapadásgátló, tömítések, szelepek).",
              "Gumi: rugalmas, nyúlékony természetes vagy szintetikus polimer; fő felhasználása a gumiabroncsgyártás, emellett tömlők, légrugók, szigetelések és rezgéscsillapítók készülnek belőle.",
              "Kerámiák: szabad elektronfelhő hiánya miatt nagy villamos ellenállásúak (ami hőmérséklettel csökken), erős kovalens/ionos kötésű, kristályos anyagok. Csoportjaik: egyatomos (grafit, gyémánt, Si, Ge) és vegyületkerámiák (oxidok – pl. Al₂O₃, ZrO₂; karbidok, nitridek, durva oxidkerámiák, hidrátok). Előnyeik: nagy keménység, olvadáspont, kopás-, korrózió- és melegszilárdság, kis sűrűség; hátrányaik: ridegség, törékenység, kis hősokkállóság, nehéz gyárthatóság, magas ár. Felhasználás: forgácsolószerszámok, csapágyak, hőcserélők, dízel- és turbinaelemek, villamos és hőszigetelők, érzékelők, félvezetők, biokerámiák.",
            ],
          },
        ],
        quiz: [
          {
            id: "B-06-q1",
            question: "Mennyi az acél széntartalmának felső határa a vas–szén ötvözetek definíciója szerint?",
            options: [
              "Kisebb mint 0,25%",
              "Kisebb mint 2,06%",
              "Kisebb mint 4,3%",
              "Pontosan 5,0%",
            ],
            correctIndex: 1,
            explanation: "Az acél olyan vas–szén ötvözet, amelynek széntartalma kisebb mint 2,06% (0,25% alatt nem edzhető, 0,6% alatt szerkezeti acél).",
          },
          {
            id: "B-06-q2",
            question: "Melyik alumíniumötvözet-családra jellemző a kiváló önthetőség (szilícium ötvözővel)?",
            options: [
              "Szilumin (Al-Si)",
              "Dural (Al-Cu)",
              "Hidronálium (Al-Mg)",
              "Sárgaréz (Cu-Zn)",
            ],
            correctIndex: 0,
            explanation: "A szilumin (Al-Si, eutektikus összetétele ~11,7% Si) homokba és kokillába is kiválóan önthető alumíniumötvözet.",
          },
          {
            id: "B-06-q3",
            question: "Melyik műanyagból készítenek kiváló siklócsapágy-anyagokat, magas hőmérsékletű tömítéseket és tapadásgátló bevonatokat?",
            options: [
              "Lágy PVC",
              "Polipropilén (PP)",
              "Politetrafluoretilén (PTFE, teflon)",
              "Polikarbonát (PC)",
            ],
            correctIndex: 2,
            explanation: "A PTFE (teflon) kitűnő siklócsapágy-anyag, magas hőmérsékleten is használható tömítések, szelepek, tapadásgátló bevonatok és szilárd kenőanyagok alapanyaga.",
          },
          {
            id: "B-06-q4",
            question: "Melyik jellemző IGAZ a műszaki kerámiákra?",
            options: [
              "Jól képlékenyen alakíthatók és kiváló villamos vezetők",
              "Alacsony olvadáspontúak és puha felületűek",
              "Jó a hősokkállóságuk és olcsó a gyártásuk",
              "Nagy keménységűek, kopás-, korrózió- és hőállók, ugyanakkor ridegek és törékenyek",
            ],
            correctIndex: 3,
            explanation: "A kerámiák nagy keménységűek, kopás-, korrózió- és melegszilárdak, nagy villamos ellenállásúak, de ridegek, törékenyek és kis hősokkállóságúak.",
          },
        ],
      },
      {
        id: "B-07",
        number: 7,
        title: "Munkagépek irányítása, kormányzási módok, kormánymű-ellenőrzés és kormány-holtjáték",
        subQuestions: [
          "Hogyan történik a munkagépek irányítása?",
          "Beszéljen a különböző irányítási módokról!",
          "Hogyan történik a kormánymű ellenőrzése?",
          "Értelmezze a kormány-holtjáték fogalmát, határozza meg a jellemző értékét!",
        ],
        keyPoints: [
          "Hagyományos kormányzásnál a kormánymű a kormánykerék forgó mozgását lengő mozgássá (kormánykar) alakítja és továbbítja a kormányrudazatnak.",
          "Fő kormányzási módok: szervokormányzás (mechanikus kapcsolat + nyitott hidraulikus rásegítő kör), ízelt/törzskormányzás (csuklós váz munkahengerekkel), hidrosztatikus kormányzás Orbitrol kormányművel (csak hidraulikus kapcsolat, szükségkormányzással), négykerék-kormányzás és csúszókormányzás.",
          "A hidrosztatikus négykerék-kormányzás 4 üzemmódja: első híd kormányzás, hátsó híd kormányzás, ívmenet és párhuzamos kormányzás.",
          "Csúszókormányzásnál (kis kotrók, rakodók) a két oldali hajtás fordulatszám-különbsége végzi a kanyarodást (két botkormány → két ferdetárcsás szivattyú → két orbiter hidromotor); helyben megfordul, de hajtáskiesésnél nem kormányozható és nem vontatható.",
          "A kormánymű ellenőrzése kiterjed a holtjátékra, a működési irányok helyességére, a hajtóenergia kimaradásakor is megmaradó kormányozhatóságra, a hatásosságra és a futómű/hidraulika állapotára; szervokormánynál a holtjátékot csak járó motornál szabad ellenőrizni!",
          "A kormány-holtjáték az a legnagyobb kormánymozdulat, amely a kerekeken még nem okoz elmozdulást; megengedett jellemző értéke 5–20° (a kormánykerék kerületén kb. 4–6 cm elfordulás).",
        ],
        sections: [
          {
            heading: "A munkagépek irányításának elve és a kormányzási módok",
            paragraphs: [
              "Alapesetben a kormánymű a kormánykerék forgó mozgását lengő mozgássá alakítja (kormánykar), majd a kormányrudazaton keresztül fordítja el a kormányzott kerekeket. A nehéz munkagépeken többféle speciális kormányzási módot alkalmaznak.",
            ],
            table: {
              headers: ["Kormányzási mód", "Működési elv és fő szerkezeti elemek", "Különlegesség / korlát"],
              rows: [
                [
                  "Szervokormányzás",
                  "Megmarad a mechanikus kapcsolat a kormánykerék és a kerekek között, de nyitott hidraulikus körfolyam (olajtartály, fogaskerék-szivattyú, nyomáshatároló, áramállandósító, útváltó, munkahenger) segíti a kormánykart",
                  "Csökkenti a szükséges izomerőt; holtjátékot csak járó motornál szabad mérni",
                ],
                [
                  "Ízelt (törzs-) kormányzás",
                  "A vázszerkezet két részből áll, csuklóval összekapcsolva; hidraulikus munkahengerek fordítják el a két vázfelet egymáshoz képest",
                  "Ahány fokkal elfordítjuk a kormánykereket, annyival csuklik a törzs – nem kell sok kormányfordulat, kíméli a kezelőt",
                ],
                [
                  "Hidrosztatikus kormányzás (Orbitrol)",
                  "Csak hidraulikus kapcsolat létezik; a kormánykerék az Orbitrol kormányművet (belső/külső forgótolattyú, mérőkerék, T/L/P/R csatlakozók) vezérli, a kerekeket munkahenger fordítja",
                  "Álló belső égésű motornál is átvihető kell legyen a kézi kormányzóerő (szükségkormányzás)",
                ],
                [
                  "Hidrosztatikus négykerék-kormányzás",
                  "Orbitrol kormánymű és útváltó szelepek kapcsolásával négy üzemmód választható: első híd, hátsó híd, ívmenet és párhuzamos kormányzás",
                  "Kiváló manőverezhetőség szűk munkaterületen",
                ],
                [
                  "Csúszókormányzás",
                  "A kormányzás lényegében a hajtás: két botkormány két közös tengelyű ferdetárcsás axiáldugattyús szivattyút vezérel, amelyek oldalanként egy-egy állandó nyelésű orbiter hidromotort (lánchajtással két-két kereket) hajtanak",
                  "Kicsi helyigény, helyben megfordulás (egyik kar előre, másik hátra); hajtáskieséskor nem kormányozható, ezért NEM vontatható!",
                ],
              ],
            },
          },
          {
            heading: "A kormánymű ellenőrzése",
            bullets: [
              "Kormány holtjátékának vizsgálata: a gép mellett állva lassan mozgatjuk a kormánykereket, miközben figyeljük a kormányzott kerekeket. A holtjáték megnövekedése a kormány-összekötő gömbfejek vagy a kormányszerkezet kopásából ered.",
              "Szervokormányos gépek külön szabálya: a kormány-holtjátékot kizárólag járó motornál szabad ellenőrizni! Nagy holtjáték esetén a gép irányítása bizonytalanná válik.",
              "További ellenőrzési pontok: működési irányok helyessége; hajtóenergia kimaradásakor a leállásig tartó kormányozhatóság (szükségkormányzás); a kormányzás hatásossága.",
              "Kapcsolódó futómű-ellenőrzés: kerekek nyomása, kopásmértéke és felerősítése, valamint a kormányszerkezet mechanikus és hidraulikus elemeinek épsége és szivárgásmentessége.",
            ],
          },
          {
            heading: "A kormány-holtjáték fogalma és jellemző értéke",
            paragraphs: [
              "A kormány-holtjáték alatt azt a legnagyobb kormánymozdulatot értjük, amely a kormányzott kerekeken elmozdulást még nem eredményez.",
            ],
            bullets: [
              "Szögérték: a kormánykeréken mérve 5–20° között lehet (üzemszerű állapotban legfeljebb 20°).",
              "Kerületi érték: a kormánykerék kerületén mérve kb. 4–6 cm elfordulásnak felel meg.",
            ],
          },
        ],
        quiz: [
          {
            id: "B-07-q1",
            question: "Mennyi a kormánymű megengedett jellemző holtjátéka a kormánykeréken, illetve annak kerületén mérve?",
            options: [
              "0–3°, vagyis legfeljebb 1 cm",
              "5–20°, vagyis a kerületen kb. 4–6 cm",
              "25–45°, vagyis a kerületen 10–15 cm",
              "Legalább 30°, hogy ne legyen túl érzékeny",
            ],
            correctIndex: 1,
            explanation: "A kormány-holtjáték jellemző értéke a kormánykeréken mérve 5–20° (max. 20°), ami a kormánykerék kerületén kb. 4–6 cm elfordulásnak felel meg.",
          },
          {
            id: "B-07-q2",
            question: "Milyen körülmény mellett szabad ellenőrizni a kormány holtjátékát szervokormányzású munkagépen?",
            options: [
              "Csak álló motornál, levett gyújtással",
              "Kizárólag menet közben, teljes sebességgel",
              "Csak járó motornál",
              "Szervokormányzásnál nem kell ellenőrizni a holtjátékot",
            ],
            correctIndex: 2,
            explanation: "Szervokormányzású munkagépeken a holtjátékot csak járó motornál szabad ellenőrizni, mert a hidraulikus rásegítés üzemi nyomása ekkor épül fel.",
          },
          {
            id: "B-07-q3",
            question: "Miért NEM szabad vontatni a csúszókormányzású munkagépeket?",
            options: [
              "Mert hajtáskiesés esetén a haladómű leáll, így a kormányzás lehetetlenné válik",
              "Mert a törzscsuklója eltörik vontatás közben",
              "Mert nincs rajtuk rögzítőfék",
              "Mert csak négykerék-kormányzásnál engedélyezett a vontatás",
            ],
            correctIndex: 0,
            explanation: "Csúszókormányzásnál a hajtás maga végzi a kormányzást; ha a hajtás kiesik, a haladómű leáll és a gép nem kormányozható, ezért nem vontatható.",
          },
          {
            id: "B-07-q4",
            question: "Mi a jellemzője a hidrosztatikus (Orbitrol) kormányzásnak?",
            options: [
              "Kizárólag merev rudazat köti össze a kormánykereket a kerekekkel",
              "A két vázfél középen csuklóval fordul el egymáshoz képest",
              "Csak elektromotorral működik, hidraulika nélkül",
              "A kormánykerék és a kerekek között csak hidraulikus kapcsolat van, de álló motornál is működnie kell a szükségkormányzásnak",
            ],
            correctIndex: 3,
            explanation: "Orbitrol hidrosztatikus kormányzásnál nincs mechanikus kapcsolat a kormánykerék és a kerekek között, ugyanakkor a rendszernek álló motornál is lehetővé kell tennie a kézi szükségkormányzást.",
          },
        ],
      },
      {
        id: "B-08",
        number: 8,
        title: "Akkumulátorfajták, savas akkumulátorok felépítése, jellemző értékei, töltése és karbantartása",
        subQuestions: [
          "Mutassa be az akkumulátorfajtákat, jellemezze azokat!",
          "Beszéljen a savas akkumulátorok felépítéséről!",
          "Milyen jellemző értékei vannak az akkumulátoroknak?",
          "Hogyan történik a töltés folyamata?",
          "Milyen karbantartási teendői vannak a gépkezelőnek az akkumulátorokkal kapcsolatban?",
        ],
        keyPoints: [
          "Felhasználás szerint megkülönböztetünk indítóakkumulátort (vékonyabb lemezek, rövid idejű nagy áram) és ciklikus akkumulátort (vastagabb lemezek, huzamos kisütés/töltés, pl. vontatási, helyhez kötött/ipari, vezeték nélküli készülékek).",
          "Felépítés szerint: savas ólom-, zárt oxigénrekombinációs (AGM / VRLA és zselés), NiCd, NiMH, Li-ion és Li-polimer akkumulátor (emellett fejlesztés alatt az üzemanyagcella).",
          "A savas ólomakkumulátor három aktív anyaga: negatív elektród fém ólom (Pb), pozitív elektród ólom-dioxid (PbO₂), elektrolit desztillált vízzel hígított kénsav (H₂SO₄); 1 cella névleges feszültsége 2 V (6 cella = 12 V; 10,5 V alatt lemerült).",
          "Fő villamos jellemzők: feszültség (V), kapacitás (Ah – hazánkban jellemzően 20 órás kisütésre megadva), indítóáram (CCA/EN: -18 °C-on 30 s alatt nem esik 7,2 V alá; CA: 0 °C-on) és normál töltőáram (kapacitás 10%-a).",
          "A töltés 3 szakasza: teljes töltés (~80%-ig, max. 1/10 C árammal), kímélő töltés (állandó 14,4 V, csökkenő áram, ~98%-ig) és csepptöltés (~13,4 V, ~1 A, 100%-ig).",
          "Karbantartás és töltési biztonság: saválló kesztyű és szemüveg, dugók eltávolítása, szellőztetés, nyílt láng tilalma (hidrogén!), elektrolit 1–1,5 cm-rel a lemezek felett (csak desztillált/ioncserélt vízzel pótolható!), saruk tisztítása langyos szappanos vízzel és savmentes/szilikonzsírral való bevonása.",
        ],
        sections: [
          {
            heading: "Akkumulátorfajták csoportosítása és jellemzése",
            paragraphs: [
              "Az akkumulátorok ismételt töltésre és kisütésre alkalmas, véges ciklus- és élettartamú áramforrások. Fejlesztésük fő célja a minél nagyobb energiasűrűség (nagyobb kapacitás kisebb méret és tömeg mellett).",
            ],
            bullets: [
              "Felhasználás szerinti megosztás: indítóakkumulátor (vékonyabb ólomlemezek, rövid idejű nagy áram leadására, pl. önindító; ciklikus feladatra nem használható) és ciklikus akkumulátor (vastagabb lemezek, többszöri mélykisütést és huzamos kisütést/töltést bír; kategóriái: vontatási/járműhajtó, helyhez kötött/ipari, vezeték nélküli készülékek). A kettős felhasználású (Dual Purpose) csak kompromisszum.",
            ],
            table: {
              headers: ["Akkumulátortípus", "Főbb jellemzők, cellafeszültség", "Előnyök, hátrányok és alkalmazás"],
              rows: [
                [
                  "Savas ólomakkumulátor",
                  "Névleges cellafeszültség: 2 V (6 V = 3 cella, 12 V = 6 cella); Pb / PbO₂ elektródák, hígított H₂SO₄ elektrolit",
                  "Gépjárművek, munkagépek indító- és vontatási akkumulátora; elterjedt, nagy indítóáram, savas gázképződés",
                ],
                [
                  "Zárt oxigénrekombinációs (AGM / VRLA) és zselés",
                  "2 V/cella; AGM-ben üvegszálas (bór-szilikát) párnába itatott folyékony kénsav, zselésben szilikagéllel megkötött elektrolit; ~7 bar biztonsági szelep",
                  "Kiömlésbiztos (töréskor sem folyik ki), minimális folyadékveszteség, nincs cellazárlat; autók, UPS, riasztók, napelem",
                ],
                [
                  "Nikkel-kadmium (NiCd)",
                  "EMF 1,36 V, gyakorlatban 1–1,25 V/cella",
                  "Régi alternatíva; hátránya a kristályképződés (kapacitáscsökkenés, ha sokáig nincs használva)",
                ],
                [
                  "Nikkel-metál-hidrid (NiMH)",
                  "1–1,25 V/cella; negatív oldalon hidrogén-megkötő fémötvözet váltja ki a kadmiumot",
                  "Kisméretű áramforrásokban kiváltotta a NiCd-t; hőmérséklet-figyelő, bonyolultabb, drágább töltőáramkört igényel",
                ],
                [
                  "Lítium-ion (Li-ion)",
                  "Teljesen feltöltve ~4 V, kimerülve is ≥ 3 V/cella; lítiumionok vándorolnak szén és fém-oxid elektród közt, szerves elektrolittal",
                  "Legnagyobb kapacitás (NiCd duplája), kis tömeg, nincs kristályképződés; telefonok, laptopok, kéziszerszámok",
                ],
                [
                  "Lítium-polimer (Li-polymer)",
                  "Li-ion utódja, folyékony elektrolit helyett (vagy szinte anélkül) speciális polimer elválasztó",
                  "Rendkívül vékony, rugalmas, akár hajtogatható cellák, nincs szükség vastag kifolyásgátló házra",
                ],
                [
                  "Üzemanyagcella (nem akkumulátor)",
                  "Kémiai reakcióból (leggyakrabban hidrogén, ill. metán/metanol) közvetlenül áramot termel katalizátorral",
                  "Pillanatok alatt utántölthető, gyakorlatilag korlátlan élettartam, hidrogénnél csak víz keletkezik",
                ],
              ],
            },
          },
          {
            heading: "A savas ólomakkumulátor felépítése és működése",
            bullets: [
              "Alapegység és aktív anyagok: minden akkumulátor alapegysége az akkumulátorcella. Három aktív anyaga a negatív elektródot adó szivacsos fém ólom (Pb) ólomrácson, a pozitív elektródot adó ólom-dioxid (PbO₂) ólomrácson, valamint az elektrolitként szolgáló, desztillált vízzel hígított kénsav (H₂SO₄).",
              "Szerkezeti elemek: saválló ház, pozitív és negatív lemezkötegek (rácslemezek), mikropórusos elválasztók (szeparátorok), cellaösszekötők (sorba kötve 3 cella = 6 V, 6 cella = 12 V), pólusok, elektrolitzáró tömítés, záródugók vagy biztonsági szelep.",
              "Elektrolit sűrűsége és fagyáspontja: feltöltött állapotban hazánkban 1,28 kg/liter; teljesen kisütve 1,1 kg/liter alá csökkenhet, amely már -12, -14 °C-on megfagy!",
            ],
          },
          {
            heading: "Az akkumulátorok jellemző értékei és töltöttség-ellenőrzése",
            bullets: [
              "Feszültség: egy savas cella névlegesen 2 V (12 V-os telepnél 6 cella). Ha a telepfeszültség 10,5 V alá esik (1,75 V/cella), az akkumulátor lemerültnek tekintendő.",
              "Kapacitás (Ah): az akkumulátorból kinyerhető töltésmennyiség (kisütési áram × idő). Hazánkban általában 20 órás kisütésre adják meg (pl. 100 Ah = 5 A 20 órán át, amíg nem esik 10,5 V alá; átlagos autóban 44–55 Ah).",
              "Indítóáram szabványok (CCA, CA, HCA): Hidegindító áram (CCA / EN) az az áram, amelyet -18 °C-on 30 másodpercig lead úgy, hogy a feszültség nem esik 7,2 V alá. Az indítóáramot (CA / MCA) 0 °C-on, a melegindító áramot (HCA) 27 °C-on mérik. Hazánkban három szabvány ismert (-18 °C-on mérve): MSz-IEC (60 s-on belül nem esik 1,4 V/cella = 8,4 V alá), DIN (30. s-ban > 1,5 V/cella = 9 V; 150. s-ban ≥ 1 V/cella = 6 V) és SAE.",
              "Három fontos áramérték: névleges áram, normál áram (kapacitás 10%-a, pl. 55 Ah-nál 5,5 A – nem károsító töltőáram) és hidegindító áram (indításkor dízelmotornál akár 1000 A, kisebb benzinesnél ~400 A áramlökés). Önindítózást 30 másodpercnél tovább ne végezzünk!",
            ],
            table: {
              headers: ["Önindítózáskor mért feszültség (12 V akku)", "Becsült töltöttségi fok / teendő"],
              rows: [
                ["10,2–13,2 V", "100% (teljesen feltöltött)"],
                ["9,6–10,2 V", "75%"],
                ["9,0–9,6 V", "50%"],
                ["8,4–9,0 V", "25%"],
                ["≤ 8,3 V", "25% alá merült vagy cserére szorul (ellenőrző töltés, majd újramérés)"],
              ],
            },
          },
          {
            heading: "A töltés folyamata, biztonsági szabályai és a gépkezelő karbantartási teendői",
            paragraphs: [
              "A töltőáram erőssége legfeljebb a névleges kapacitás 1/10-ed része (10%-a) lehet (pl. 44 Ah → 4,4 A). A töltés során fokozott tűz- és robbanásveszéllyel (felszabaduló hidrogéngáz), áramütés-veszéllyel és a maró kénsav hatásával kell számolni.",
            ],
            table: {
              headers: ["Töltési szakasz", "Jellemző feszültség / áram", "Elért töltöttségi szint"],
              rows: [
                ["1. Teljes töltés", "A töltő maximális áramú és feszültségű (max. 1/10 C) töltése", "Kb. 80%-os kapacitás visszanyerése (14,4 V eléréséig)"],
                ["2. Kímélő töltés", "Állandó 14,4 V feszültség, folyamatosan csökkenő töltőáram", "Kb. 98%-os töltöttség"],
                ["3. Csepptöltés", "Kb. 13,4 V feszültség, alacsony (~1 A) áram, melegedés nélkül", "Közel 100%-os töltöttség és szinten tartás"],
              ],
            },
            bullets: [
              "Töltési biztonsági előírások: egyéni védőfelszerelés viselése (saválló védőkesztyű, védőszemüveg); záródugók eltávolítása a felszabaduló gázok miatt; hiányzó elektrolit pótlása kizárólag desztillált vagy ioncserélt vízzel; nyílt láng és dohányzás TILOS (hidrogén!); természetes és mesterséges szellőztetés együttes alkalmazása; töltőáram max. a kapacitás 10%-a.",
              "Gépkezelői napi ellenőrzés és karbantartás: napi kapacitás-, érintkezési felület- és elektrolitszint-ellenőrzés (nyáron gyakrabban). Az elektrolit 1–1,5 cm-rel fedje el a lemezek tetejét; utántöltéshez csak desztillált víz használható (tömény kénsav vagy csapvíz TILOS!). A kábelcsatlakozások legyenek tiszták és jól meghúzottak; a sarukat langyos szappanos vízzel tisztítsuk, majd a kicsapódó gázok okozta korrózió ellen vonjuk be szilikonzsírral vagy savmentes zsírral.",
            ],
          },
        ],
        quiz: [
          {
            id: "B-08-q1",
            question: "Mekkora maximális áramerősséggel célszerű tölteni egy 44 Ah kapacitású savas ólomakkumulátort?",
            options: [
              "0,44 A-rel",
              "4,4 A-rel (a névleges kapacitás 10%-ával)",
              "14,4 A-rel",
              "44 A-rel",
            ],
            correctIndex: 1,
            explanation: "A normál töltőáram a névleges kapacitás 1/10-ed része (10%-a), tehát 44 Ah esetén 4,4 A (55 Ah esetén 5,5 A).",
          },
          {
            id: "B-08-q2",
            question: "Mivel szabad pótolni a karbantartást igénylő savas akkumulátor elpárolgott elektrolitját?",
            options: [
              "Tömény kénsavval",
              "Forralt csapvízzel",
              "Kizárólag desztillált vagy ioncserélt vízzel",
              "Fagyálló hűtőfolyadékkal",
            ],
            correctIndex: 2,
            explanation: "Utántöltéshez mindig desztillált (vagy ioncserélt) vizet kell használni; tömény kénsav vagy csapvíz használata szigorúan tilos. A szint 1–1,5 cm-rel fedje a lemezeket.",
          },
          {
            id: "B-08-q3",
            question: "Melyik három szakaszból áll az akkumulátor szabályos töltési folyamata?",
            options: [
              "Teljes töltés (~80%-ig), kímélő töltés (14,4 V, ~98%-ig) és csepptöltés (~13,4 V, ~1 A, ~100%-ig)",
              "Gyorstöltés, forralás és hűtés",
              "Indítótöltés, mélykisütés és egyenlítés",
              "Előmelegítés, túltöltés és leürítés",
            ],
            correctIndex: 0,
            explanation: "A töltés három szakasza: teljes töltés (~80%-ig), kímélő töltés állandó 14,4 V-on csökkenő árammal (~98%-ig) és csepptöltés kb. 13,4 V-on ~1 A árammal.",
          },
          {
            id: "B-08-q4",
            question: "Milyen hőmérsékleten és mennyi ideig mérik a hidegindító áram (CCA / EN) értékét?",
            options: [
              "0 °C-on, 10 másodpercig",
              "+27 °C-on, 60 másodpercig",
              "-5 °C-on, 15 másodpercig",
              "-18 °C-on, 30 másodpercig úgy, hogy a feszültség nem esik 7,2 V alá",
            ],
            correctIndex: 3,
            explanation: "A CCA (hidegindító áram) az az áramerősség, amelyet az akkumulátor -18 °C-on 30 másodpercen keresztül le tud adni anélkül, hogy a feszültsége 7,2 V alá esne.",
          },
        ],
      },
      {
        id: "B-09",
        number: 9,
        title: "Forgómozgás átszármaztatása; szíj-, lánc-, fogaskerék- és egyéb mechanikus hajtások",
        subQuestions: [
          "Hogyan történhet a forgómozgás átszármaztatása?",
          "Beszéljen az egyes hajtási módok (szíj-, lánc-, fogaskerék stb.) jellemzőiről, felépítésükről!",
        ],
        keyPoints: [
          "A mechanikus hajtások két fő csoportja: súrlódó kapcsolatú (erővel záró – dörzshajtás, laposszíj, ékszíj) és kényszerkapcsolatú (alakkal záró – fogaskerékhajtás, csigahajtás, lánchajtás, valamint szinkron fogasszíj).",
          "A szíjhajtás előnye a zajtalan, sima járás, a rezgéscsillapítás, a kenésmentesség, a jó hatásfok (90–98%) és a túlterhelés elleni védelem (megcsúszás); hátránya a szlip (csúszás) miatt pontatlan áttétel.",
          "Az ékszíj (40° ékszög) a tárcsahorony (kb. 38°) oldallapjain fekszik fel (sosem az alján!); az ékhatás miatt kisebb előfeszítés és csapágyterhelés kell. Változatai: többpályás, fogazott, bordásszíj és szinkron fogasszíj.",
          "A lánchajtás párhuzamos tengelyek között, kényszerkapcsolattal (csúszásmentesen) ad át nyomatékot; leggyakoribb a görgős hajtólánc (külső és belső heveder, persely, csap, görgő), az áttétel i = z₂/z₁ = n₁/n₂.",
          "A fogaskerékhajtás csúszásmentes kényszerhajtás nagy nyomatékokhoz; párhuzamos tengelyeknél hengeres (külső/belső fogazás), metsző tengelyeknél kúpkerék, kitérő tengelyeknél csigahajtás alkalmazható.",
          "Csak azonos modulú (m = d₁/z₁ = t/π) fogaskerekek kapcsolhatók össze; az áttétel a fogszámok arányával (i = z₂/z₁ = n₁/n₂) számítható.",
        ],
        sections: [
          {
            heading: "A forgómozgás átszármaztatásának alapelvei és felosztása",
            paragraphs: [
              "A tengelyek közötti forgatónyomatékot átvivő és változtató egység a hajtómű; azon belül az összetartozó elempár a hajtás. A nyomatékátvitel módja szerint két fő csoport létezik:",
            ],
            bullets: [
              "Súrlódó kapcsolatú (erővel záró) hajtások: az összeszorított felületek között ébredő súrlódási erő viszi át a nyomatékot; túlterhelésnél megcsúsznak, így védik a gépet a töréstől. Ide tartozik a dörzshajtás, a laposszíj-hajtás és az ékszíjhajtás.",
              "Kényszerkapcsolatú (alakkal záró) hajtások: a hajtáselemek egymásba illeszkedő alakja (fogak, láncszemek) biztosítja a csúszásmentes, pontos áttételű átvitelt. Ide tartozik a fogaskerékhajtás, a csigahajtás, a lánchajtás (valamint a fogasszíj-hajtás).",
            ],
          },
          {
            heading: "Szíjhajtások: laposszíj, ékszíj, bordásszíj és fogasszíj",
            bullets: [
              "Általános jellemzők: zajtalan, sima járás, nagy tengelytávolság áthidalása, rezgéscsillapítás, egyszerű és kenésmentes üzem, jó hatásfok (90–98%), túlterhelésnél megcsúszással törésvédelem; hátrány a szlip (rugalmas csúszás) és a centrifugális erő miatti fordulatszám-korlát.",
              "Laposszíjhajtás: nagy tengelytávra, kisebb teljesítményhez. Elrendezése lehet nyitott (azonos forgásirány), keresztezett (ellentétes forgásirány), kitérő tengelyű vagy terelőgörgős. Felépítése: krómcserzésű bőr futófelület, poliamid/poliészter vonóréteg, PVC bevonatú textil vagy bőr fedőréteg.",
              "Ékszíjhajtás: kisebb tengelytávnál, 98%-os hatásfokkal. A trapéz keresztmetszetű szíj (gumírozott burkolószövet, kordszálak, gumimag) ~40°-os ékszöggel illeszkedik a tárcsa ~38°-os hornyának oldallapjaira (a horony aljával sosem érintkezik!). Az ékhatás miatt kisebb szíjfeszítés és kisebb csapágyterhelés kell; több szíjjal nagy nyomaték vihető át. Hátránya a bonyolultabb tárcsa, sav-/lúg-/hőérzékenység, és a pontos tengelypárhuzamosság igénye.",
              "Bordásszíj: egy darabból készülő, több párhuzamos kis ékszíjként működő alacsony, széles, hajlékony szíj, amely nagyobb fordulatszámot bír és nem lép fel a több szíj közötti hosszkülönbség.",
              "Fogasszíj (szinkronszíj): a szíj- és lánchajtás előnyeit egyesíti – csúszásmentes, pontos szinkronhajtás (pl. belső égésű motorok vezérműtengelye), olajálló műanyagba ágyazott acélhuzalokkal, kenés nélkül. Hátránya a drágább fogazott tárcsa és hogy túlterhelés ellen nem véd.",
            ],
          },
          {
            heading: "Lánchajtás, fogaskerék- és dörzshajtás",
            bullets: [
              "Lánchajtás: két párhuzamos tengely lánckerekeit összekötő kényszerhajtás (akár több hajtott tengelyhez, láncfeszítő görgővel). Típusai: csapos, hüvelyes és a leggyakoribb görgős hajtólánc (részei: 1. külső heveder, 2. belső heveder, 3. persely, 4. csap, 5. görgő; a görgők csökkentik a kopást és veszteséget). A szemeslánc hajtásra ritka (zajos, egyenlőtlen). Áttétel: i = z₂/z₁ = n₁/n₂ (i < 1 gyorsító, i > 1 lassító).",
              "Dörzshajtás: fogazás nélküli, egymáshoz szorított kerekek súrlódásos nyomatékátvitele; nagy terhelésnél csúszik, kopik és melegszik.",
              "Fogaskerékhajtás: kerületén fogazott kerekekkel megvalósított, csúszásmentes kényszerhajtás igen nagy nyomatékokra, a forgásirány, fordulatszám, nyomaték vagy mozgásjelleg (pl. fogasléc) megváltoztatására. Jellemző méretei: fejkör, osztókör/gördülőkör (d₁), lábkör, fogosztás (t), fogvastagság, fogszélesség, fogszám (z) és modul (m = d₁/z₁ = t/π). Csak azonos modulú fogaskerekek kapcsolhatók össze!",
              "Fogaskerékhajtás tengelyhelyzet szerint: párhuzamos tengelyeknél hengeres fogaskerekek (külső vagy belső fogazású hajtás); egymást metsző (derékszögű vagy ferde) tengelyeknél kúpkerekek; kitérő (általános vagy derékszögű) tengelyeknél csigahajtás vagy csavarkerék.",
            ],
            table: {
              headers: ["Hajtási mód", "Kapcsolat típusa", "Jellemző tengelyhelyzet", "Fő előny / jellemző"],
              rows: [
                ["Laposszíj-hajtás", "Erővel záró (súrlódó)", "Párhuzamos (vagy kitérő)", "Nagy tengelytáv, sima járás, túlterhelésnél megcsúszik"],
                ["Ékszíj- / bordásszíjhajtás", "Erővel záró (ékhatás)", "Párhuzamos (kisebb táv)", "98% hatásfok, kisebb csapágyterhelés, kenésmentes"],
                ["Fogasszíj-hajtás", "Alakkal záró (szinkron)", "Párhuzamos", "Csúszásmentes, csendes, kenésmentes (vezérmű), nem véd túlterheléstől"],
                ["Lánchajtás (görgős)", "Alakkal záró (kényszer)", "Párhuzamos", "Pontos áttétel (i = z₂/z₁), nagy nyomaték, nagyobb tengelytáv"],
                ["Fogaskerék- / csigahajtás", "Alakkal záró (kényszer)", "Párhuzamos, metsző, kitérő", "Legnagyobb nyomaték, kis helyigény, azonos modul (m) feltétele"],
              ],
            },
          },
        ],
        quiz: [
          {
            id: "B-09-q1",
            question: "Az alábbiak közül melyik tartozik a súrlódó kapcsolatú (erővel záró) hajtások közé?",
            options: [
              "Fogaskerékhajtás",
              "Görgős lánchajtás",
              "Ékszíjhajtás",
              "Csigahajtás",
            ],
            correctIndex: 2,
            explanation: "Az ékszíj-, laposszíj- és dörzshajtás erővel záró (súrlódó kapcsolatú), míg a fogaskerék-, lánc- és csigahajtás alakkal záró (kényszerkapcsolatú).",
          },
          {
            id: "B-09-q2",
            question: "Hol fekszik fel helyesen az ékszíj az ékszíjtárcsa hornyában?",
            options: [
              "Kizárólag a horony oldallapjain (a horony aljával sohasem érintkezik)",
              "A horony alján, a teljes szélességén",
              "Csak a tárcsa külső peremén",
              "Fogakba illeszkedve, mint a lánc",
            ],
            correctIndex: 0,
            explanation: "Az ékszíj (~40° ékszög) kizárólag a tárcsahorony (~38°) oldallapjaira fekszik fel, a horony aljával sosem érintkezik – ez adja az ékhatást.",
          },
          {
            id: "B-09-q3",
            question: "Mi a feltétele annak, hogy két fogaskerék összekapcsolható legyen egymással?",
            options: [
              "A fogszámuknak meg kell egyeznie",
              "Azonos modulértékűnek (m = d₁/z₁ = t/π) kell lenniük",
              "Mindkettőnek belső fogazásúnak kell lennie",
              "A külső átmérőjüknek meg kell egyeznie",
            ],
            correctIndex: 1,
            explanation: "Csak azonos modul (m) értékű fogaskerekek kapcsolhatók össze szabályosan.",
          },
          {
            id: "B-09-q4",
            question: "Melyik fogaskerék-típust alkalmazzák derékszögű, egymást metsző tengelyek közötti hajtásnál?",
            options: [
              "Belső fogazású hengeres fogaskereket",
              "Laposszíj-tárcsát",
              "Görgős lánckereket",
              "Kúpkerék-hajtást",
            ],
            correctIndex: 3,
            explanation: "Párhuzamos tengelyeknél hengeres fogaskerekeket, egymást metsző tengelyeknél kúpkerekeket, kitérő tengelyeknél csigahajtást alkalmaznak.",
          },
        ],
      },
      {
        id: "B-10",
        number: 10,
        title: "Belső égésű motorok csoportosítása, általános felépítése és gázolajüzemű üzemanyag-ellátó rendszerek",
        subQuestions: [
          "Csoportosítsa a belső égésű motorokat!",
          "Beszéljen az általános felépítésükről!",
          "Milyen üzemanyag-ellátó rendszereket ismer a gázolaj üzemű motorok esetén?",
        ],
        keyPoints: [
          "A belső égésű motorok 6 fő szempont szerint csoportosíthatók: ütem (4- és 2-ütemű), égés lefolyása (Otto – szikragyújtás, Diesel – öngyulladás), hengerek száma (egy/több), hengerek elhelyezkedése (álló/fekvő soros, V, boxer, ellendugattyús, delta, párhuzamos, X, csillag), üzemanyag (benzin, gázolaj, gáz) és vezérlés (szelep-, rés-, vegyes vezérlés; SV, OHV, OHC, DOHC, CIH).",
          "Három fő szerkezeti csoportjuk: motortest (hengertömb, hengerfej, olajteknő), forgattyús hajtómű (dugattyú, dugattyúcsapszeg, hajtórúd, főtengely) és vezérmű (bütykös vezértengely 2:1 áttétellel, szelepek, szeleprugók).",
          "A 4 ütemű dízelmotor ütemei: szívás (tiszta levegő), sűrítés (25–40 bar, 500–700 °C), terjeszkedés (100–2000 bar befecskendezés, öngyulladás, 2000–2500 °C, 60–80 bar) és kipufogás (2–3 bar, 500–600 °C).",
          "A dízel üzemanyag-ellátás 3 fő része: szállítás (tartály, tápszivattyú, vezetékek), kétfokozatú szűrés (beöntő-, elő- és főszűrő – filc/papír/pamut) és befecskendezés (adagoló/nagynyomású szivattyú, nyomócsövek, porlasztók/injektorok).",
          "Fő gázolaj-befecskendező rendszerek: soros adagolós (Bosch), forgóelosztós adagolós, Common Rail (közös nyomócsöves) és PDTDI (hengerenkénti adagoló-porlasztó).",
          "A kipufogógáz-turbófeltöltő a kipufogógáz energiájával hajtott turbinával növelt nyomású levegőt juttat a hengerekbe, amellyel 20–30%-os teljesítménynövekedés érhető el.",
        ],
        sections: [
          {
            heading: "Belső égésű motorok csoportosítása",
            bullets: [
              "Ütem szerint: négyütemű (teljes folyamat a főtengely 2 fordulata alatt) és kétütemű (1 főtengely-fordulat alatt).",
              "Az égés lefolyása szerint: Otto-motor (levegő–tüzelőanyag keverék közel állandó térfogaton, elektromos szikra hatására robbanásszerűen ég el) és Diesel-motor (tiszta levegőt szív be és sűrít fel, a sűrítés végén beporlasztott gázolaj a forró levegőben öngyulladással gyullad meg).",
              "Hengerek száma szerint: egyhengeres és többhengeres.",
              "Hengerek elhelyezkedése szerint: álló soros, fekvő soros, V-motor, boxer-motor, ellendugattyús, delta-motor, párhuzamos, X-motor és csillag-motor.",
              "Felhasznált üzemanyag szerint: benzin-, gázolaj- és gázüzemű.",
              "Vezérlés szerint: négyüteműeknél szelepvezérlés (állószelepes vagy függőszelepes; elrendezés szerint SV, OHV, OHC, DOHC, CIH); kétüteműeknél résvezérlés (kétütemű Otto) vagy vegyes vezérlés (kétütemű dízel).",
            ],
          },
          {
            heading: "Belső égésű motorok általános felépítése és a dízelmotor működése",
            bullets: [
              "1. Motortest: hengertömb, hengerfej és olajteknő.",
              "2. Forgattyús hajtómű: a dugattyú egyenes vonalú, váltakozó irányú (alternáló) mozgását alakítja körmozgássá. Részei: dugattyú (rendszerint alumíniumötvözet, felső harmadán gyűrűhornyokkal, középen csapszemekkel) és dugattyúcsapszeg, hajtórúd, forgattyús tengely (főtengely).",
              "3. Vezérmű: négyütemű motoroknál a gázcserét szelepek végzik; nyitásukat a vezértengely (bütykös tengely), zárásukat rugók biztosítják. A vezértengelyt fogaskerék vagy fogazott vezérműszíj hajtja 2:1 áttétellel (két főtengely-fordulat alatt fordul egyet).",
              "Dízel égésterek és turbófeltöltő: osztott égésterű (elő- vagy örvénykamrával a gyorsabb párolgásért) és osztatlan égésterű (közvetlenül a hengerbe vagy dugattyúkamrába fecskendezés). A kipufogógáz-turbófeltöltő a kipufogógáz mozgási energiájával hajtott turbinával közös tengelyű kompresszort forgat, növelt nyomású levegővel töltve a hengereket (+20–30% teljesítmény).",
            ],
            table: {
              headers: ["Ütem (4 ütemű dízel)", "Dugattyú és szelepek", "Folyamat, jellemző nyomás és hőmérséklet"],
              rows: [
                ["1. Szívás", "FHP → AHP, szívószelep nyitva", "Tiszta levegő áramlik a hengerbe"],
                ["2. Sűrítés", "AHP → FHP, szelepek zárva", "Levegő sűrítése: 25–40 bar, 500–700 °C"],
                ["3. Terjeszkedés (munkaütem)", "FHP → AHP, szelepek zárva", "100–2000 bar befecskendezés, öngyulladás: 2000–2500 °C, 60–80 bar"],
                ["4. Kipufogás", "AHP → FHP, kipufogószelep nyitva", "Égéstermék távozása: nyomás 2–3 bar, hőmérséklet 500–600 °C-ra csökken"],
              ],
            },
          },
          {
            heading: "Gázolajüzemű motorok üzemanyag-ellátó rendszerei",
            paragraphs: [
              "A dízelmotor tüzelőanyag-ellátása három részből áll: szállítás (üzemanyagtartály, dugattyús vagy forgólapátos tápszivattyú, vezetékek), kétfokozatú szűrés (beöntő-, elő- és fő-/finomszűrő filc, papír vagy pamut betéttel a precíz elemek védelmére) és nagynyomású befecskendezés.",
            ],
            table: {
              headers: ["Dízel befecskendező rendszer", "Felépítés és működési elv", "Előnyök / hátrányok"],
              rows: [
                [
                  "Soros adagolós (Bosch rendszer)",
                  "Külön dugattyús elem hengerenként, bütykös tengely hajtja, gázpedálhoz kötött fogasléc forgatja az elemdugattyúk ferde vezérlőélét; regulátor és előbefecskendezés-állító",
                  "Robusztus mechanikus megoldás; alacsonyabb nyomás (900–1200 bar) a modernebb rendszerekhez képest",
                ],
                [
                  "Forgóelosztós adagolós rendszer",
                  "A tápszivattyú (általában forgólapátos) a befecskendező szivattyúba épített, finomszűrő a szívóágban; forgóelosztós / radiáldugattyús szivattyú osztja el az üzemanyagot a porlasztókhoz, leállítás elektromágneses szeleppel",
                  "Kompakt felépítés, többlet visszafolyik a tartályba; fordulatszám-függő nyomásfelépülés",
                ],
                [
                  "Common Rail (közös nyomócsöves)",
                  "A nyomás előállítása (állandóan üzemelő nagynyomású szivattyú + közös nyomástároló / rail) és a befecskendezés szét van választva; elektronikus vezérlés, mágnesszelepes vagy piezoelektromos injektorok",
                  "Nyomás fordulatszámtól és mennyiségtől független, kisebb szivattyúterhelés, alacsony károsanyag-kibocsátás; viszont kis tűrésű, sérülékeny alkatrészek (porlasztó, kapcsolószelep, előszállító és nagynyomású szivattyú)",
                ],
                [
                  "PDTDI (Pumpe-Düse – adagoló-porlasztó)",
                  "Hengerenként egybeépített adagoló és injektor, vezérműtengelyről hajtva, elektronikus mágnesszelepes időzítés és dózisszabályozás, előzetes befecskendezés",
                  "Nagy befecskendezési nyomás (~2000 bar), kiváló porlasztás, nincsenek nyomócsövek; hátránya a drága gyártás/javítás, nagyobb zaj és az EU emissziós szabványok miatti visszaszorulás",
                ],
              ],
            },
          },
        ],
        quiz: [
          {
            id: "B-10-q1",
            question: "Mekkora az áttétel a főtengely és a bütykös vezértengely között a négyütemű belső égésű motorokban?",
            options: [
              "1:1 (egy főtengely-fordulat alatt egyszer fordul a vezértengely)",
              "2:1 (két főtengely-fordulat alatt egyszer fordul a vezértengely)",
              "4:1 (négy főtengely-fordulat alatt egyszer fordul)",
              "1:2 (egy főtengely-fordulat alatt kétszer fordul)",
            ],
            correctIndex: 1,
            explanation: "Négyütemű motoroknál a teljes munkafolyamat két főtengely-fordulat alatt zajlik le, ezért a vezértengely 2:1 áttétellel (fele fordulatszámmal) forog.",
          },
          {
            id: "B-10-q2",
            question: "Mi a Common Rail (közös nyomócsöves) dízel befecskendező rendszer legfontosabb jellemzője?",
            options: [
              "A nyomás előállítása és a befecskendezés szét van választva, így a befecskendezési nyomás a motor fordulatszámától függetlenül szabályozható",
              "Hengerenként külön vezérműtengelyes adagoló-porlasztót alkalmaz, közös nyomástároló nélkül",
              "Elektronikus szabályozás nélkül, kizárólag mechanikus fogasléccel működik",
              "Gyújtógyertyával gyújtja meg a gázolajat",
            ],
            correctIndex: 0,
            explanation: "A Common Rail rendszerben a nagynyomású szivattyú egy közös nyomástárolót tölt fel, így a befecskendezési nyomás független a motor fordulatszámától és a mennyiségtől; működésének feltétele az elektronikus szabályozás.",
          },
          {
            id: "B-10-q3",
            question: "Melyik három fő szerkezeti csoportból épül fel a belső égésű motor?",
            options: [
              "Akkumulátor, önindító és generátor",
              "Hűtőrendszer, kipufogó és turbófeltöltő",
              "Motortest, forgattyús hajtómű és vezérmű",
              "Karburátor, porlasztó és adagolószivattyú",
            ],
            correctIndex: 2,
            explanation: "A belső égésű motor három fő szerkezeti csoportja a motortest (hengertömb, hengerfej, olajteknő), a forgattyús hajtómű (dugattyú, csapszeg, hajtórúd, főtengely) és a vezérmű.",
          },
          {
            id: "B-10-q4",
            question: "Körülbelül mekkora teljesítménynövekedés érhető el kipufogógáz-turbófeltöltő alkalmazásával?",
            options: [
              "2–3%",
              "5–8%",
              "80–100%",
              "20–30%",
            ],
            correctIndex: 3,
            explanation: "A kipufogógáz mozgási energiáját hasznosító turbófeltöltővel növelt nyomású levegő jut a hengerekbe, amellyel 20–30%-os teljesítménynövekedés érhető el.",
          },
        ],
      },
      {
        id: "B-11",
        number: 11,
        title: "Benzinüzemű motorok üzemanyag-ellátó rendszerei és a gázüzemű motorok",
        subQuestions: [
          "Milyen üzemanyag-ellátó rendszereket ismer a benzin üzemű motorok esetén?",
          "Beszéljen a gázüzemű motorokról!",
        ],
        keyPoints: [
          "A benzinüzemű (Otto-) motorok fő üzemanyag-ellátó rendszerei: karburátoros (porlasztós) rendszer és benzinbefecskendező rendszerek (központi/fojtószelepházas, szívócső-befecskendezéses és közvetlen/direkt befecskendezéses).",
          "A karburátort 1893-ban Bánki Donát és Csonka János találta fel; hátrányai (helyzetérzékenység, kevésbé pontos keverékképzés, környezetvédelmi szigorítások) miatt a gépkocsikban kiszorította a befecskendezés.",
          "A benzin tökéletes égéséhez szükséges ideális levegő–benzin tömegarány 14,7:1 (1 kg benzinhez 14,7 kg levegő); alapjáraton ~16:1, hidegindításkor dúsítóval (szívatóval) ~3:1 keverékarány szükséges.",
          "A közvetlen (direkt) benzinbefecskendezés nagy nyomáson (akár 130–210 bar) közvetlenül az égéstérbe porlaszt, csökkentve a falra lecsapódást, javítva a teljesítményt és fogyasztást.",
          "A gázüzemű motorok (PB / LPG – propán-bután gázelegy, amely 4–5 bar nyomáson cseppfolyósítható és biztonsági okból kéntartalmú szagosító adalékkal ellátott) tartálya 30–35 bar nyomású.",
          "A gázüzemű rendszer fő elemei: gáztartály (30–35 bar), túlnyomás elleni biztonsági szelep, szintjelző, tömítetlenségnél lezáró biztonsági szelep, indítógomb és mágneskapcsoló, párologtató, reduktoros porlasztó/keverőfej és gyújtáskapcsoló.",
        ],
        sections: [
          {
            heading: "Karburátoros (porlasztós) üzemanyag-ellátás és üzemanyagszűrők",
            bullets: [
              "Karburátor (gázosító/porlasztó): 1893-ban Bánki Donát és Csonka János találta fel; az Otto-motor levegő–üzemanyag keverékét állítja elő. Ma már csak egyszerűbb, kisebb motorokon és motorkerékpárokon fordul elő; személygépkocsiknál az 1950-es évektől elterjedő befecskendezés kiszorította.",
              "Üzemviszonyok kezelése: részteljesítményre kiegyenlítő fúvókás (Zenith) vagy féklevegő-fúvókás (Solex) megoldások; alapjáratra (zárt fojtószelepnél) üresjárati fúvóka (~16:1 arány); hidegindításra a hideg csőfalra történő lecsapódás ellensúlyozására dúsító/szívató (~3:1 gazdag keverék, ma automatikus).",
              "Hátrányok: érzékeny a dőlésre és gyorsulásokra (az úszóház szintje megváltozik, ezért a szívócső vonalától jobbra/balra helyezik el), fogyasztása és emissziója kedvezőtlenebb.",
              "Üzemanyagszűrők: szerves vagy szintetikus szűrőanyaggal, hatékony szűréssel és vízszeparációval; fő típusaik a galvanizált fémházas dobozos (felcsavarozható/csatlakozós) szűrők és a szűrőházba szerelhető szűrőbetétek.",
            ],
          },
          {
            heading: "Benzinbefecskendező rendszerek és optimális keverékarány",
            paragraphs: [
              "A benzin tökéletes égésének ideális (sztöchiometrikus) tömegaránya 1:14,7, vagyis 1 kg benzin tökéletes elégetéséhez 14,7 kg levegő szükséges.",
            ],
            table: {
              headers: ["Benzinbefecskendezés típusa", "Befecskendezés helye és jellemzői", "Előnyök / hátrányok"],
              rows: [
                [
                  "Központi (fojtószelepházas, pl. Mono-Jetronic)",
                  "Egy központi befecskendező a fojtószelepházba (beömlő öntvénybe) porlaszt; elektronikus vezérlés, lambda-szonda, hőmérséklet-érzékelők",
                  "Olcsón gyártható, de a keveréknek végig kell haladnia a szívóöntvényen, falra lecsapódhat és eltérő lehet a hengerek közötti keverékarány",
                ],
                [
                  "Szívócső-befecskendezés (hengerenkénti injektorok)",
                  "Az injektorok a hengerfejben, közvetlenül a szívószelepek előtti szívócsőszakaszba porlasztanak",
                  "A szívócső csak levegőt szállít, szabadon méretezhető → jobb töltési hatásfok, nagyobb teljesítmény és takarékosság",
                ],
                [
                  "Közvetlen (direkt) befecskendezés",
                  "Az injektorok közvetlenül a hengerbe (égéstérbe) fecskendeznek nagy nyomáson (130–210 bar), gyakran örvénykeltő égéstérrel és turbófeltöltéssel",
                  "Minimális lecsapódás, finom ködképzés és gyors elpárolgás → nagyobb teljesítmény, kisebb fogyasztás, pontos égésszabályozás",
                ],
              ],
            },
          },
          {
            heading: "A gázüzemű motorok és a PB (LPG) gázrendszer",
            paragraphs: [
              "A gázüzemű munkagépekben (pl. targoncákon) leggyakrabban propán-bután gázt (LPG) alkalmaznak. A PB-gáz a kőolaj és földgáz kísérője vagy feldolgozásának kísérőterméke; fő alkotói a propán és n-bután (emellett i-bután, pentán, etán, propén, butének), és biztonsági okokból kéntartalmú szagosító adalékot kevernek hozzá. Környezeti nyomáson gázhalmazállapotú, de már 4–5 bar nyomáson cseppfolyósítható.",
            ],
            bullets: [
              "1. Gáztartály: 30–35 bar nyomásra méretezett tartály (töltéshatárolóval, visszacsapó- és elzárószeleppel).",
              "2. Túlnyomás elleni biztonsági szelep: a tartályban lévő nyomás növekedésekor (pl. felmelegedés miatt) önmagától kinyit és kiengedi a felesleges gázt.",
              "3. Szintjelző műszer: a tartályban lévő gáz mennyiségének ellenőrzésére szolgál.",
              "4. Áramláskorlátozó / csőtörés elleni biztonsági szelep: rossz tömítés vagy sérülés miatti fokozott gázszökés esetén automatikusan lezárja az elvezető csövet.",
              "5–10. További elemek: indítógomb (5), indító mágneskapcsoló (6), párologtató (7 – a cseppfolyós gázt hűtővízzel melegítve elpárologtatja), különleges reduktoros porlasztó / keverőfej (8), motor (9) és gyújtáskapcsoló (10). Kettős (benzin/LPG) rendszernél benzinszelep és üzemmódkapcsoló is beépítésre kerül.",
            ],
          },
        ],
        quiz: [
          {
            id: "B-11-q1",
            question: "Mennyi a benzin tökéletes égéséhez szükséges ideális benzin–levegő tömegarány?",
            options: [
              "1 : 3",
              "1 : 10",
              "1 : 14,7 (1 kg benzinhez 14,7 kg levegő)",
              "1 : 25",
            ],
            correctIndex: 2,
            explanation: "A benzin tökéletes égésének ideális tömegaránya 1:14,7, vagyis 1 kg benzin elégetéséhez 14,7 kg levegő szükséges.",
          },
          {
            id: "B-11-q2",
            question: "Milyen nyomástartományban dolgoznak a közvetlen (direkt) benzinbefecskendező rendszerek?",
            options: [
              "130–210 bar",
              "1–2 bar",
              "4–5 bar",
              "2000–3000 bar",
            ],
            correctIndex: 0,
            explanation: "A közvetlen (direkt) benzinbefecskendezés nagy nyomáson – jellemzően 130–210 bar tartományban – juttatja be finom köd formájában az üzemanyagot közvetlenül a hengerbe.",
          },
          {
            id: "B-11-q3",
            question: "Mi a feladata a gázüzemű rendszer elvezető csövénél lévő (4-es számú) biztonsági szelepnek?",
            options: [
              "Túlmelegedés esetén a szabadba engedi a gázt",
              "Rossz tömítés vagy szivárgás miatti fokozott gázkiáramlás esetén lezárja az elvezető csövet",
              "A tartályban lévő gáz mennyiségét méri",
              "Elpárologtatja a folyékony gázt",
            ],
            correctIndex: 1,
            explanation: "A gázrendszerben két biztonsági szelep van: az egyik túlnyomáskor (pl. felmelegedésnél) nyit ki, a másik pedig sérülés/rossz tömítés miatti gázszökésnél lezárja az elvezető csövet.",
          },
          {
            id: "B-11-q4",
            question: "Melyik két magyar mérnök találta fel 1893-ban a karburátort (porlasztót)?",
            options: [
              "Jedlik Ányos és Bláthy Ottó",
              "Kandó Kálmán és Zipernowsky Károly",
              "Puskás Tivadar és Neumann János",
              "Bánki Donát és Csonka János",
            ],
            correctIndex: 3,
            explanation: "A karburátort 1893-ban Bánki Donát és Csonka János találta fel.",
          },
        ],
      },
      {
        id: "B-12",
        number: 12,
        title: "Munka megkezdése előtti munkaterületi teendők és a gépnapló vezetése",
        subQuestions: [
          "Milyen teendői vannak a gépkezelőnek a munka megkezdése előtt a munkaterülettel kapcsolatban?",
          "Beszéljen a gépnapló vezetéséről!",
        ],
        keyPoints: [
          "Munka előtt a gépkezelő köteles bejárni a munkaterületet, felmérni az akadályokat és a munkahelyi vezető irányításával meghatározni a biztonságos anyagmozgatás feltételeit.",
          "A munkaterületet a veszélyhelyzettől függően biztosítani kell: kitáblázással, körbeszalagozással vagy körbekerítéssel (oszlopokkal, kerítéssel).",
          "A teher helyét még a teherfelvétel előtt elő kell készíteni: közelítőleg vízszintes, szilárd, száraz, megvilágítható, legalább egy oldalról megközelíthető legyen, légtérben akadály ne legyen, ne takarjon jelzéseket, és elbírja a gép + teher összsúlyát (födém, állvány teherbírása!).",
          "A közlekedési utakat folyamatos sárga vagy fehér vastag vonallal jelölik, a gyalogos- és járműforgalmat el kell választani, a vészkijáratokat szabadon kell tartani; a teher letétele 9 szabályos mozzanatból áll (20–30 cm-rel előtte megállás, szállítási magasság kb. 25–35 cm).",
          "Tilos terhet lerakni kis teherbírású helyre, közlekedési útra, táblák/jelzések elé, tűzcsap vagy tűzoltó készülék közelébe, vagy ahonnan nem vehető fel újra.",
          "A gépnaplót (emelőgépeknél emelőgépnaplót) az adott ország nyelvén a gépnél kell tartani és minden műszak előtt kitölteni (dátum/műszak, üzemóra, műszakos vizsgálat eredménye, hibák, aláírás); észlelt hibát a felettes vezetőnek is jelezni kell.",
        ],
        sections: [
          {
            heading: "Munkaterület felmérése, biztosítása és szállítási útvonalak kijelölése",
            bullets: [
              "Munkaterület bejárása és felmérése: a munkakezdés előtt be kell járni a területet, fel kell mérni az akadályozó körülményeket a szervezési és munkavédelmi előírások szerint, megismerve a szállításhoz szükséges útvonalat és teret.",
              "Munkaterület biztosítása: veszélyt jelző táblák kihelyezése („Munkaterület! Illetékteleneknek belépni tilos!”), és a veszélyhelyzettől függően kitáblázás, körbeszalagozás vagy körbekerítés (oszlopokkal, kerítéssel).",
              "Szállítási és közlekedési útvonalak követelményei: csúszásmentes, egyenletes, botlás- és billenésmentes padlózat; megfelelő szélesség és szabad magasság; gyalogos- és járműforgalom megjelölése (folyamatos sárga vagy fehér vastag vonal) vagy elválasztása; gépjárműkapu mellett külön gyalogosajtó, ha szükséges; kijáratok, vészkijáratok és menekülési utak állandó szabadon tartása; eltérő előírás hiányában a KRESZ szabályai érvényesek.",
            ],
          },
          {
            heading: "Teher helyének előkészítése, lerakodás és tiltott lehelyezési helyek",
            bullets: [
              "Teherhely előzetes ellenőrzése (még a felemelés előtt!): letehető-e oda a teher, megfelelő-e a stabilitása és teherbírása (útvonal, födém, állvány teherbírása a gép és teher összsúlyára!), van-e elég hely a megközelítésre; szükség esetén alátétfák, ékek, rögzítőelemek előkészítése.",
              "A lerakóhely feltételei: közelítőleg vízszintes, szilárd burkolat; megvilágítható; legalább egy oldalról jól megközelíthető; száraz (ne legyen nedves); légtérben ne legyen akadály; a közlekedési út forgalmát ne zavarja; munka- és tűzvédelmi előírásoknak megfeleljen; táblákat, jelzéseket ne takarjon el; az áru jellegéhez képest környezeti hatásoktól (csapadék, nap, szél, fagy) védett legyen.",
              "Lerakodás 9 mozzanata (targonca példáján): 1. megállás a rakodóhely előtt 20–30 cm-rel → 2. villa emelése a kívánt magasságra → 3. bekormányzás a lerakóhely fölé → 4. villa egyenesbe hozatala → 5. igazítás → 6. teher letétele (süllyesztés) → 7. teher letétele után a villa emelése kb. 5–10 cm-rel (hogy ne rántsa magára a rakatot) → 8. egyenes villával hátramenetben kijövetel → 9. távozáskor a villa visszasüllyesztése szállítási magasságra (kb. 25–35 cm a talajtól).",
              "Tiltott teherlehelyezési helyek: kis teherbírású vagy nem megfelelő méretű hely; ahonnan a rakat nem vehető fel újra; munka- és tűzvédelmi előírásokat sértő hely; táblák és jelzések elé; tűzcsap, tűzoltó készülék közelébe; közlekedési útra és munkavégzésre kijelölt helyekre.",
            ],
          },
          {
            heading: "A gépnapló vezetése és a dokumentációs kötelezettségek",
            bullets: [
              "Információs anyagok és elhelyezésük: Gépkönyv és Karbantartási utasítás (emelőgép-ügyintézőnél), Kezelési utasítás és Gépnapló / Emelőgépnapló (az adott ország nyelvén közvetlenül a berendezésnél/gépnél).",
              "A gépnapló tartalma: gép azonosító adatai (üzemeltető, típus, gyári szám stb.), műszakos vizsgálatok (műszakkezdés, átadás-átvétel, műszak vége), javítások, egyéb ellenőrző felülvizsgálatok (végző, vezető, ellenőrző, javító személy), valamint géptípustól függően üzemóra, javított/cserélt alkatrész, utántöltött folyadék.",
              "A gépkezelő dokumentációs és jelzési kötelezettsége: használat előtt a kezelési és karbantartási utasítás tanulmányozása; a gépnapló kitöltése mindig a műszak megkezdése előtt (dátum/műszak, üzemóraállás, műszakos vizsgálat eredménye, esetleges hibák, ellenőrző személy aláírása). Emelőgépeknél emelőgépnapló, más gépeknél gépnapló/munkagépnapló kötelező. Észlelt hiba esetén a bejegyzés mellett a felettes vezető azonnali értesítése is kötelező.",
            ],
          },
        ],
        quiz: [
          {
            id: "B-12-q1",
            question: "Milyen színű vastag, folyamatos vonallal jelölik fel a munkahelyi közlekedési útvonalakat?",
            options: [
              "Sárga vagy fehér vonallal",
              "Kizárólag zöld szaggatott vonallal",
              "Kék és lila vonallal",
              "Fekete szaggatott vonallal",
            ],
            correctIndex: 0,
            explanation: "A közlekedési útvonalakat folyamatos sárga vagy fehér vastag vonallal kell felfesteni, elválasztva a jármű- és gyalogosforgalmat.",
          },
          {
            id: "B-12-q2",
            question: "Mikor kell elvégezni a teher lerakóhelyének előkészítését és ellenőrzését?",
            options: [
              "Amikor a teher már a levegőben van, közvetlenül a letétel előtt",
              "Még a teherfelvétel (felemelés) megkezdése előtt",
              "Csak a műszak végén, a következő napra",
              "Kizárólag akkor, ha 5 tonnánál nehezebb a teher",
            ],
            correctIndex: 1,
            explanation: "A teher helyének előkészítését és a teherbírás (útvonal, födém, állvány) vizsgálatát mindig még a teherfelvétel előtt kell elvégezni.",
          },
          {
            id: "B-12-q3",
            question: "Hol kell elhelyezni a kezelési utasítást és a gépnaplót (emelőgépnaplót)?",
            options: [
              "A cég központi irattárában elzárva",
              "A szakszerviz műhelyében",
              "Az adott ország nyelvén közvetlenül a berendezésnél (gépnél)",
              "A gépkezelő otthonában",
            ],
            correctIndex: 2,
            explanation: "A kezelési utasítást és a gépnaplót/emelőgépnaplót az adott ország nyelvén a berendezésnél (gépnél) kell tartani, míg a gépkönyvet és karbantartási utasítást az emelőgép-ügyintézőnél is kezelik.",
          },
          {
            id: "B-12-q4",
            question: "Az alábbiak közül melyik helyre TILOS terhet lehelyezni?",
            options: [
              "Szilárd, száraz, megvilágított raktári rakodóhelyre",
              "Alátétfával előkészített, egy oldalról megközelíthető tárolóhelyre",
              "A teherbírásnak megfelelő, kijelölt raklapos polchelyre",
              "Tűzcsap, tűzoltó készülék közelébe vagy biztonsági táblák elé",
            ],
            correctIndex: 3,
            explanation: "Tilos terhet lerakni tűzcsap, tűzoltó készülék közelébe, táblák/jelzések elé, közlekedési útra, kis teherbírású helyre, vagy oda, ahonnan nem vehető fel újra.",
          },
        ],
      },
      {
        id: "B-13",
        number: 13,
        title: "Hidraulikus nyomófolyadékok és a hidraulikus rendszer energiaellátó része",
        subQuestions: [
          "Milyen nyomófolyadékokat alkalmazhatunk a hidraulikus szerkezetekben?",
          "Beszéljen a hidraulikus rendszer energiaellátó részéről!",
        ],
        keyPoints: [
          "A hidraulikus munkafolyadék fajtái: víz (ritka – korrózió, fagyás, rossz kenés), víz–olaj emulzió, ásványolaj-bázisú hidraulikaolajok (HL, HLP, HV – a legelterjedtebbek) és nehezen gyúlékony munkafolyadékok (tűzveszélyes helyekre, vizes vagy szintetikus keverékek).",
          "A hidraulikaolaj 3 fő jellemzője: teljesítményszint, viszkozitás (legfontosabb megkülönböztető jegy; hidraulikában főként a kinematikai viszkozitás ν [mm²/s]) és tisztasági osztály (egységnyi térfogatban megengedett részecskeszám).",
          "A munkafolyadék feladatai: nyomásátvitel, mozgó részek kenése, hűtés (veszteségi hő elvezetése), nyomáscsúcs-csillapítás, korrózióvédelem, kopadékrészecskék elszállítása és jelátvitel.",
          "Az energiaellátó rész fő elemei: olajtartály, szivattyú, csővezetékek/tömlők, szűrők és hűtők.",
          "A hidraulikában főleg térfogat-kiszorítás elvén működő szivattyúkat használnak (mechanikus energiát alakítanak hidrosztatikus energiává): külső és belső fogazású fogaskerekes, lapátos, csavarorsós, soros dugattyús, radiáldugattyús és axiáldugattyús szivattyú.",
          "A nagy nyomású, üzemi hőmérsékletű hidraulikaolaj baleset- és égésveszélyes, kifolyt állapotban csúszásveszélyes, irritáló és környezetszennyező; a fáradtolaj veszélyes hulladék.",
        ],
        sections: [
          {
            heading: "Hidraulikus nyomófolyadékok fajtái, feladatai és követelményei",
            paragraphs: [
              "A hidraulikafolyadék erők és mozgások átvitelére és irányítására (energiaátvitelre) szolgál. Alapvetően minden folyadék alkalmas lenne nyomásátvitelre, de a szigorú üzemi követelmények erősen leszűkítik a kört.",
            ],
            bullets: [
              "Nyomófolyadék-fajták: víz (korrózió, forrás- és fagyáspont, hígfolyósság és rossz kenés miatt problémás); emulzió (víz–olaj keverék, jobb kenés és kisebb korrózió); ásványolaj-bázisú hidraulikaolaj (legelterjedtebb; osztályai: HL, HLP, HV – a H a hidraulikaolajat, a további betűk az adalékokat jelölik, kiegészítve az ISO viszkozitási osztállyal); nehezen gyúlékony munkafolyadékok (nagy tűzveszélyű helyekre, vizes vagy szintetikus bázisúak).",
              "Fő alkalmazástechnikai jellemzők: 1. Teljesítményszint (terhelhetőség; gyúlékony, nem gyúlékony, környezetbarát); 2. Viszkozitás (legfontosabb jellemző; a rétegek közti belső súrlódás – hidegben nő a szivattyúzhatóság határáig/folyáspontig, melegben csökken, elvékonyítva a kenőfilmet; dinamikai η [Pa·s] és a hidraulikában fontosabb kinematikai ν [m²/s vagy mm²/s]); 3. Tisztasági osztály (adott méretű szennyező részecskék max. megengedett száma).",
              "A munkafolyadék 7 feladata: nyomásátvitel; mozgó géprészek kenése; hűtés (veszteségi hő elvezetése); nyomáscsúcsok okozta lengések csökkentése; korrózióvédelem; levált anyagrészecskék eltávolítása; jelátvitel.",
              "Követelmények: kis sűrűség, csekély összenyomhatóság, megfelelő viszkozitás (kenőfilm), jó viszkozitás–hőmérséklet és viszkozitás–nyomás viszony, jó öregedésállóság, nehezen éghető, anyagkompatibilis, levegő- és vízkiválasztó képesség, habképződés-mentesség, hidegállóság, kopás- és korrózióvédelem.",
              "Emberre és környezetre veszélyes hatások: túlnyomásnál balesetveszély, forró olajnál súlyos égési sérülés, kifolyt olajnál csúszásveszély és bőrirritáció, környezetszennyezés – a fáradtolaj veszélyes hulladék!",
            ],
          },
          {
            heading: "A hidraulikus rendszer energiaellátó része: tartály, szivattyúk, vezetékek, szűrők és hűtők",
            bullets: [
              "Olajtartály részei (8 elem): 1. köpeny, 2. hullámtörő lemez, 3. beöntőnyílás, 4. szűrő, 5. visszafolyó vezeték, 6. kémlelőablak, 7. leeresztőcsavar, 8. szívócső. Feladatai: nyomófolyadék tárolása, veszteségi hő elvezetése, levegő/víz/szilárd szennyeződések kiválasztása, valamint szivattyú, motor és szelepek ráépítési alapja. Mérete a szivattyú szállítási mennyiségétől, a hőfejlődéstől (max. megengedett hőmérséklettől) és a max. térfogatkülönbségtől függ.",
              "Hidraulikus szivattyúk: energiaátalakítók, amelyek mechanikus energiát alakítanak hidrosztatikus/hidromechanikus energiává, és megfelelő nyomáson szállítják a folyadékot. Főként térfogat-kiszorításos elvűek.",
              "Csővezetékek és tömlők: merev húzott acélcső (vágógyűrűs csőcsatlakozással) és hajlékony vezeték/tömlő, amely 3 rétegből áll: 1. belső tömlő (szintetikus gumi), 2. nyomásálló betét (fémszövet vagy textil), 3. külső védő gumiréteg.",
              "Szűrők: eltávolítják és tárolják a szennyeződéseket, biztosítva a folyamatos áramlást. Anyaguk: műanyagszálas, huzalszövet vagy fémszálas. Beépítésük: szívóági vagy nyomóági szűrő. Részeik: 1. szűrőház, 2. fedél, 3. szűrőpatron.",
              "Hűtők: a folyadék üzemi hőmérsékleten tartására két típus használatos: folyadékhűtő (vízhűtéses) és léghűtéses hűtő.",
            ],
            table: {
              headers: ["Térfogat-kiszorításos szivattyútípus", "Fő kialakítási jellemző"],
              rows: [
                ["Külső fogazású fogaskerekes", "Egymásba kapcsolódó külső fogaskerekek fogárkaiban szállítja az olajat a szívóoldalról (S) a nyomóoldalra (P)"],
                ["Belső fogazású fogaskerekes", "Külső fogazású kerék forog belső fogazású gyűrűben, sarló alakú elválasztóelemmel"],
                ["Lapátos szivattyú", "Excentrikus házban forgó rotor sugárirányban elmozduló lapátokkal"],
                ["Csavarorsós szivattyú", "Egymásba illeszkedő csavarorsók tengelyirányban, egyenletesen szállítanak"],
                ["Soros dugattyús szivattyú", "Sorban elhelyezett dugattyúk excenteres/bütykös meghajtással"],
                ["Radiáldugattyús szivattyú", "A tengelyre merőleges (sugárirányú) hengerekben mozgó dugattyúk (nagy nyomásra)"],
                ["Axiáldugattyús szivattyú", "A meghajtó tengellyel párhuzamos/ferde hengertömbben mozgó dugattyúk (ferdetárcsás vagy ferdetengelyű, változtatható hozamú is lehet)"],
              ],
            },
          },
        ],
        quiz: [
          {
            id: "B-13-q1",
            question: "Melyik a hidraulikaolajok legfontosabb megkülönböztető tulajdonsága?",
            options: [
              "A színe",
              "A viszkozitás (a hidraulikában elsősorban a kinematikai viszkozitás)",
              "Az elektromos vezetőképessége",
              "A szaga",
            ],
            correctIndex: 1,
            explanation: "A hidraulikaolajok legfontosabb megkülönböztető jegye a viszkozitás, ezen belül a hidraulikában a kinematikai viszkozitás (ν, m²/s vagy mm²/s) a jelentősebb.",
          },
          {
            id: "B-13-q2",
            question: "Milyen három rétegből áll egy nagynyomású hajlékony hidraulikatömlő?",
            options: [
              "Belső tömlő (szintetikus gumi), betét (fémszövet vagy textil) és külső gumiréteg",
              "Acélcső, hőszigetelés és festékréteg",
              "Rézcső, papírszűrő és műanyag fólia",
              "Csak egyetlen vastag gumirétegből",
            ],
            correctIndex: 0,
            explanation: "A hajlékony hidraulikavezeték (tömlő) részei belülről kifelé: 1. belső tömlő (szintetikus gumi), 2. nyomásálló betét (fémszövet vagy textil), 3. külső gumiréteg.",
          },
          {
            id: "B-13-q3",
            question: "Melyik NEM feladata a hidraulikus berendezés olajtartályának?",
            options: [
              "A nyomófolyadék befogadása és tárolása",
              "A veszteségi hő elvezetése",
              "A mechanikus energia közvetlen nyomási energiává alakítása",
              "A levegő, víz és szilárd szennyeződések kiválasztása",
            ],
            correctIndex: 2,
            explanation: "A mechanikus energiát hidrosztatikus/nyomási energiává a szivattyú alakítja át; a tartály tárol, hőt vezet el, levegőt/vizet/szennyeződést választ ki és elemek ráépítésére szolgál.",
          },
          {
            id: "B-13-q4",
            question: "Milyen jelölésű osztályokba soroljuk az ásványolaj-bázisú hidraulikaolajokat?",
            options: [
              "SA, SB, SC",
              "NLGI 0, 1, 2",
              "HP 1, HP 2, HP 3",
              "HL, HLP, HV (kiegészítve az ISO viszkozitási osztállyal)",
            ],
            correctIndex: 3,
            explanation: "A hidraulikaolajok osztályai a HL, HLP és HV (a H a hidraulikaolajat, a további betűk az adalékolást jelölik), kiegészítve az ISO viszkozitási osztállyal.",
          },
        ],
      },
      {
        id: "B-14",
        number: 14,
        title: "Szélsőséges időjárási viszonyok és a munkagépek üzemeltetése, tárolása ezek mellett",
        subQuestions: [
          "Milyen szélsőséges időjárási viszonyokat ismer?",
          "Beszéljen a gépek szélsőséges időjárási viszonyok mellett történő üzemeltetéséről!",
        ],
        keyPoints: [
          "Szélsőséges időjárási viszonyok: erős fagy/hideg, erős szél, erős esőzés, erős hóesés és sűrű köd (rossz látási viszonyok).",
          "Szabadban üzemelő emelőgépet – eltérő gyártói vagy technológiai előírás hiányában – legfeljebb 18 m/s szélsebességig szabad üzemeltetni; szél-előrejelzéskor még a határ elérése előtt le kell állítani és biztosítani a gépet.",
          "Erős hóesés, köd vagy más hatás miatt, ha a teher, a környezet vagy az irányítói jelek nem láthatók egyértelműen a teljes folyamat alatt, az emelőgép üzemét le kell állítani.",
          "Hidegben csökken az akkumulátor kapacitása (bikázásnál azonos névleges feszültségű segédakkumulátor párhuzamos kötése!) és a gázolajból paraffin válhat ki, eltömítve a gázolajszűrőt.",
          "Dízelmotor téli indításának 6 műszaki lehetősége: izzítás (akár kétszer), hidegindító spray, olaj- és hűtőfolyadék-előmelegítő, téli adalékolású üzemanyag, kipufogószelep kitámasztása, Otto-motorral történő indítás.",
          "Erős esőben a talaj felázása, elsüllyedés, letalpalási nehézség, omlásveszély és beázás fenyeget; szabadban a gépeket fedett tárolóval vagy ponyvával, szélvédett, zárt telephelyen kell védeni (toronydarunál szabad elfordulás biztosítása!).",
        ],
        sections: [
          {
            heading: "Szélsőséges időjárási viszonyok és veszélyeik a munkavégzésre",
            table: {
              headers: ["Időjárási viszony", "Főbb veszélyek és korlátozások", "Kötelező intézkedések"],
              rows: [
                [
                  "Erős szél",
                  "Állékonyság csökkenése, teher kilengése, gép elmozdulása; max. határérték: 18 m/s (ha gyártó/technológia nem ír elő alacsonyabbat)",
                  "Szél-előrejelzés esetén még a 18 m/s elérése előtt leállítani a gépet, végrehajtani a szél elleni biztosításokat; szélvédett tárolás (toronydarunál szabad elfordulás!)",
                ],
                [
                  "Erős esőzés",
                  "Talaj felázása, nehéz gépek elsüllyedése, letalpalás megnehezülése/lehetetlenné válása, romló látási viszonyok, omlásveszély, gép beázása miatti hibák",
                  "Talajállapot folyamatos ellenőrzése, instabil talajon munka leállítása, elektromos/beázásra érzékeny részek védelme",
                ],
                [
                  "Hóesés és fagy",
                  "Motorindítási gondok, elakadás, géprészek és kondenzátumok lefagyása, akkumulátor kapacitáscsökkenése, paraffin kiválása a gázolajból",
                  "Előmelegítés, közlekedési sebesség csökkentése, kondenzátumok gyakoribb ürítése, fagyálló ellenőrzése, nyári hidraulikaolaj cseréje télire",
                ],
                [
                  "Köd / rossz látási viszonyok",
                  "A teher, a környezet vagy az irányítói jelzések nem figyelhetők meg egyértelműen",
                  "Az emelőgép üzemét haladéktalanul le kell állítani",
                ],
              ],
            },
          },
          {
            heading: "Téli átállás, hidegindítás és segédakkumulátor (bikázás) szabályai",
            bullets: [
              "Téli átállás feladatai: a fagyálló hűtőfolyadék fagyállóságának és szintjének fokozott ellenőrzése; nyári üzemeltetésű hidraulikafolyadék lecserélése téli típusra; kondenzátumok gyakoribb ürítése; téli adalékolású gázolaj használata (megakadályozza, hogy hidegben sűrű paraffin váljon ki és eltömje a gázolajszűrőt).",
              "Segédakkumulátor (bikázás) szabályai: hidegben az akkumulátor kapacitása erősen csökken. Segédakkumulátor alkalmazásakor annak névleges feszültsége meg kell egyezzen az indítóakkumulátor névleges feszültségével, és párhuzamos kötéssel kell az indítóakkumulátor áramkörébe kötni.",
              "Dízelmotor indításának 6 műszaki lehetősége szélsőséges hidegben: 1. izzítás (szükség esetén kétszeri izzítás az égéstér levegőjének előmelegítésére); 2. hidegindító spray (ha az előmelegítés nem elég); 3. olaj- és hűtőfolyadék-előmelegítő berendezések; 4. téli adalékolású üzemanyag; 5. kipufogószelep kitámasztása (dekompresszió); 6. Otto-motorral (kis indítómotorral) történő indítás.",
            ],
          },
          {
            heading: "Gépek tárolása szélsőséges időjárási viszonyok között",
            bullets: [
              "Csapadék és környezeti hatások elleni védelem: szabadban való tároláskor célszerű fedett (akár oldalfal nélküli) tároló használata; ennek hiányában a gépet ponyvával, takarással kell óvni.",
              "Szélterhelés elleni védelem: a gépeket szélvédett helyen kell tárolni; toronydaruknál viszont biztosítani kell a gém szabad elfordulását (szélirányba állását).",
              "Vagyonvédelem: a gépeket lezárva, lehetőleg zárt telephelyen kell őrizni.",
            ],
          },
        ],
        quiz: [
          {
            id: "B-14-q1",
            question: "Eltérő gyártói vagy szereléstechnológiai előírás hiányában mekkora maximális szélsebességig szabad szabadban emelőgépet üzemeltetni?",
            options: [
              "5 m/s-ig",
              "10 m/s-ig",
              "18 m/s-ig",
              "30 m/s-ig",
            ],
            correctIndex: 2,
            explanation: "Szabadban üzemelő emelőgépet – ha a használati utasítás vagy technológia alacsonyabb határt nem szab – legfeljebb 18 m/s szélsebességig szabad üzemeltetni.",
          },
          {
            id: "B-14-q2",
            question: "Hogyan kell bekötni a segédakkumulátort (bikázáskor) hideg időben fellépő indítási probléma esetén?",
            options: [
              "Azonos névleges feszültségű segédakkumulátort párhuzamos kötéssel",
              "Azonos névleges feszültségű segédakkumulátort soros kötéssel",
              "Dupla feszültségű segédakkumulátort soros kötéssel",
              "Kisebb feszültségű akkumulátort fordított polaritással",
            ],
            correctIndex: 0,
            explanation: "A segédakkumulátor névleges feszültsége egyezzen meg az indítóakkumulátor névleges feszültségével, és párhuzamos kötéssel kell bekötni.",
          },
          {
            id: "B-14-q3",
            question: "Mi okozza télen a nem megfelelő adalékolású gázolajnál, hogy jó akkumulátor mellett sem indul a dízelmotor?",
            options: [
              "A gázolaj elpárolog a tartályból",
              "A hidegben kiváló sűrű paraffin eltömi a gázolajszűrőt",
              "A gázolaj oktánszáma megduplázódik",
              "A motorolaj belefolyik az üzemanyagtartályba",
            ],
            correctIndex: 1,
            explanation: "Alacsony hőmérsékleten a gázolajból sűrű paraffin válhat ki, amely eltömi a gázolajszűrőt és megakadályozza az üzemanyag-ellátást; ezt téli adalékolású üzemanyaggal előzik meg.",
          },
          {
            id: "B-14-q4",
            question: "Mi a teendő erős szél elleni tároláskor toronydaruk esetében?",
            options: [
              "A gémet mereven ki kell kötni egy fix oszlophoz",
              "A gémet a legmagasabb terheléssel le kell terhelni",
              "A toronydarut vízszintesre kell fektetni minden műszak végén",
              "Biztosítani kell a toronydaru szabad elfordulását (szélirányba állását)",
            ],
            correctIndex: 3,
            explanation: "A többi gépet szélvédett helyen tároljuk, toronydaruk esetében azonban biztosítani kell a szabad elfordulást, hogy a gém szélirányba tudjon állni.",
          },
        ],
      },
      {
        id: "B-15",
        number: 15,
        title: "Hidraulikus rendszer irányító elemei és biztonságtechnikai elemei",
        subQuestions: [
          "Beszéljen a hidraulikus rendszerben található irányító elemekről!",
          "Milyen biztonságtechnikai elemek találhatók egy hidraulikus rendszerben?",
        ],
        keyPoints: [
          "A hidraulikus irányító elemek 3 fő csoportja: útmeghatározó elemek (útváltók/vezérlőszelepek), mennyiség-meghatározó elemek (fojtószelepek) és nyomásmeghatározó elemek (nyomáshatároló és biztonsági szelepek).",
          "Az útváltó (vezérlőszelep) a folyadékáram irányát szabályozza (a gép mozgásirányát); jelölésében a számláló a csatlakozások, a nevező a működési helyzetek száma (pl. 4/3-as útszelep; csatlakozók: P nyomóág, T tartály, A/B fogyasztó, L résolaj).",
          "Az útváltók 3 szerkezeti típusa: tolattyús (közvetlen – NG10-ig, kézinél NG32-ig; elővezérelt – NG10 felett; résolajmentes csúszótömítéses), forgótolattyús (ma már nem használatos, 160 bar felett nem jó) és ülékes útváltók (golyós, kúpos, tányéros – nincs szivárgás, nagy nyomáson is jók, de kapcsoláskor nyomáslökés léphet fel).",
          "A fojtószelep (mennyiség-meghatározó elem) az időegység alatt átáramló folyadékmennyiséget, ezáltal a munkahenger vagy hidromotor mozgási sebességét szabályozza.",
          "A hidraulikus rendszer fő biztonságtechnikai elemei: a nyomáshatároló szelep (megakadályozza a megengedett nyomás túllépését, a felesleges olajat a tartályba vezeti) és a csőtörés-biztonsági szelep (tömlő- vagy csőtöréskor lezárja a munkahenger ágát, megakadályozva a teher lezuhanását).",
        ],
        sections: [
          {
            heading: "Útmeghatározó elemek: útváltók (vezérlőszelepek) fajtái és működésük",
            paragraphs: [
              "Az útváltó (vezérlőszelep) feladata a folyadékáram irányának szabályozása, vagyis annak meghatározása, hogy a nyomófolyadék melyik munkahenger-térbe vagy hidromotorba áramoljon (milyen mozgást végezzen a gép). Az útszelepek jelölésében a számláló a csatlakozások számát, a nevező a működési helyzetek számát adja meg (pl. 2/2, 3/2, 4/2, 4/3 útszelep); szabványos csatlakozójelek: P (nyomóág), T (visszafolyó/tartály), A és B (fogyasztók), L (résolaj).",
            ],
            bullets: [
              "1. Tolattyús útváltók: nagy pontossággal megmunkált házfuratban (öntvény vagy acél) lineárisan mozgó tolattyú nyitja/zárja a gyűrűcsatornákat. A tömítést a rés és fedési hossz adja, ezért szivárgási veszteség (résolaj) léphet fel (pl. zárt állásban is elforduló hidromotor). Fajtái: közvetlen vezérlésű (kézi, elektromos, pneumatikus; általában NG10-ig, kézi kivitelnél akár NG32-ig), elővezérelt (NG10 felett: egy kisebb, általában elektromágneses elővezérlő szelep mozdítja a főszelep tolattyúját, közéjük áramirányító építhető az átváltási idő szabályozására) és résolajmentes / csúszótömítéses tolattyús útváltó (tömítőelemekkel, nagyobb súrlódás miatt kézi vagy elővezérelt kivitelben).",
              "2. Forgótolattyús útváltók: rossz nyomáskiegyenlítésük miatt csak kisebb nyomásoknál alkalmazták őket; a mai nagynyomású (≥ 160 bar) rendszerekben már nem használatosak.",
              "3. Ülékes útváltók: a ház furatában lévő üléken alakzáró záróelem (golyó, kúp vagy tányér) zár. Előnyük: nincs szivárgás, a növekvő nyomás fokozza a zárást, nagy nyomásnál is használhatók. Hátrányuk: rövid löket miatt nagy nyomásveszteség, kapcsoláskor nyomáslökés. Közvetlen (NG10-ig) és elővezérelt kivitelben készülnek.",
              "Működtetési módok: kézi (nyomógomb, kézikar, rögzített kézikar, lábpedál – gyakran rugó-visszaállítással), mechanikus (nyomócsap, rugó, görgős kar), elektromos (elektromágnes) és pneumatikus/hidraulikus.",
            ],
            table: {
              headers: ["Ülékes szelepfajta", "Fő előny / hátrány", "Jellemző alkalmazás"],
              rows: [
                ["Golyós-ülékes", "Egyszerű gyártás, de áramlásban hajlamos berezegni", "Visszacsapó szelepek"],
                ["Kúpos-ülékes", "Gyártáskor nagy pontossági igény, viszont kiváló tömítési tulajdonság", "Útszelepek"],
                ["Tányéros-ülékes", "Csak kis mozgástartományoknál alkalmazható", "Zárószelepek"],
              ],
            },
          },
          {
            heading: "Mennyiség-meghatározó elemek (fojtószelep)",
            bullets: [
              "Fojtószelep feladata: a folyadék áramlási sebességének – vagyis az időegység alatt átáramló folyadékmennyiségnek (térfogatáramnak) – a szabályozása.",
              "Hatása a munkagépre: az átáramló olajmennyiség szabályozásával pontosan állítható a munkahenger (vagy hidromotor) mozgási sebessége (pl. terhek kíméletes süllyesztése).",
            ],
          },
          {
            heading: "Nyomásmeghatározó és biztonságtechnikai elemek",
            bullets: [
              "Nyomáshatároló szelep (biztonsági szelep): feladata, hogy a hidraulikus rendszerben a munkafolyadék nyomása ne emelkedhessen a megengedett maximális érték fölé. Túlnyomás (pl. túlterhelés, végállás) esetén kinyit, és a felesleges olajat a tartályba (T) vezeti vissza, védve a szivattyút, tömlőket és munkahengereket.",
              "Csőtörés-biztonsági szelep: közvetlenül a munkahenger csatlakozásához (2. vezeték: munkahenger, 1. vezeték: vezérlőszelep felől) épített biztonsági elem. Ha a vezeték vagy tömlő eltörik és hirtelen megnő a kiáramlás, a szelep automatikusan lezár, megakadályozva a munkahenger és a megemelt teher hirtelen lezuhanását.",
            ],
          },
        ],
        quiz: [
          {
            id: "B-15-q1",
            question: "Mit jelöl a „4/3-as” szám egy hidraulikus útszelep megnevezésében?",
            options: [
              "4 csatlakozása és 3 működési helyzete van",
              "3 csatlakozása és 4 működési helyzete van",
              "4 bar üzemi és 3 bar nyitási nyomást",
              "4 liter/perc térfogatáramot 3 hengerre",
            ],
            correctIndex: 0,
            explanation: "Az útszelepek jelölésében a számláló a csatlakozások számát, a nevező a működési helyzetek számát jelöli (4/3 = 4 csatlakozás, 3 működési helyzet).",
          },
          {
            id: "B-15-q2",
            question: "Mi a fojtószelep feladata a hidraulikus rendszerben?",
            options: [
              "A maximális rendszernyomás korlátozása",
              "Az átáramló folyadékmennyiség szabályozása, ezáltal a munkahenger vagy hidromotor sebességének szabályozása",
              "A folyadék irányának megfordítása",
              "A hidraulikaolaj szűrése",
            ],
            correctIndex: 1,
            explanation: "A fojtószelep mennyiség-meghatározó elem: az időegység alatt átáramló folyadékmennyiség (áramlási sebesség) szabályozásával állítja a végrehajtó mozgási sebességét.",
          },
          {
            id: "B-15-q3",
            question: "Melyik két fő biztonságtechnikai szelep védi a hidraulikus rendszert túlnyomás, illetve vezetékszakadás ellen?",
            options: [
              "Fojtószelep és forgótolattyú",
              "Szívóági szűrő és léghűtő",
              "Nyomáshatároló szelep és csőtörés-biztonsági szelep",
              "Kézikaros útváltó és kémlelőablak",
            ],
            correctIndex: 2,
            explanation: "A nyomáshatároló szelep a túlnyomás ellen véd (a felesleges olajat a tartályba vezeti), a csőtörés-biztonsági szelep pedig tömlő-/csőtörés esetén megakadályozza a munkahenger kontrollálatlan lezuhanását.",
          },
          {
            id: "B-15-q4",
            question: "Milyen előnye van az ülékes útváltónak a hagyományos tolattyús útváltóval szemben?",
            options: [
              "Teljesen nyomáslökés-mentes kapcsolás",
              "Kizárólag kis nyomáson (10 bar alatt) működik",
              "Nyomásvesztesége nulla",
              "Nincs szivárgási vesztesége, és a növekvő nyomás még fokozza a zárást",
            ],
            correctIndex: 3,
            explanation: "Az ülékes útváltóknál az alakzáró záróelem (golyó, kúp, tányér) szivárgásmentesen zár és a nyomás fokozza a zárást; hátrányuk a nyomásveszteség és kapcsolási nyomáslökés.",
          },
        ],
      },
      {
        id: "B-16",
        number: 16,
        title: "A gépek feliratozásának szükségessége és a biztonsági szín- és alakjelzések",
        subQuestions: [
          "Beszéljen a gépek feliratozásának szükségességéről!",
          "Milyen biztonsági szín- és alakjelzésekkel találkozhatunk a munkavégzés során?",
        ],
        keyPoints: [
          "A munkagépen fel kell tüntetni a típusára és a biztonságos üzemeltetésére vonatkozó minden szükséges információt – közérthető szimbólumokkal/piktogramokkal és a forgalomba hozatal/üzembe helyezés tagállamának hivatalos nyelvén.",
          "Az irányításhoz szükséges információ legyen egyértelmű és könnyen érthető, de ne legyen túlzott mennyiségű (ne terhelje túl a kezelőt).",
          "Kötelező gépfeliratok és jelzések: terhelhetőség (kN vagy kg, terhelési diagram), kiálló részek csíkozása (sárga-fekete vagy piros-fehér), személyszállítás tilalma, védőeszköz-táblák, vágóélek veszélye, emelési pontok, karok és visszajelzők feliratozása.",
          "A gépkezelő kötelessége a gépen lévő feliratok meglétének és olvashatóságának ellenőrzése, valamint az elhasználódott, sérült feliratok pótlásának kezdeményezése.",
          "A biztonsági szín- és alakjelek 6 alaptípusa: piros négyzet/téglalap (tűzvédelmi eszköz, fehér jel), piros áthúzott kör (tiltás, fekete jel), sárga háromszög (figyelmeztetés, fekete jel), kék négyzet/téglalap (információ, fehér jel), kék kör (rendelkező/kötelező, fehér jel) és zöld négyzet/téglalap (menekülési útirány, elsősegély, veszélyhelyzeti felszerelés, fehér jel).",
        ],
        sections: [
          {
            heading: "A gépek feliratozásának szükségessége, követelményei és a gépkezelő teendői",
            paragraphs: [
              "A munkagépeken minden olyan típus- és biztonságtechnikai információt fel kell tüntetni, amely a biztonságos üzemeltetéshez és a balesetek megelőzéséhez szükséges.",
            ],
            bullets: [
              "Általános előírások: közérthető szimbólumok vagy piktogramok alkalmazása; minden írott vagy szóbeli figyelmeztetést a forgalomba hozatal / üzembe helyezés tagállamának hivatalos nyelvén kell feltüntetni; egyértelmű, könnyen érthető, de a kezelőt nem túlterhelő információmennyiség; a közösségi biztonsági jelzési irányelvek betartása.",
              "Gépen található jellemző feliratok és jelzések: a gép és a villa terhelhetősége kN vagy kg mértékegységben (terhelési diagram: a tömegközéppont-távolság növekedésével a megengedett teher csökken, pl. 450–500 mm-nél 1500 kg, 1000 mm-nél 920 kg); kiálló részek csíkozása (sárga-fekete vagy piros-fehér); személyszállítás tilalma; védőeszközök használatára felhívó táblák; vágóélek veszélyére figyelmeztető táblák; emelési pontok megjelölése; kezelőkarok és műszerek feliratozása.",
              "Visszajelző lámpák a gépen: világítás visszajelző, töltésjelző, olajnyomás-jelző, irányjelző visszajelzője, túlterhelés-jelző, izzítógyertya visszajelzője stb.",
              "Gépkezelő teendői: a gépen lévő feliratok és piktogramok meglétének, épségének rendszeres ellenőrzése, valamint az elhasználódott, sérült vagy hiányzó feliratok pótlása (pótlásának jelzése).",
            ],
          },
          {
            heading: "Biztonsági szín- és alakjelzések a munkavégzés során",
            paragraphs: [
              "A munkavégzés során előforduló biztonsági táblák meghatározott alapszínnel, geometriai alakkal és kontrasztos jelszínnel közvetítik a tiltást, figyelmeztetést, rendelkezést, tűzvédelmi vagy menekülési információt.",
            ],
            table: {
              headers: ["Biztonsági szín", "Geometriai alak", "Jelentés", "A jel (piktogram) színe", "Gyakorlati példa a munkahelyen"],
              rows: [
                ["Piros", "Négyzet vagy téglalap", "Tűzvédelmi eszköz", "Fehér", "Tűzoltó készülék, tűzcsap, tűzjelző helye"],
                ["Piros (fehér alapon piros keret és átlós áthúzás)", "Kör (átlósan áthúzva)", "Tiltás", "Fekete", "Személyszállítás tilos; függő teher alatt tartózkodni tilos; mozgó gépbe nyúlni tilos"],
                ["Sárga", "Háromszög (fekete kerettel)", "Figyelmeztetés (veszély)", "Fekete", "Villamos feszültség veszélye; veszély/zúzódás; targoncaforgalom"],
                ["Kék", "Négyzet vagy téglalap", "Információs jelek", "Fehér", "„A gépet csak vizsgával rendelkező személy kezelheti!”"],
                ["Kék", "Kör", "Rendelkező (kötelező) jelek", "Fehér", "Védősisak, védőszemüveg, védőlábbeli vagy biztonsági heveder kötelező használata"],
                ["Zöld", "Négyzet vagy téglalap", "Menekülési útirány, elsősegély, veszélyhelyzeti eszköz, felszerelés", "Fehér", "Vészkijárat, menekülési útvonal, elsősegélyhely, szemzuhany"],
              ],
            },
          },
        ],
        quiz: [
          {
            id: "B-16-q1",
            question: "Milyen alakú és színű a kötelező (rendelkező) biztonsági jelzés (pl. védősisak használata kötelező)?",
            options: [
              "Sárga háromszög fekete jellel",
              "Kék kör fehér jellel",
              "Piros négyzet fehér jellel",
              "Zöld téglalap fehér jellel",
            ],
            correctIndex: 1,
            explanation: "A rendelkező (kötelező) biztonsági jelek kék kör alakúak, fehér piktogrammal (a kék négyzet/téglalap információs jel).",
          },
          {
            id: "B-16-q2",
            question: "Mit jelent a piros négyzet vagy téglalap alakú tábla fehér jellel?",
            options: [
              "Tűzvédelmi eszközt (pl. tűzoltó készülék, tűzcsap helye)",
              "Tiltást (pl. belépni tilos)",
              "Menekülési útirányt",
              "Figyelmeztetést veszélyre",
            ],
            correctIndex: 0,
            explanation: "A piros négyzet vagy téglalap fehér piktogrammal a tűzvédelmi eszközöket jelöli; a tiltás piros keretes, áthúzott kör fekete jellel.",
          },
          {
            id: "B-16-q3",
            question: "Milyen színkombinációval jelölik a munkagépek kiálló, ütközésveszélyes részeit?",
            options: [
              "Zöld-kék csíkozással",
              "Kék-fehér kockázással",
              "Sárga-fekete vagy piros-fehér csíkozással",
              "Szürke-barna csíkozással",
            ],
            correctIndex: 2,
            explanation: "A gépek kiálló, veszélyes részeit sárga-fekete vagy piros-fehér csíkozással kell megjelölni.",
          },
          {
            id: "B-16-q4",
            question: "Mi a gépkezelő feladata a munkagépen található biztonságtechnikai feliratokkal kapcsolatban?",
            options: [
              "Elég az éves fővizsgálatkor megnézni őket",
              "Az akadályozó feliratokat el kell távolítani a jobb kilátás érdekében",
              "A feliratokért kizárólag a gyártó felel a gép teljes élettartama alatt",
              "Ellenőrizni a feliratok meglétét, és gondoskodni az elhasználódott feliratok pótlásáról",
            ],
            correctIndex: 3,
            explanation: "A gépkezelő kötelessége ellenőrizni a gépen lévő feliratok meglétét és olvashatóságát, valamint az elhasználódott feliratok pótlását elvégeztetni.",
          },
        ],
      },
      {
        id: "B-17",
        number: 17,
        title: "Hidraulikus rendszer végrehajtó elemei és a szerelékek csatlakoztatása a munkagépekhez",
        subQuestions: [
          "Beszéljen a hidraulikus rendszer végrehajtó elemeiről!",
          "Hogyan történhet a szerelékek csatlakoztatása a munkagépekhez?",
        ],
        keyPoints: [
          "A hidraulikus végrehajtó elemek a hidraulikus energiát mechanikai energiává alakítják vissza: egyenes vonalú mozgáshoz munkahengerek, folyamatos forgómozgáshoz hidromotorok, korlátozott szögelforduláshoz forgató hengerek és lengőmotorok.",
          "A munkahengerek lehetnek egyszeres működésűek (1 csatlakozás, visszatérés külső erővel vagy rugóval; pl. teleszkópos emelő) és kettős működésűek (2 csatlakozás: előre + és hátra −; pl. egyoldali/kétoldali dugattyúrudas, 2:1 felületviszonyú differenciálhenger, teleszkópos, véghelyzet-fékezésű).",
          "A hidromotorok fordulatszáma (állandó nyelési térfogaton) a térfogatáramtól, forgatónyomatékuk pedig az üzemi nyomástól függ; csoportosításuk: egy-/kétirányú, állandó/változtatható nyelésű, alacsony/nagy fordulatszámú.",
          "Szögelfordulást végző végrehajtók: a forgató henger (fogasléces dugattyúrúd + fogaskerék + lökethatároló) és a lengőmotor (lapát, ház, tengely, tömítőlap, rugó, szektorzár, csatornák).",
          "A hidraulikus tömlőcsatlakozók fő fajtái: csavaros, csőcsatlakozó (vágógyűrűshöz), peremes, vágógyűrűs, karmantyús, hüvelyes, valamint a visszacsapó szeleppel ellátott (csepegésmentes) vagy anélküli gyorscsatlakozók.",
          "Mechanikus szerelékcsatlakozás: hagyományos kézi csapos (akár több óra csereidő) vagy a kanálszár végére szerelt gyorscsatoló, amellyel a szerelékcsere akár a fülkéből, 1 percen belül elvégezhető.",
        ],
        sections: [
          {
            heading: "Hidraulikus munkahengerek (egyenes vonalú végrehajtók)",
            paragraphs: [
              "A hidraulikus munkahengerek a hidraulikus energiát egyenes vonalú mechanikai mozgássá alakítják át. Két alapvető típusuk az egyszeres és a kettős működésű henger.",
            ],
            bullets: [
              "Egyszeres működésű henger: egyetlen csatlakozónyílása van, a folyadéknyomás csak az egyik munkatérre hat; a visszafutást külső erő (pl. a teher súlya) vagy beépített rugó végzi (készül teleszkópos kivitelben is). Fő részei (7 elem): 1. hengercső, 2. dugattyú tömítéssel, 3. dugattyúrúd rugóval, 4. hátsó hengerfedél, 5. első hengerfedél, 6. munkatér, 7. kilevegőztetett tér.",
              "Kettős működésű henger: két csatlakozónyílással rendelkezik (8. előre + és 9. hátra − mozgáshoz), mindkét irányban hidraulikusan hajtott. Változatai: egyoldali dugattyúrudas (a dugattyúfelület nagyobb a gyűrűfelületnél), kétoldali (átmenő) dugattyúrudas (egyforma felületek), differenciálhenger (szokásos felületviszony A₁/A₂ = 2:1), kettős működésű teleszkópos henger, valamint egy- vagy kétoldali (akár állítható) véghelyzet-fékezésű henger. Fő részei (9 elem): 1. hengercső, 2. dugattyú, 3. dugattyúrúd, 4. hátsó hengerfedél, 5. első hengerfedél, 6. dugattyútömítések, 7. dugattyúrúd-tömítés, 8–9. csatlakozók.",
            ],
          },
          {
            heading: "Hidromotorok és szögelfordulást végző végrehajtók",
            bullets: [
              "Hidromotorok működése: a szivattyú által létrehozott hidraulikus energiát folyamatos forgó mechanikai mozgássá alakítják. Állandó nyelési térfogat mellett a fordulatszám a térfogatáramtól, a forgatónyomaték az üzemi nyomástól függ. Több szivattyútípus (pl. fogaskerekes, axiáldugattyús) átalakítás nélkül vagy kisebb módosítással hidromotorként is működhet, míg mások (pl. radiáldugattyús szivattyúk) nem.",
              "Hidromotorok csoportosítása: egy- vagy két forgásirányú; állandó vagy változtatható nyelési térfogatú; alacsony, illetve nagy fordulatszámú.",
              "1. Forgató henger (szögelfordulás): 1. henger, 2. fogaslécként kialakított dugattyúrúd, 3. fogaskerék, 4. lökethatároló ütköztető csavar (pl. rakodódaru gémoszlopának fordítása).",
              "2. Lengőmotor (szögelfordulás): 1. lapát, 2. ház, 3. tengely, 4. tömítőlap, 5. rugó, 6. szektorzár, 7. be- és elvezető csatornák (pl. markolókanál/szerelék forgatása).",
            ],
          },
          {
            heading: "Szerelékek fajtái, hidraulikus csőcsatlakozások és gyorscsatoló",
            bullets: [
              "Jellemző rakodógép-szerelékek: szabvány és egyengető markolókanál, 4 az 1-ben kanál, rácsos kanál, hókanál, lapos hólapát, hófúvó, keverő- és betonkeverő kanál, raklapvilla, hidraulikus villa, körbálatüske, bálafogó, hordófogó, rönkfogó, trágyavilla, homokszóró, utcaseprő, talajfúró, konténeremelő, kosaras személyemelő.",
              "Hidraulikus cső- és tömlőcsatlakozások: csavaros (külső/belső menetes), csőcsatlakozó (vágógyűrűs csavarzathoz), peremes (SAE-karimához), vágógyűrűs, karmantyús (szimmetrikus/aszimmetrikus) és hüvelyes csatlakozó.",
              "Hidraulikus gyorscsatlakozók: gyorsan létrehozható és oldható kötések, mechanikus visszacsapó szeleppel vagy anélkül. A visszacsapó szelep nyomásmentes állapotban lehetővé teszi az oldást anélkül, hogy a hidraulikaolaj kifolyna.",
              "Mechanikus és hidraulikus szerelék-gyorscsatoló: a hagyományos kézi csapos rögzítés cseréje akár több óra is lehet. A kanálszár végéhez csuklósan csatlakozó gyorscsatolóval a csere akár a fülkéből, 1 percen belül elvégezhető: a csatoló elülső horgát a szerelék gép felőli csapjába akasztja a kezelő, megemeli, ekkor a hátsó csapok a hátsó horgokba csúsznak, majd a kezelő hidraulikusan vagy kézzel lezárja a hátsó horgot. Leoldás fordított sorrendben történik.",
            ],
          },
        ],
        quiz: [
          {
            id: "B-17-q1",
            question: "Mitől függ egy állandó nyelési térfogatú hidromotor fordulatszáma, illetve forgatónyomatéka?",
            options: [
              "Fordulatszáma a térfogatáramtól, forgatónyomatéka az üzemi nyomástól függ",
              "Fordulatszáma a nyomástól, forgatónyomatéka az olaj hőmérsékletétől függ",
              "Mindkettő kizárólag a tartály méretétől függ",
              "Mindkettő állandó, nem szabályozható",
            ],
            correctIndex: 0,
            explanation: "Állandó nyelési térfogatú hidromotornál a fordulatszám a beáramló térfogatáram nagyságától, a leadott forgatónyomaték pedig az üzemi nyomástól függ.",
          },
          {
            id: "B-17-q2",
            question: "Mennyi a differenciálhenger szokásos dugattyúfelület-viszonya (A₁/A₂)?",
            options: [
              "1 : 1",
              "2 : 1",
              "5 : 1",
              "10 : 1",
            ],
            correctIndex: 1,
            explanation: "A differenciálhengerek (kettős működésű, egyoldali dugattyúrudas hengerek speciális változata) szokásos felületviszonya 2:1 (A₁/A₂ = 2/1).",
          },
          {
            id: "B-17-q3",
            question: "Mi a visszacsapó szeleppel ellátott hidraulikus gyorscsatlakozó fő előnye?",
            options: [
              "Növeli a szivattyú nyomását",
              "Csökkenti az olaj viszkozitását",
              "Nyomásmentes állapotban lehetővé teszi a kötés oldását anélkül, hogy az olaj kifolyna",
              "Helyettesíti a nyomáshatároló szelepet",
            ],
            correctIndex: 2,
            explanation: "A mechanikus visszacsapó szelep megakadályozza a hidraulikafolyadék kifolyását, amikor nyomásmentes állapotban szétkapcsoljuk a gyorscsatlakozót.",
          },
          {
            id: "B-17-q4",
            question: "Mennyi idő alatt végezhető el a munkaszerelék cseréje a fülkéből kezelhető gyorscsatoló segítségével?",
            options: [
              "Legalább 2–3 óra alatt",
              "Körülbelül 30 perc alatt",
              "Csak szakszervizben, daru segítségével",
              "Akár 1 percen belül",
            ],
            correctIndex: 3,
            explanation: "Míg a hagyományos kézi csapos szerelékcsere több óráig is eltarthat, a gyorscsatolóval akár a gép fülkéjéből, egy percen belül elvégezhető a szerelékcsere.",
          },
        ],
      },
      {
        id: "B-18",
        number: 18,
        title: "A munkagépek stabilizálásának folyamata, műszaki megoldásai, stabilitást befolyásoló tényezők és üzemeltetési tilalmak",
        subQuestions: [
          "Beszéljen a munkagépek stabilizálásának folyamatáról, műszaki megoldásairól!",
          "Mi befolyásolja a gépek stabilitását?",
          "Milyen esetben nem üzemeltethetjük a munkagépeket?",
        ],
        keyPoints: [
          "Munkavégzés előtt a munkagépet a hidraulikus támaszok (támasztólábak, kitámasztó támok vagy támasztó tolólap) működtetésével vízszintes helyzetbe kell állítani; négy támos rendszerrel a gumikerekes kotró teljesen a támokra emelhető.",
          "A felső- és alsóváz közötti elfordulást és terhelésátadást görgős, golyóskoszorús (egy-/kétsoros) vagy hengergörgős támasztóberendezés biztosítja.",
          "Gyenge teherbírású talajon a felületi nyomás csökkentésére a gép tartozékát képező, igazolt teherbírású gyári teherelosztó lemezt (talpaló alátétet) kell alkalmazni.",
          "A stabilitást befolyásolja a talaj teherbírása és állapota (felázás, árok, rézsű/omlásveszély), a vízszintes felállítás, az ellensúlyok tömege és elhelyezése, a szélterhelés és a felsőváz forgásából adódó dinamikus erők.",
          "Tilos a gépet üzemeltetni, ha a stabilizálás nem megoldható (pl. felázott, omlásveszélyes talaj), ha az ellensúlyokat megváltoztatták, ha nincs fővizsgálat új telepítési helyen, ha nem biztosított a 0,6 m szabad távolság (2 m magasságig) elkerítés nélkül, vagy ha együttes emelésnél bármelyik gép akaratlan elmozdulása nem zárható ki.",
        ],
        sections: [
          {
            heading: "A munkagépek stabilizálásának folyamata és műszaki megoldásai",
            bullets: [
              "Vízszintezés és kitámasztás: a munkavégzés megkezdése előtt a gépet a hidraulikus működésű támaszok (támasztólábak, kitámasztó támok, illetve támasztó tolólap) működtetésével vízszintes helyzetbe kell állítani.",
              "Miért szükséges gumikerekes gépeknél: a gumiabroncsok (még ikerkerékkel is) kis felületen fekszenek fel és rugalmasan deformálódnak, a felsőváz körülfordulása pedig állékonysági problémát okoz. Az egypáros tám a terheltebb hátsó részt emeli meg; a négy támos rendszer a teljes gépet a támokra emelve ad stabil alátámasztást (egyes kotrókon a hátsó lábak kereszt- és hosszanti irányban is letámaszthatók).",
              "Felső- és alsóváz közötti támasztóberendezés: átadja a felsőváz terhelését az alsóváznak és biztosítja a szabad körülfordulást (univerzális forgókotróknál görgős, hidraulikus kotróknál egy- vagy kétsoros golyóskoszorú, illetve hengergörgős kivitel).",
              "Teherelosztó lemez (talpaló alátét): nem megfelelő talajstabilitásnál gyári talpaló alátétekkel növeljük a felfekvési felületet és csökkentjük a felületi nyomást. Az alátétek az emelőgép tartozékát képezik, teherbírásukat igazolni kell (számítással, ellenőrzéssel vagy szakértővel), és az üzemeltetőnek utasítást kell adnia a kezelőnek a megválasztásukhoz.",
            ],
          },
          {
            heading: "A gépek stabilitását befolyásoló tényezők és telepítési szabályok",
            bullets: [
              "Stabilitást befolyásoló tényezők: a talaj teherbíró képessége és szerkezete (felázás, árok, rézsű, omlásveszély); az erőfelvevő csatlakozási pontok állapota; a vízszintes felállítás és teherelosztó alátétek mérete; a felsőváz forgásából és a munkavégzésből eredő reakcióerők; a gép ellensúlyainak tömege és elhelyezése; a szélterhelés és egyéb környezeti hatások.",
              "Emelőgépek telepítésének fő szabályai: szerelési/telepítési terv és használati utasítás szerint, csak képesített és gyakorlott szerelők végezhetik; szerelésről naplót kell vezetni; szerelés csak alkalmas (szükség esetén talajmechanikailag igazolt) helyen és kész erőfelvevő pontokon kezdhető meg; új telepítési helyen üzembe helyezés előtt fővizsgálat kötelező!",
              "Villamos és környezeti előírások: érintésvédelem (szabadtéren villámvédelem is) mérési jegyzőkönyvvel igazolva; táplálás csak szakaszolható és biztosított hálózatról; közterület és kis-/nagyfeszültségű szabadvezeték közelében emeléstechnológiai utasítás és az üzemeltető (pl. áramszolgáltató) írásbeli jóváhagyása, valamint jelölt és megvilágított elkerítés szükséges.",
              "Szabad biztonsági távolság: a helyét rendeltetésszerűen változtató emelőgép emeléssel ellentétes oldalán a kinyúló mozgó vagy álló részektől a talajszint felett 2 m magasságig legalább 0,6 m szabad távolság kell; ennek hiányában elkerítéssel kell kizárni a személyforgalmat.",
            ],
          },
          {
            heading: "Milyen esetekben NEM üzemeltethetjük a munkagépeket (tilalmak)?",
            bullets: [
              "Ha a gép stabilizálása még teherelosztó alátétekkel sem oldható meg (pl. erősen felázott, omlásveszélyes árok- vagy rézsűparti talaj).",
              "Tilos az emelőgép állékonyságát biztosító ellensúlyok nagyságát és elhelyezését megváltoztatni (a helyszínen készített súlyok tömege sem változhat meg idővel).",
              "Ha a szereléshez nem az előírt alkatrészeket, kötőelemeket használták, vagy ha a szerelés megszakításakor a részlegesen szerelt gép állékonysága nincs biztosítva.",
              "Ha új telepítési helyen elmaradt a fővizsgálat, vagy hiányzik az érintésvédelmi/villámvédelmi mérési jegyzőkönyv, illetve a szélsebesség meghaladja a megengedett korlátot.",
              "Egymás mozgástartományában/hatósugarában működő emelőgépek csak írásos, igazoltan ismertetett emeléstechnológiai utasítás alapján üzemeltethetők; olyan emelőgépekkel pedig, amelyek bármelyikén az akaratlan elmozdulás nem zárható ki, TILOS együttes emelést végezni!",
              "Általános üzemeltetési tilalmak (más tételekkel összhangban): hibás biztonsági berendezés, 18 m/s feletti szél, rossz látási viszonyok (köd, erős hóesés), megfelelő képesítés vagy gépnapló-bejegyzés hiánya.",
            ],
          },
        ],
        quiz: [
          {
            id: "B-18-q1",
            question: "Legalább mekkora szabad távolságot kell biztosítani a helyét változtató emelőgép emeléssel ellentétes oldalán (2 m magasságig), ha nincs elkerítés?",
            options: [
              "0,2 m",
              "0,6 m",
              "1,5 m",
              "3,0 m",
            ],
            correctIndex: 1,
            explanation: "A talajszint felett 2 m magasságig legalább 0,6 m szabad távolságot kell hagyni a kinyúló mozgó vagy álló részektől; ennek hiányában elkerítéssel kell megakadályozni a személyforgalmat.",
          },
          {
            id: "B-18-q2",
            question: "Milyen vizsgálatot kell kötelezően elvégezni új telepítési helyen felállított emelőgép üzembe helyezése előtt?",
            options: [
              "Fővizsgálatot",
              "Elég egy műszakos szemrevételezés",
              "Csak a fékpróbát",
              "Semmilyen vizsgálat nem szükséges",
            ],
            correctIndex: 0,
            explanation: "Új telepítési helyen felállított emelőgép üzembe helyezése előtt az emelőgép fővizsgálatát kötelező elvégezni.",
          },
          {
            id: "B-18-q3",
            question: "Mi a teendő, ha a talaj annyira felázott vagy omlásveszélyes (árok, rézsű), hogy még talpaló alátétekkel sem biztosítható a gép stabilizálása?",
            options: [
              "Fél terheléssel, lassan szabad dolgozni",
              "Több ellensúlyt kell tenni a gépre",
              "A munkagépet nem szabad használni (üzemeltetése tilos)",
              "Két gép együttes emelésével kell megoldani a feladatot",
            ],
            correctIndex: 2,
            explanation: "Ha a gép biztonságos stabilizálása nem oldható meg, a munkagépet nem szabad használni.",
          },
          {
            id: "B-18-q4",
            question: "Mikor TILOS két emelőgéppel együttes emelést végezni?",
            options: [
              "Ha mindkét gép hidraulikus kitámasztású",
              "Ha van emeléstechnológiai utasítás",
              "Ha a gépek együttes teherbírása meghaladja a teher tömegét",
              "Ha bármelyik emelőgépen az akaratlan elmozdulás nem zárható ki",
            ],
            correctIndex: 3,
            explanation: "Olyan emelőgépekkel, amelyek bármelyikén az akaratlan elmozdulás nem zárható ki, szigorúan tilos együttes emelést végezni.",
          },
        ],
      },
      {
        id: "B-19",
        number: 19,
        title: "Hulladék és veszélyes hulladék fogalma, veszélyes tulajdonságai, gyűjtése, tárolása, kezelése és elszállítása",
        subQuestions: [
          "Mit nevezünk hulladéknak?",
          "Mi a veszélyes hulladék fogalma?",
          "Milyen veszélyes tulajdonságokkal rendelkeznek ezek az anyagok?",
          "Beszéljen a hulladékok gyűjtéséről, tárolásáról, kezeléséről és elszállításáról!",
        ],
        keyPoints: [
          "A hulladékról szóló 2012. évi CLXXXV. törvény 2. § (1) szerint hulladék: bármely anyag vagy tárgy, amelytől birtokosa megválik, megválni szándékozik vagy megválni köteles.",
          "Veszélyes hulladék: a törvény 1. mellékletében meghatározott veszélyességi jellemzők (pl. HP 1 robbanásveszélyes, HP 2 oxidáló) legalább egyikével rendelkező hulladék; ha a hulladék összetétele ismeretlen, veszélyes hulladékként kell kezelni!",
          "Környezetre veszélyes tulajdonságok: mérgező, fertőző, tűz- és robbanásveszélyes, mutagén, korrozív, radioaktív, valamint oxidáló (HP 2).",
          "A hulladékgyűjtés kettős funkciója: környezetvédelmi (szennyezéssé válás megakadályozása) és gazdasági (elkülönített frakciók keveredésének megakadályozása). A munkahelyen a termelési és kommunális hulladékot elkülönítve kell gyűjteni; a bomló/szerves hulladék tartályait naponta be kell gyűjteni és tisztítani, a tárolóhelyről legalább hetente kétszer el kell szállítani.",
          "Veszélyes hulladék gyűjtőhelyei: munkahelyi gyűjtőhely, üzemi gyűjtőhely, speciális gyűjtőhely, hulladékgyűjtő udvar és tárolótelep.",
          "A hulladékkezelés technológiai lánca: Hulladék → Gyűjtés → Szállítás → Előkezelés → Hasznosítás (újrahasználat / újrahasznosítás) → Ártalmatlanítás (égetés, fizikai-kémiai, biológiai) → Lerakás. A veszélyes hulladékot keletkezésétől ártalmatlanításáig részletes dokumentáció kíséri (anyagmérleg, üzemnapló, nyilvántartás), szállítása csak engedéllyel rendelkező szakcéggel, zárt, csepegés- és szegletmentes, vészhelyzeti felszereléssel ellátott járművel történhet.",
        ],
        sections: [
          {
            heading: "A hulladék és a veszélyes hulladék fogalma, veszélyességi tulajdonságai",
            paragraphs: [
              "A 2012. évi CLXXXV. törvény a hulladékról 2. § (1) bekezdése határozza meg az alapfogalmakat: hulladék bármely anyag vagy tárgy, amelytől birtokosa megválik, megválni szándékozik vagy megválni köteles (a felhasználás során megmaradó, nem végtermékké váló anyagok). Veszélyes hulladék az 1. mellékletben meghatározott veszélyességi jellemzők legalább egyikével rendelkező hulladék.",
            ],
            bullets: [
              "Környezetre veszélyes hulladékok tulajdonságai: mérgező, fertőző, tűz- és robbanásveszélyes, mutagén, korrozív, radioaktív. Fontos szabály: ha a hulladék bármely felsorolt tulajdonsággal bír, vagy összetétele ismeretlen, veszélyes hulladékként kell kezelni!",
              "Törvényi példák (HP kódok): HP 1 „Robbanásveszélyes” (kémiai reakcióval környezetkárosító sebességű/nyomású gázt fejleszt, pl. pirotechnikai, önreaktív, szerves peroxid – H200–H204, H240, H241); HP 2 „Oxidáló” (oxigén biztosításával más anyag égését okozza/elősegíti – H270, H271, H272).",
              "Technológiai eredet szerinti csoportosítás: növényi és állati eredetű (pl. cserzőüzemi iszap, szappangyártás lúgos maradéka); ásványi eredetű (vörösiszap, azbesztpor, kohászati salakok/porok); kémiai eljárásból származó (galvániszap, savak, halogénezett oldószerek, fáradt olajok, robbanóanyagok); települési, intézményi és speciális kórházi veszélyes hulladékok.",
            ],
          },
          {
            heading: "Hulladékok gyűjtése és tárolóhelyei",
            paragraphs: [
              "A gyűjtés két alapfunkciója a környezetvédelmi érdek (ne váljon szennyező anyaggá) és a gazdasági érdek (az elkülönített hulladékok ne keveredjenek).",
            ],
            bullets: [
              "Települési hulladék gyűjtése: telken belüli kukák, közterületi gyűjtőszigetek, hulladékudvarok (másodnyersanyagok, darabos hulladékok, lakossági veszélyes hulladékok – elem, akku, gyógyszer, festék, fénycső –, bontási hulladék), mobil veszélyeshulladék-gyűjtés.",
              "Termelési hulladék gyűjtése munkahelyen: a nem veszélyes termelési és a kommunális szilárd hulladékot elkülönítve kell gyűjteni. A bomló, szerves vagy bűzös hulladékot fedett, résmentes, mosható, fertőtleníthető, pormentes ürítésű tartályban/konténerben kell tartani; a tartályokat naponta be kell gyűjteni és tisztítani, a tárolóhelyről legalább hetente kétszer el kell szállítani, a tárolóhelyet legalább hetente kétszer tisztítani, fertőtleníteni (szükség esetén rovar-/rágcsálóirtás). A tárolóhely rendelkezzen vízvételi, szennyvízkiöntő és járművel megközelíthető lehetőséggel.",
            ],
            table: {
              headers: ["Veszélyes hulladék gyűjtőhelye", "Rendeltetése és jellemző alkalmazása"],
              rows: [
                ["Munkahelyi gyűjtőhely", "A keletkezés helyén kialakítva (kisebb üzemek, építkezések)"],
                ["Üzemi gyűjtőhely", "Saját telephelyen létesített terület/építmény saját veszélyes hulladékra (nagyobb termelőüzemek)"],
                ["Speciális gyűjtőhely", "Lakossági speciális veszélyes hulladékokra (pl. lejárt gyógyszer, elem/akkumulátor)"],
                ["Hulladékgyűjtő udvar", "Lakossági és termelőknél kis mennyiségben keletkező veszélyes hulladékokra"],
                ["Tárolótelep", "Üzemi gyűjtőhelyen tovább nem tartható, illetve technológia hiányában nem hasznosítható/ártalmatlanítható veszélyes hulladékokra"],
              ],
            },
          },
          {
            heading: "Hulladékok kezelése, hasznosítása, ártalmatlanítása és elszállítása",
            bullets: [
              "Hulladékkezelés technológiai rendszere: Hulladék → Gyűjtés (szelektív/kevert) → Szállítás (egy-/kétütemű) → Előkezelés (fizikai/kémiai) → Hasznosítás (fizikai/kémiai) → Ártalmatlanítás (termikus/biológiai) → Lerakás (rendezett, biztonságos).",
              "Hasznosítás: újrahasználat (tulajdonság változtatása nélkül) vagy újrahasznosítás (fizikai, kémiai, biológiai átalakítással másodnyersanyaggá, energiahordozóvá). Előnyei: nyersanyag-takarékosság, kisebb energiafelhasználás és környezetterhelés, kevesebb lerakandó hulladék. Részbeni feldolgozás a komposztálás (szerves anyagból talajjavító komposzttrágya).",
              "Ártalmatlanítás és végleges elhelyezés: veszélyes hulladéknál engedélyezett lerakótelepen végleges lerakás vagy termikus (égetés – szűrőberendezésekkel), fizikai-kémiai, biológiai eljárások (hatósági engedéllyel). Rendes végleges elhelyezés a rendezett lerakás (hulladék letakarása földdel, törmelékkel vagy salakkal/hamuval, befüvesítés; hátránya, hogy a szerves anyag hasznosítás nélkül bomlik el).",
              "Veszélyes hulladék nyilvántartása és szállítása: a keletkezéstől az ártalmatlanításig részletes kísérődokumentáció szükséges. A termelő köteles anyagmérleget készíteni (bemenő anyag, termék, veszélyes hulladék mennyisége és összetétele), üzemnaplót vezetni, valamint nyilvántartást és adatszolgáltatást teljesíteni. A szállítás speciális dobozos, zárt felépítményű, csepegés- és szegletmentes, mosható, fertőtleníthető, vészhelyzeti tartozékokkal (zsákok, fóliák, seprű, védőeszközök) ellátott járművekkel, jogszabályi engedéllyel rendelkező szállító és kezelő szakcég bevonásával történhet.",
            ],
          },
        ],
        quiz: [
          {
            id: "B-19-q1",
            question: "Hogyan kell kezelni a munkahelyen keletkező olyan hulladékot, amelynek összetétele ismeretlen?",
            options: [
              "Kommunális hulladékként a közös konténerbe tehető",
              "Veszélyes hulladékként kell kezelni",
              "Beleönthető a csatornába hígítás után",
              "Elég félretenni a telephely sarkába",
            ],
            correctIndex: 1,
            explanation: "Ha egy hulladék bármely veszélyességi tulajdonsággal bír, vagy az összetétele ismeretlen, kötelezően veszélyes hulladékként kell kezelni.",
          },
          {
            id: "B-19-q2",
            question: "Milyen gyakran kell begyűjteni, illetve a tárolóhelyről elszállítani a bomló, szerves termelési hulladékot?",
            options: [
              "Naponta begyűjteni (és tartályát tisztítani), és legalább hetente kétszer elszállítani",
              "Hetente egyszer begyűjteni és havonta elszállítani",
              "Kéthetente begyűjteni és negyedévente elszállítani",
              "Csak akkor, amikor megtelik a konténer",
            ],
            correctIndex: 0,
            explanation: "A bomló, szerves vagy bűzös termelési hulladék fedett, résmentes tartályait naponta be kell gyűjteni és tisztítani, a tárolóhelyről pedig legalább hetente kétszer el kell szállítani és a tárolóhelyet fertőtleníteni.",
          },
          {
            id: "B-19-q3",
            question: "Melyik a veszélyes hulladékok szállítására szolgáló jármű kötelező kialakítása?",
            options: [
              "Nyitott platós teherautó ponyva nélkül",
              "Bármilyen személygépkocsi csomagtartója",
              "Speciális dobozos, zárt felépítményű, csepegés- és szegletmentes, mosható, fertőtleníthető, vészhelyzeti felszereléssel ellátott tehergépkocsi",
              "Billenőplatós dömper",
            ],
            correctIndex: 2,
            explanation: "Veszélyes hulladék csak engedélyes szakcéggel, zárt, dobozos, csepegés- és szegletmentes, könnyen mosható és fertőtleníthető, vészhelyzeti tartozékokkal (zsák, fólia, seprű, védőeszközök) felszerelt járművel szállítható.",
          },
          {
            id: "B-19-q4",
            question: "Mit jelent a hulladékhasznosításon belül az „újrahasználat” és az „újrahasznosítás” közötti különbség?",
            options: [
              "Mindkettő a hulladék elégetését jelenti",
              "Az újrahasználat csak fémekre, az újrahasznosítás csak papírra vonatkozik",
              "Az újrahasznosítás tilos veszélyes hulladékoknál, az újrahasználat kötelező",
              "Újrahasználatnál tulajdonságaik megváltoztatása nélkül, újrahasznosításnál fizikai, kémiai vagy biológiai kezeléssel vezetik vissza az anyagot",
            ],
            correctIndex: 3,
            explanation: "Újrahasználat során a hulladékot közvetlenül, tulajdonságainak megváltoztatása nélkül, míg újrahasznosításkor fizikai, kémiai vagy biológiai kezeléssel vezetik vissza a termelési vagy szolgáltatási folyamatba.",
          },
        ],
      },
      {
        id: "B-20",
        number: 20,
        title: "Teendők váratlan üzemzavar esetén, üzemzavar okai, a gép kizárása és dokumentációs kötelezettségek",
        subQuestions: [
          "Mi a teendője, ha a munkagépe üzemzavar miatt váratlanul leáll?",
          "Milyen okokból következhet be üzemzavar?",
          "Hogyan biztosítja, hogy az elromlott gépet ne használhassák?",
          "Milyen dokumentációs kötelezettsége van ez esetben?",
        ],
        keyPoints: [
          "Váratlan meghibásodás vagy áramkimaradás esetén azonnal figyelmeztető hangjelzést kell adni (ha a kürt nem működik, hangos szóval figyelmeztetni a közelben lévőket!).",
          "Meg kell kísérelni a teher és a merev teherfelvevő eszköz biztonságos letételét, a gépet rögzíteni kell, és meg kell akadályozni az önműködő visszaindulást az energiaellátás visszatérésekor.",
          "Az elromlott gép használatát meg kell akadályozni: kezelőelemek kikapcsolt állásba, motor leállítása, indítókulcs kivétele, áramtalanítás (főkapcsoló kikapcsolt állapotban lezárható), szél elleni biztosítás szabadban, figyelmeztető tábla kihelyezése („Meghibásodott – nem használható!”) és a gép körbekerítése.",
          "Üzemzavar fő okai: a belső égésű motor, a hidraulikus rendszer (pl. tömlő/cső tönkremenetele), a csapágyak, a tengelyek, a szerelékek meghibásodása, géptörés vagy energiaellátás-kimaradás.",
          "Dokumentációs és jelzési kötelezettség: azonnal értesíteni kell a felettes vezetőt, és a meghibásodást (majd később az elhárítás tényét is) rögzíteni kell az emelőgépnaplóban vagy a munkagépnaplóban.",
        ],
        sections: [
          {
            heading: "Azonnali teendők váratlan üzemzavar vagy energiaellátás-kimaradás esetén",
            bullets: [
              "1. Figyelmeztetés: azonnal figyelmeztető hangjelzést kell adni; ha a hangjelző berendezés nem működtethető (pl. áramkimaradás miatt), hangos szóval kell figyelmeztetni a környezetben tartózkodókat.",
              "2. Rögzítés és visszaindulás megakadályozása: rögzíteni kell a gépet, a kezelőelemeket kikapcsolt/nulla állásba kell helyezni, és meg kell akadályozni, hogy az áram visszatérésekor a berendezés önmagától újrainduljon.",
              "3. Teher biztonságos letétele: meg kell kísérelni a megemelt teher és a merev teherfelvevő eszköz biztonságos lehelyezését, a gépet a használati utasítás szerinti biztonságos (üzemszüneti) helyzetbe hozni.",
              "4. Elkerítés és jelentés: körbe kell keríteni a meghibásodott (emelő)gépet, értesíteni kell a felettes vezetőt, és a hibát be kell jegyezni a gépnaplóba / emelőgépnaplóba.",
            ],
          },
          {
            heading: "Az üzemzavar lehetséges okai",
            bullets: [
              "A belső égésű motor meghibásodása.",
              "A hidraulikus rendszer meghibásodása (pl. hidraulikacső/-tömlő elrepedése, szivattyú- vagy szelephiba).",
              "A csapágyak meghibásodása.",
              "A tengelyek meghibásodása, géptörés.",
              "A szerelékek meghibásodása.",
              "Az energiaellátás megszűnése (pl. áramkimaradás, akkumulátor- vagy üzemanyag-ellátási hiba).",
            ],
          },
          {
            heading: "A meghibásodott gép használatának megakadályozása és a dokumentációs kötelezettség",
            bullets: [
              "Használat és illetéktelen indítás megakadályozása: a terhet és a merev teherfelvevőt biztonságosan lehelyezni; a gépet az előírt üzemszüneti helyzetbe állítani; a kezelőelemeket kikapcsolt állásba tenni; belső égésű motort leállítani; szabadban lévő emelőgépnél szélterhelés elleni rögzítéseket/biztosításokat felhelyezni.",
              "Zárás és jelölés: az indítókulcsot kivenni; a gépet áramtalanítani és lehetőség szerint a főkapcsolót kikapcsolt állapotban lakattal/biztonsági zárral lezárni; figyelmeztető táblát/feliratot kihelyezni („A gép meghibásodott, nem használható!”); szükség esetén a gépet körbekeríteni.",
              "Dokumentációs és jelzési kötelezettség: a gépkezelő köteles a hibát azonnal jelezni a felettes vezetőjének, továbbá rögzíteni az emelőgépnaplóban (emelőgépeknél kötelező) vagy más gépeknél a gépnaplóban / munkagépnaplóban. A gép csak a hiba szakszerű elhárítása és annak naplóba történő bejegyzése után helyezhető újra üzembe.",
            ],
          },
        ],
        quiz: [
          {
            id: "B-20-q1",
            question: "Mi az első teendője a gépkezelőnek, ha a munkagép üzem közben hirtelen meghibásodik vagy elmegy az áram?",
            options: [
              "Elhagyja a munkaterületet és elmegy szerszámért",
              "Azonnal figyelmeztető hangjelzést ad (ha az nem működik, hangos szóval figyelmezteti a környezetében lévőket)",
              "Megpróbálja többször újraindítani teljes gázzal",
              "A levegőben hagyja a terhet és kikapcsolja a világítást",
            ],
            correctIndex: 1,
            explanation: "Üzemzavar vagy áramkimaradás esetén először figyelmeztető hangjelzéssel – annak működésképtelenségekor hangos szóval – figyelmeztetni kell a közelben tartózkodókat.",
          },
          {
            id: "B-20-q2",
            question: "Hogyan kell megakadályozni, hogy a meghibásodott munkagépet mások használják vagy véletlenül újrainduljon?",
            options: [
              "Elég egy cetlit tenni a műszerfalra, a kulcs maradhat a gyújtáskapcsolóban",
              "Csak a rögzítőféket kell behúzni",
              "Indítókulcs kivétele, áramtalanítás (főkapcsoló lezárása), figyelmeztető tábla kihelyezése és szükség esetén körbekerítés",
              "Elég szólni a mellette álló kollégának",
            ],
            correctIndex: 2,
            explanation: "A meghibásodott gépet áramtalanítani kell, az indítókulcsot ki kell venni, a főkapcsolót lehetőség szerint kikapcsolt állásban le kell zárni, ki kell táblázni („nem használható”) és szükség esetén körbe kell keríteni.",
          },
          {
            id: "B-20-q3",
            question: "Milyen dokumentációs és jelzési kötelezettsége van a gépkezelőnek üzemzavar esetén?",
            options: [
              "Jelezni a felettes vezetőnek és bejegyezni a meghibásodást az emelőgépnaplóba (vagy gépnaplóba)",
              "Csak a műszak végén szóban megemlíteni a következő műszaknak",
              "Csak akkor kell naplózni, ha személyi sérülés is történt",
              "Csak a szervizkönyvbe írhat a karbantartó, a kezelő nem jegyezhet be semmit",
            ],
            correctIndex: 0,
            explanation: "A gépkezelő köteles azonnal értesíteni a felettes vezetőjét, és a meghibásodást (majd később a javítás tényét is) rögzíteni kell az emelőgépnaplóban vagy gépnaplóban.",
          },
        ],
      },
      {
        id: "B-21",
        number: 21,
        title: "A gép műszak végi szabályos leállítása, állagmegóvása és a munkaterület biztosítása",
        subQuestions: [
          "Hogyan történik a gép műszak végi szabályos leállítása?",
          "Milyen teendői vannak a gép állagmegóvásával kapcsolatban?",
        ],
        keyPoints: [
          "Műszak végén (vagy ha a kezelő elhagyja a gépet): a kijelölt tárolóhelyre kell állni, a terhet és a merev teherfelvevőt biztonságosan le kell tenni, a gépet az előírt üzemszüneti helyzetbe állítani, a kezelőelemeket kikapcsolt állásba tenni, és a belső égésű motort leállítani.",
          "Szabadban lévő emelőgépnél fel kell helyezni a szélterhelésből eredő elmozdulás elleni biztosításokat; villamos üzemű gépet le kell választani a hálózatról és a főkapcsolót kikapcsolt helyzetben lakattal (biztonsági zárral) le kell zárni.",
          "Illetéktelen használat ellen a gépet áramtalanítani kell, az indítókulcsot ki kell venni és a tárolóhelyére kell tenni.",
          "Állagmegóvási teendők: a gép megtisztítása a portól, sártól (óvva az elektromos és vízre/tisztítószerre érzékeny részeket!), tiszta és száraz helyre állítás (az esetleges folyadékfolyások észleléséhez!), üzemanyagtartály feltöltése, elektromos gép töltőhelyre állítása és töltőre csatlakoztatása.",
          "Minden észlelt hibát be kell jegyezni a munkagépnaplóba (emelőgépnél emelőgépnaplóba).",
          "Munkaterület biztosítása nap végén: rendrakás, törmelék/hulladék eltakarítása, munkagödrök befedése, munkaterület körbekerítése, sötétben megvilágítás vagy borostyánsárga villogó, vagyonvédelem; üzemanyaghordókat, áramfejlesztőket tilos levegőbe emelni vagy rájuk szereléket ráengedni!",
        ],
        sections: [
          {
            heading: "A gép műszak végi szabályos leállításának lépései",
            bullets: [
              "1. Kijelölt tárolóhely: a munka befejezése után a géppel a kijelölt tárolóterületre – tiszta, száraz helyre – kell állni.",
              "2. Teher és gép alaphelyzete: a terhet és a merev teherfelvevő eszközt biztonságosan le kell helyezni, a munkagépet pedig a használati utasításban üzemszünetre előírt helyzetbe kell hozni.",
              "3. Kezelőelemek és motor: minden kezelőelemet kikapcsolt állásba kell tenni, belső égésű motorral működő gépnél a motort le kell állítani.",
              "4. Szélbiztosítás és hálózatleválasztás: szabadban lévő emelőgépnél a szélterhelésből eredő elindulás/elmozdulás elleni biztosításokat fel kell helyezni; villamos üzemű gépet le kell választani a hálózatról, és a főkapcsolót kikapcsolt helyzetben biztonsági zárral (lakattal) le kell zárni.",
              "5. Illetéktelen indítás megakadályozása: a gépet minden esetben áramtalanítani kell, az indítókulcsot ki kell venni és a kijelölt tárolóhelyére kell elhelyezni.",
            ],
          },
          {
            heading: "Állagmegóvási teendők és naplózás műszak végén",
            bullets: [
              "Tisztítás: a gépet meg kell tisztítani a portól, sártól, fokozottan ügyelve az elektromos, valamint a vízre és tisztítószerre érzékeny alkatrészek védelmére.",
              "Folyadékszivárgás ellenőrzése: a gépet mindig tiszta, száraz helyre kell állítani, hogy az esetleges olaj-, hűtőfolyadék- vagy üzemanyag-szivárgások azonnal észrevehetők legyenek.",
              "Üzemanyag-feltöltés / akkumulátortöltés: a belső égésű motoros gép üzemanyagtartályát fel kell tölteni (a kondenzvíz-kicsapódás és a következő műszak zavartalan indulása érdekében); az elektromos gépeket a töltőhelyre kell vinni és csatlakoztatni az akkumulátortöltőre.",
              "Hibák rögzítése: minden észlelt hibát és rendellenességet kötelező beírni a munkagépnaplóba (emelőgépeknél az emelőgépnaplóba).",
            ],
          },
          {
            heading: "A munkaterület biztosítása a munkanap végén és éjszakára",
            bullets: [
              "Rendrakás és gödrök védelme: a munka befejezése után rendet kell rakni, el kell takarítani a törmeléket és hulladékot, valamint lehetőség szerint be kell fedni a munkagödröket.",
              "Elkerítés és éjszakai jelölés: a munkaterületet mindenképpen körbe kell keríteni; sötétben biztosítani kell a megvilágítását vagy a veszélyre felhívó borostyánsárga villogó felszerelését.",
              "Vagyonvédelem és kifejezett tilalom: gondoskodni kell a munkaterületen hagyott gépek, berendezések vagyonvédelméről és illetéktelenek elleni biztosításáról. Üzemanyaghordók, áramfejlesztők levegőbe emelése, vagy ezekre a szerelékek ráengedése (mint vagyonvédelmi „megoldás”) szigorúan TILOS!",
            ],
          },
        ],
        quiz: [
          {
            id: "B-21-q1",
            question: "Miért kell műszak végén a munkagépet tiszta, száraz helyre leállítani?",
            options: [
              "Hogy azonnal észrevehetők legyenek az esetleges folyadékfolyások (szivárgások)",
              "Hogy ne kelljen letisztítani a gépet",
              "Mert nedves helyen nem lehet kivenni az indítókulcsot",
              "Csak esztétikai okokból",
            ],
            correctIndex: 0,
            explanation: "A munkagépet minden esetben tiszta, száraz helyre kell állítani, hogy az esetleges olaj- vagy egyéb folyadékfolyásokat azonnal meg lehessen látni.",
          },
          {
            id: "B-21-q2",
            question: "Hogyan kell biztosítani a villamos üzemű munkagépet üzemszünet vagy műszak végi leállítás alkalmával?",
            options: [
              "Elég a vészleállító gombot benyomni",
              "Le kell választani a hálózatról, és a főkapcsolót kikapcsolt helyzetében biztonsági zárral (lakattal) le kell zárni",
              "Feszültség alatt kell hagyni a következő műszakig",
              "Csak a gépfeliratokat kell letakarni",
            ],
            correctIndex: 1,
            explanation: "Villamos üzemű gépet üzemszünetkor le kell választani a hálózatról, és a főkapcsolót kikapcsolt helyzetben biztonsági zárral (lakattal) le kell zárni.",
          },
          {
            id: "B-21-q3",
            question: "Milyen színű villogót kell sötétben felszerelni a munkaterületre, ha a megvilágítás nem megoldott?",
            options: [
              "Kék villogót",
              "Zöld villogót",
              "Borostyánsárga villogót",
              "Fehér stroboszkópot",
            ],
            correctIndex: 2,
            explanation: "Sötétben a körbekerített munkaterület megvilágítását kell biztosítani, vagy veszélyre felhívó borostyánsárga villogót kell felszerelni.",
          },
          {
            id: "B-21-q4",
            question: "Melyik vagyonvédelmi „módszer” kifejezetten TILOS a munkaterületen hagyott üzemanyaghordók és áramfejlesztők esetében?",
            options: [
              "Zárt telephelyen való őrzés",
              "Elkerített, megvilágított területen való tárolás",
              "Zárható konténerben való elhelyezés",
              "A levegőbe emelésük, illetve a munkagép szerelékének ráengedése ezekre",
            ],
            correctIndex: 3,
            explanation: "Üzemanyaghordók, áramfejlesztők levegőbe emelése vagy ezekre a szerelékek ráengedése szigorúan nem megengedett.",
          },
        ],
      },
    ],
  });
})();
