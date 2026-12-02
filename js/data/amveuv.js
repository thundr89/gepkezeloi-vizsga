(function () {
  "use strict";

  window.VIZSGA_DATA.registerModule({
    id: "A",
    shortName: "ÁMVEÜV",
    name: "Általános munkavédelmi és elsősegély-nyújtási ismeretek",
    topics: [
      {
        id: "A-01",
        number: 1,
        title: "A munkavédelem célja, feladatai, területei; munkáltatói és munkavállalói jogok és kötelezettségek",
        subQuestions: [
          "Határozza meg a munkavédelem feladatát, célját, területeit!",
          "Milyen jogai és kötelezettségei vannak a munkáltatónak és a munkavállalónak a munkavédelemmel kapcsolatban?",
        ],
        keyPoints: [
          "A munkavédelem célja a balesetek, foglalkozási ártalmak és foglalkozási megbetegedések megelőzése.",
          "Két fő területe a munkabiztonság (a géppel, munkaeszközzel és munkakörülményekkel foglalkozik) és a foglalkozás-egészségügy (a munkát végző emberrel és a szervezetet érő hatásokkal foglalkozik).",
          "A munkavállalónak 12 alapvető munkavédelmi joga van – mindenhez, amihez a munkavállalónak joga van, a munkáltató köteles biztosítani a feltételeket.",
          "Veszélyeztető utasítás esetén a munkavállaló jogosult megtagadni a végrehajtást, ha saját testi épségét, és köteles megtagadni, ha más testi épségét veszélyezteti.",
          "A munkavállaló köteles biztonságos munkavégzésre alkalmas állapotban dolgozni, az utasításokat betartani, valamint a munkaeszközt, egyéni védőeszközt és munkahelyet rendeltetésszerűen használni.",
          "A munkáltató felelős a tárgyi és személyi feltételek, a szaktevékenységek, az elsősegélynyújtás és a mentési terv biztosításáért, a felülvizsgálatokért és a rendszeres ellenőrzésért.",
        ],
        sections: [
          {
            heading: "A munkavédelem célja, feladatai és területei",
            paragraphs: [
              "A munkavédelem célja a munkabalesetek, a foglalkozási ártalmak és a foglalkozási megbetegedések megelőzése.",
            ],
            bullets: [
              "Munkavédelmi követelmények és ellenőrzés: a követelmények meghatározása, teljesülésük ellenőrzése és az ellenőrzés módjának kialakítása munkavédelmi jogszabályok, szabványok útján.",
              "Balesetmegelőzés helyi feladatai: a helyi balesetmegelőzési feladatok végrehajtása, az ehhez szükséges műszaki és higiénés intézkedések, valamint eszközök biztosítása.",
              "Tájékoztatás és meggyőzés: a munkavédelmi szabályok megismertetése a dolgozókkal, valamint a szabályok szükségességéről való meggyőzés.",
              "Munkabiztonság (1. terület): a munkaeszközzel, géppel, berendezéssel és a munkakörülményekkel foglalkozik. Meghatározza a munkavégzés szabályait, ellenőrzi azok betartását, megelőzi és kivizsgálja a baleseteket, elemzi az okokat, és intézkedik az ismétlődés elkerülésére.",
              "Foglalkozás-egészségügy (2. terület): a munkát végző emberrel és a munkavégzés során a szervezetet érő fizikai és kémiai ártalmakkal foglalkozik, valamint összefoglalja a különféle munkakörök higiénés követelményeit.",
            ],
          },
          {
            heading: "A munkavállaló jogai és kötelezettségei",
            paragraphs: [
              "Alapelv, hogy mindazt, amihez a munkavállalónak joga van, a munkáltató köteles biztosítani.",
            ],
            bullets: [
              "A munkavállaló 12 alapvető joga: alkotmányos alapjog a biztonságos és egészséges munkakörülményekhez; a munkavégzés tárgyi feltételeihez; biztonságos munkaeszközök alkalmazásához; egyéni és kollektív védelemhez; munkavédelmi ismeretekhez, oktatáshoz és eseti tájékoztatáshoz saját anyanyelvén; orvosi vizsgálathoz.",
              "További munkavállalói jogok: veszélyhelyzetben a menekülés lehetőségéhez; veszélyeztető utasítás megtagadásához (saját testi épség veszélyeztetésekor jogosult, más testi épségének veszélyeztetésekor köteles megtagadni); személyes adatok védelméhez (pl. balesetvizsgálatnál); munkáltatói munkavédelmi döntésekben való részvételhez; munkavédelmi képviselő megválasztásához; a nemdohányzók speciális védelméhez.",
              "A munkavállaló kötelezettségei: a munkafeladatokat biztonságos munkavégzésre alkalmas állapotban ellátni; a munkáltatói utasításoknak és tájékoztatásoknak megfelelően eljárni; a munkaeszközt, egyéni védőeszközt és munkahelyet rendeltetésszerűen használni; a munkavédelmi előírásokat megtartani.",
            ],
          },
          {
            heading: "A munkáltató kötelezettségei és ellenőrzési feladatai",
            bullets: [
              "Védekezés és tárgyi-személyi feltételek: a veszélyek elleni védekezés módjának meghatározása, a tárgyi feltételek (létesítmény, munkaeszköz, egyéni védőeszköz) és a személyi feltételek (létszám, oktatás, egészségügyi alkalmasság, szakképzettség, jártasság) biztosítása.",
              "Előírások és szaktevékenységek: a munkafolyamatokra és anyagokra vonatkozó előírások alkalmazása, valamint a munkabiztonsági és munka-egészségügyi szaktevékenységek szakember általi ellátásának biztosítása.",
              "Elsősegély és eljárások: az elsősegélynyújtás feltételeinek biztosítása, mentési terv készítése, valamint az előírt eljárások (kockázatértékelés, munkavédelmi üzembe helyezés, időszakos és soron kívüli szerelői vagy szabványossági felülvizsgálatok, munkabalesetek és foglalkozási megbetegedések kivizsgálása) elvégzése.",
              "Tájékoztatás és érdekképviselet: a munkavállaló által értett nyelven (szükség esetén írásban) történő tájékoztatás a munkaeszköz üzembe helyezéséről és használatáról munkába álláskor, átalakításkor vagy új gépnél; a munkavédelmi képviselő választásának és a dolgozók bevonásának biztosítása.",
              "A munkáltató ellenőrzési kötelezettségei: a munkavállaló biztonságos munkavégzésre alkalmas állapota; a munkaeszközök kezelési utasítás szerinti használata; a meghatározott karbantartások elvégzése; az egyéni és kollektív védőeszközök megfelelő használata és tisztítása; a fegyelem, rend és tisztaság; a szükséges ismeretek alkalmazása; az orvosi vizsgálaton való megjelenés; a testi épséget nem veszélyeztető ruházat viselése; a veszélyt jelentő rendellenességek megszüntetése.",
            ],
          },
        ],
        quiz: [
          {
            id: "A-01-q1",
            question: "Melyik két fő területre tagolódik a munkavédelem?",
            options: [
              "Munkabiztonság és foglalkozás-egészségügy",
              "Tűzvédelem és környezetvédelem",
              "Balesetvizsgálat és elsősegélynyújtás",
              "Gépkezelés és karbantartás",
            ],
            correctIndex: 0,
            explanation: "A munkavédelem két fő területe a munkabiztonság (munkaeszközök, munkakörülmények) és a foglalkozás-egészségügy (a munkát végző ember és a szervezetet érő hatások).",
          },
          {
            id: "A-01-q2",
            question: "Mikor KÖTELES a munkavállaló megtagadni a munkáltatói utasítás végrehajtását?",
            options: [
              "Ha az utasítás túlórával jár",
              "Ha a tevékenységével más személy testi épségét veszélyeztetné",
              "Ha még nincs munkavédelmi képviselő a munkahelyen",
              "Ha az utasítást szóban adták ki",
            ],
            correctIndex: 1,
            explanation: "A munkavállaló jogosult megtagadni az utasítást, ha saját, és köteles megtagadni, ha más testi épségét veszélyeztetné.",
          },
          {
            id: "A-01-q3",
            question: "Melyik terület foglalkozik a munkaeszközzel, géppel, berendezéssel és a balesetek kivizsgálásával?",
            options: [
              "Foglalkozás-egészségügy",
              "Környezetvédelem",
              "Munkabiztonság",
              "Társadalombiztosítás",
            ],
            correctIndex: 2,
            explanation: "A munkabiztonság a munkaeszközökkel, gépekkel, munkakörülményekkel, valamint a balesetek megelőzésével és kivizsgálásával foglalkozik.",
          },
          {
            id: "A-01-q4",
            question: "Az alábbiak közül melyik NEM tartozik a munkáltató ellenőrzési kötelezettségei közé?",
            options: [
              "A munkavállaló biztonságos munkavégzésre alkalmas állapota",
              "Az egyéni és kollektív védőeszközök megfelelő használata és tisztítása",
              "A testi épséget nem veszélyeztető ruházat viselése",
              "A munkavállaló szabadidős sporttevékenységének felügyelete",
            ],
            correctIndex: 3,
            explanation: "A munkáltató ellenőrzési kötelezettsége a munkavégzéssel összefüggő alkalmasságra, gép- és védőeszköz-használatra, karbantartásra, rendre, ruházatra és orvosi vizsgálatra terjed ki.",
          },
        ],
      },
      {
        id: "A-02",
        number: 2,
        title: "Munkahelyek biztonságos kialakítása, munkavédelmi kockázatértékelés és ellenőrzési kötelezettségek",
        subQuestions: [
          "Mutassa be a munkahelyek biztonságos kialakítására vonatkozó általános munkavédelmi követelményeket!",
          "Mutassa be, hogyan történik a munkavédelmi kockázatok felmérése!",
          "Beszéljen a munkáltató ellenőrzési kötelezettségeiről!",
        ],
        keyPoints: [
          "A vészkijáratok csak kifelé, a menekülés irányába nyithatók, kulcsra zárni tilos őket; toló- vagy forgóajtó vészkijáratként nem alkalmazható, és áramkimaradáskor is működő vészvilágítás szükséges.",
          "A termelési és kommunális hulladékot elkülönítve kell gyűjteni; a bomló, szerves hulladék tartályait naponta be kell gyűjteni és tisztítani, a tárolóhelyről pedig legalább hetente kétszer el kell szállítani.",
          "Zárt munkahelyeken a frisslevegő-vételi helyet közúttól legalább 8 m-re, terepszint felett legalább 2,5 m magasra kell telepíteni; tetőn a beszívó és kibocsátó nyílás között legalább 3 m távolság legyen.",
          "24 °C (K) EH felett és hideg munkahelyen (szabadtéren +4 °C, zárt térben +10 °C alatt a munkaidő 50%-át meghaladóan) óránként 5–10 perc pihenőidő jár; melegben félóránként 14–16 °C-os védőital, hidegben +50 °C-os tea biztosítandó.",
          "Az Mvt. 54. § (2) bekezdése szerint a kockázatértékelés a cég létszámától függetlenül munkabiztonsági és munka-egészségügyi szaktevékenység (munkavédelmi szakember, üzemorvos és munkáltatói képviselő közreműködésével).",
          "A munkáltató köteles rendszeresen ellenőrizni a dolgozó alkalmas állapotát, a gépek kezelési utasítás szerinti használatát, a karbantartásokat, a védőeszközöket, a rendet, az orvosi vizsgálatokat és a rendellenességek megszüntetését.",
        ],
        sections: [
          {
            heading: "Általános munkahely-kialakítási feladatok, menekülési utak, tűzvédelem és hulladékkezelés",
            bullets: [
              "Munkáltatói alapfeladatok: a munkahely, gépek, védőberendezések megfelelő kialakítása és száma; technológiai előírások betartatása; szakmai és egészségügyi alkalmasság ellenőrzése; öltöző, tisztálkodó, egészségügyi, étkező, pihenő és melegedő helyiségek biztosítása; munkabalesetek és foglalkozási megbetegedések kivizsgálása.",
              "Menekülési utak és vészkijáratok: állandóan szabadon kell hagyni, a legrövidebb úton a szabadba vagy biztonságos térbe kell vezetniük. Csak kifelé nyíló ajtók alkalmazhatók (toló- és forgóajtó tilos), kulcsra zárni nem szabad, belülről segédeszköz nélkül nyithatónak kell lenniük, jelzéssel és áramkimaradáskor is működő vészvilágítással kell ellátni őket.",
              "Tűzjelzés és tűzoltás: a helyiségeket méretük, anyagaik és a létszám alapján könnyen hozzáférhető, egyszerűen használható tűzoltó készülékekkel (jelöléssel ellátva), illetve jogszabály szerint tűzérzékelő, jelző- és riasztórendszerrel kell felszerelni.",
              "Munkahelyi hulladékkezelés: a nem veszélyes termelési és a kommunális szilárd hulladékot elkülönítve kell gyűjteni. A bomló, szerves vagy bűzös hulladékot fedett, résmentes, mosható, fertőtleníthető tartályban kell tartani, naponta begyűjteni és tisztítani, a tárolóhelyről legalább hetente kétszer elszállítani és fertőtleníteni; a veszélyes hulladék külön jogszabály szerint kezelendő.",
            ],
          },
          {
            heading: "Zárt munkahelyek szellőztetése, klímája és védőital-ellátása",
            paragraphs: [
              "Zárt munkahelyeken elegendő mennyiségű és minőségű, egészséget nem károsító levegőt és a munka nehézségének megfelelő hőmérsékletet kell biztosítani (álló munkánál 1 m, ülő munkánál 0,5 m magasságban mérve). A mesterséges szellőztető rendszerek biztonsági berendezésnek minősülnek, üzembe helyezéskor és időszakosan méréssel ellenőrzendők.",
            ],
            table: {
              headers: ["Szellőztetési / klímaparaméter", "Előírt határérték vagy intézkedés"],
              rows: [
                ["Légsebesség – ülő szellemi / könnyű fizikai munka", "Legfeljebb 0,1 m/s"],
                ["Légsebesség – helyváltoztatással járó könnyű fizikai munka", "Legfeljebb 0,2 m/s"],
                ["Légsebesség – melegüzem (>24 °C (K) EH), közepesen nehéz / nehéz munka", "1,0 m/s (közepesen nehéz), illetve 1,5 m/s (nehéz)"],
                ["Frisslevegő-vétel elhelyezése", "Közúttól ≥ 8 m, terepszint felett ≥ 2,5 m; tetőn beszívó–kibocsátó közti távolság ≥ 3 m"],
                ["Hideg munkahely definíciója (munkaidő >50%-ában)", "Szabadtéren +4 °C alatt, zárt térben +10 °C alatt"],
                ["Pihenőidő kedvezőtlen klímában (>24 °C (K) EH vagy hideg)", "Óránként legalább 5, legfeljebb 10 perc pihenőidő"],
                ["Védőital melegben (>24 °C (K) EH) / hidegben", "Melegben félóránként 14–16 °C ivóvíz (max. 4 súly% cukor); hidegben +50 °C-os tea, egyéni pohárral"],
                ["Hőalkalmazkodás (>24 °C (K) EH, belépéskor vagy >3 hét szünet után)", "Kezdetben max. 2 óra/nap hőhatás, max. 14,0 kJ/min terhelés; teljes szint elérése 2 hét alatt"],
              ],
            },
          },
          {
            heading: "Megvilágítás, padlózat, falak, ablakok, ajtók és kapuk",
            bullets: [
              "Megvilágítás: elegendő természetes fény és a tevékenységhez igazodó, rendszeresen ellenőrzött mesterséges megvilágítás szükséges; ahol a világítás megszűnése veszélyt okoz, automatikusan bekapcsoló biztonsági világítást kell létesíteni.",
              "Padlózat, falak, tetőzet: szilárd, rögzített, csúszásmentes padlózat (veszélyes kiemelkedések, mélyedések nélkül, folyadékelvezetéssel); megfelelő hőszigetelés; átlátszó üvegfalak feltűnő jelölése és elkerítése; nem teherbíró tetőre való kijutás megakadályozása.",
              "Ablakok és tetőablakok: biztonságosan nyithatók, zárhatók, akaratlan elmozdulás ellen biztosítottak legyenek, és veszélytelenül lehessen őket tisztítani.",
              "Ajtók és kapuk: átlátszó ajtók szemmagasságban jelölve; lengőajtók átlátszó betéttel; törékeny betéteknél törésvédelem; tolóajtóknál kisiklás- és leesésgátló; felfelé nyíló kapuknál visszacsapódás-gátló; járműkapuk mellett külön gyalogosajtó; gépi kapuknál áramkimaradás esetére kézi nyithatóság.",
            ],
          },
          {
            heading: "A munkavédelmi kockázatértékelés és a munkáltató ellenőrzési kötelezettségei",
            paragraphs: [
              "Az 1993. évi XCIII. törvény (Mvt.) 54. § (2) bekezdése előírja, hogy a munkáltatónak rendelkeznie kell kockázatértékeléssel, amelyben minőségileg, szükség esetén mennyiségileg értékeli a munkavállalók egészségét és biztonságát veszélyeztető kockázatokat.",
            ],
            bullets: [
              "A kockázatértékelés folyamata: a munkakörülmények gondos áttekintése – annak feltárása, hogy mi veszélyeztetheti a dolgozókat, a veszélyek kiküszöbölhetők-e, és milyen személyi, tárgyi, szervezési intézkedések kellenek a balesetek és egészségkárosodások megelőzésére (nem feltétlenül igényel bonyolult matematikai számításokat).",
              "Szaktevékenység jellege: a cég létszámától függetlenül munkabiztonsági és munka-egészségügyi szaktevékenység, ezért elkészítésében a munkavédelmi szakember, a foglalkozás-egészségügyi orvos és a munkáltató képviselője közösen működik közre.",
              "A munkáltató ellenőrzési kötelezettségei: a munkavállaló biztonságos munkavégzésre alkalmas állapota; a munkaeszközök kezelési utasítás szerinti használata; a karbantartások elvégzése; az egyéni és kollektív védőeszközök helyes használata és tisztítása; a fegyelem, rend és tisztaság megtartása; a szükséges ismeretek alkalmazása; az előírt orvosi vizsgálatokon való megjelenés; a biztonságos ruházat viselése; a veszélyt jelentő rendellenességek megszüntetése.",
            ],
          },
        ],
        quiz: [
          {
            id: "A-02-q1",
            question: "Milyen típusú ajtó NEM alkalmazható vészkijárat céljára?",
            options: [
              "Kifelé nyíló egyszárnyú ajtó",
              "Kifelé nyíló kétszárnyú ajtó",
              "Toló- vagy forgóajtó",
              "Pánikzárral ellátott, kifelé nyíló ajtó",
            ],
            correctIndex: 2,
            explanation: "A vészkijáratok csak kifelé, a menekülés irányába nyithatók; toló- vagy forgóajtó vészkijáratként nem alkalmazható.",
          },
          {
            id: "A-02-q2",
            question: "Milyen hőmérsékletű védőitalt kell biztosítani 24 °C (K) EH feletti meleg munkahelyen?",
            options: [
              "4–6 °C-os jeges vizet óránként",
              "14–16 °C-os ivóvizet (vagy max. 4 súly% cukortartalmú italt) legalább félóránként",
              "25–30 °C-os langyos teát kétóránként",
              "50 °C-os teát óránként",
            ],
            correctIndex: 1,
            explanation: "24 °C (K) EH felett legalább félóránként 14–16 °C hőmérsékletű ivóvizet (vagy max. 4 súly% cukortartalmú alkoholmentes italt) kell biztosítani; a +50 °C-os tea a hideg munkahelyre vonatkozik.",
          },
          {
            id: "A-02-q3",
            question: "Mikor minősül egy munkahely hidegnek a munkaidő 50%-át meghaladó időtartamban?",
            options: [
              "Szabadtéren +4 °C, zárt térben +10 °C alatt",
              "Szabadtéren 0 °C, zárt térben +5 °C alatt",
              "Szabadtéren +10 °C, zárt térben +16 °C alatt",
              "Szabadtéren -5 °C, zárt térben +4 °C alatt",
            ],
            correctIndex: 0,
            explanation: "A munkahely akkor hideg, ha a várható napi középhőmérséklet a munkaidő 50%-ánál hosszabb ideig szabadtéren +4 °C, zárt térben +10 °C alatt marad.",
          },
          {
            id: "A-02-q4",
            question: "Kiknek a közreműködése szükséges a munkahelyi kockázatértékelés elkészítéséhez?",
            options: [
              "Kizárólag a közvetlen műszakvezetőnek",
              "Csak a munkavállalóknak, 50 fő alatti cégnél szakember nélkül",
              "Csak a munkavédelmi felügyelőség hatósági ellenőrének",
              "Munkavédelmi szakembernek, foglalkozás-egészségügyi orvosnak és a munkáltató képviselőjének",
            ],
            correctIndex: 3,
            explanation: "A kockázatértékelés a cég létszámától függetlenül munkabiztonsági és munka-egészségügyi szaktevékenység, amelyben munkavédelmi szakember, üzemorvos és munkáltatói képviselő működik közre.",
          },
        ],
      },
      {
        id: "A-03",
        number: 3,
        title: "A gépkezelői munkakör személyi feltételei, munkavédelmi oktatások és orvosi vizsgálatok",
        subQuestions: [
          "Milyen személyi feltételei vannak a gépkezelői munkakör betöltésének?",
          "Mutassa be a munkavédelmi oktatások fajtáit!",
          "Beszéljen az orvosi alkalmassági vizsgálatokról!",
        ],
        keyPoints: [
          "A gépkezelői munkakör 5 fő személyi feltétele: betöltött 18. életév, egészségügyi alkalmasság, gépcsoportnak megfelelő szakképesítés és hatósági jogosítvány (2021.12.05-től csak hatósági jogosítvánnyal!), üzemben tartói írásos megbízás és munkavédelmi oktatás.",
          "A munkavédelmi oktatást rendes munkaidőben kell megtartani, oktatási naplóban aláírással dokumentálni, és a szükséges ismeretek megszerzéséig a dolgozó önállóan, felügyelet nélkül nem foglalkoztatható.",
          "A munkavédelmi oktatás három formája: előzetes (munkába állás előtt), időszakos (ismeretek szinten tartása, új ismeretek) és rendkívüli (súlyos munkabaleset, rendkívüli esemény, súlyos üzemzavar esetén).",
          "A munkaköri alkalmassági vizsgálat fajtái: előzetes, időszakos és soron kívüli; emellett létezik záróvizsgálat, pályaalkalmassági, szakmai alkalmassági és személyi higiénés vizsgálat is.",
          "Időszakos vizsgálat évente kötelező 18 év alatt, 50 év felett, valamint fokozott pszichés vagy pszichoszociális terhelésnél; soron kívüli vizsgálat kell pl. 6 hónapot meghaladó, nem egészségi okú munkaszünet vagy eszméletvesztéses/ismétlődő baleset után.",
          "Záróvizsgálat szükséges rákkeltő anyagok 10 éves, benzol vagy ionizáló sugárzás 4 éves expozíciója, korkedvezményes munkakörben töltött legalább 4 év, idült foglalkozási betegség veszélye vagy külföldi munkából való végleges hazatérés után.",
        ],
        sections: [
          {
            heading: "A gépkezelői munkakör személyi feltételei és végzettségek",
            bullets: [
              "Betöltött 18. életév.",
              "Egészségügyi alkalmasság (a munkáltató által megjelölt konkrét munkakörre).",
              "A gépcsoportnak megfelelő szakképesítés és jogszabály által előírt, Hatóság által kiadott gépkezelői jogosítvány (2021.12.05-től kizárólag hatósági jogosítvánnyal végezhető gépkezelői tevékenység).",
              "Az üzemben tartó írásos megbízása az adott gép kezelésére.",
              "Munkavédelmi oktatás megléte.",
            ],
            table: {
              headers: ["Szakképesítés megnevezése", "Betölthető munkakör(ök)"],
              rows: [
                ["Földmunkagép és hasonló könnyű- és nehézgép kezelője", "Alapozás, közmű- és fenntartási-gép kezelő"],
                ["Daru, felvonó és hasonló anyagmozgató gép kezelője", "Emelőgépkezelő (kivéve targonca)"],
                ["Energetikai gép kezelője", "Energiaátalakító-berendezés kezelője"],
                ["Cement-, kő- és egyéb ásványianyag-feldolgozó gép kezelője", "Építésianyag-előkészítő gép kezelője"],
                ["Földmunkagép és hasonló könnyű- és nehézgép kezelője", "Földmunka-, rakodó- és szállítógép kezelő"],
                ["Targoncavezető", "Targoncavezető"],
                ["Földmunkagép és hasonló könnyű- és nehézgép kezelője", "Útépítő- és karbantartógép kezelő"],
              ],
            },
          },
          {
            heading: "A munkavédelmi oktatás esetei és fajtái",
            paragraphs: [
              "A munkáltatónak gondoskodnia kell arról, hogy a dolgozó munkába álláskor, munkahely vagy munkakör megváltozásakor, munkakörülmények módosulásakor, illetve gép átalakításakor, új munkaeszköz üzembe helyezésekor vagy új technológia bevezetésekor elsajátítsa a biztonságos munkavégzés elméleti és gyakorlati ismereteit.",
            ],
            bullets: [
              "Szervezés és dokumentálás: az oktatást rendes munkaidőben kell megtartani, oktatási naplóban rögzíteni és a résztvevőkkel aláíratni; az ismeretek elsajátításáról (pl. vizsgával) meg kell győződni. A szükséges ismeretek megszerzéséig a dolgozó önállóan, felügyelet nélkül nem foglalkoztatható.",
              "Előzetes oktatás: a munkakörben való foglalkoztatás megkezdése előtt, a munkakör és munkavégzés sajátosságainak, elméleti és gyakorlati ismereteinek átadására.",
              "Időszakos oktatás: a munkavédelmi ismeretek szinten tartására és a folyamatos munkavégzéshez szükséges új ismeretek átadására.",
              "Rendkívüli oktatás: súlyos munkabaleset, rendkívüli esemény vagy súlyos üzemzavar esetén, figyelemfelkeltés és a tanulságok átadása céljából.",
            ],
          },
          {
            heading: "Az orvosi alkalmassági vizsgálatok célja és típusai",
            bullets: [
              "Alkalmassági vizsgálatok célja: munkaköri alkalmassági (az adott munkakör és munkahely megterhelésének való megfelelés megállapítása); szakmai alkalmassági (képzés/átképzés előtti és alatti alkalmasság); személyi higiénés alkalmassági (járványügyi szempontból kiemelt munkaterületen fertőző betegség vagy kórokozó-hordozás kizárása); emellett pályaalkalmassági és záróvizsgálat.",
              "Előzetes munkaköri vizsgálat: munkavégzés megkezdése előtt, valamint munkakör vagy munkahely megváltoztatása előtt (pl. ha raktárost targoncavezetéssel is megbíznak).",
              "Időszakos vizsgálat: 18 év alatt évente; 50 év felett évente; fokozott pszichés vagy pszichoszociális terhelésnél évente; fizikai, kémiai kóroki tényezőknek kitett és fokozottan balesetveszélyes munkakörökben a rendelet melléklete szerinti gyakorisággal.",
              "Soron kívüli vizsgálat: alkalmasságot befolyásoló változáskor; heveny foglalkozási megbetegedés, fokozott expozíció, váratlan expozíció, eszméletvesztéses vagy ismétlődő munkabaleset után; illetve ha a munkavégzés nem egészségi okból 6 hónapot meghaladóan szünetel. Kezdeményezheti a foglalkozás-egészségügyi orvos, a munkáltató és a munkavállaló is.",
              "Záróvizsgálat: rákkeltő anyagok 10 éves, benzol vagy ionizáló sugárzás 4 éves expozíciója után a tevékenység/munkaviszony megszűnésekor; idült foglalkozási betegség veszélyével járó munkakörben (pl. zaj, vibráció, azbeszt) vagy korkedvezményes munkakörben töltött legalább 4 év után; valamint külföldi munkából való végleges hazatéréskor.",
            ],
          },
        ],
        quiz: [
          {
            id: "A-03-q1",
            question: "Melyik NEM szerepel a gépkezelői munkakör betöltésének személyi feltételei között?",
            options: [
              "Betöltött 18. életév és egészségügyi alkalmasság",
              "Gépcsoportnak megfelelő szakképesítés és hatósági jogosítvány",
              "Üzemben tartótól kapott írásos megbízás és munkavédelmi oktatás",
              "Legalább 5 év szakirányú felsőfokú mérnöki gyakorlat",
            ],
            correctIndex: 3,
            explanation: "A gépkezelői munkakör személyi feltételei: 18. életév, egészségügyi alkalmasság, gépcsoportos szakképesítés és hatósági jogosítvány, üzemben tartói írásos megbízás és munkavédelmi oktatás.",
          },
          {
            id: "A-03-q2",
            question: "Mikor indokolt rendkívüli munkavédelmi oktatást tartani?",
            options: [
              "Súlyos munkabaleset, rendkívüli esemény vagy súlyos üzemzavar esetén",
              "Kizárólag minden naptári év januárjában",
              "Csak a 18 év alatti tanulók belépésekor",
              "Minden munkahét elején kötelezően",
            ],
            correctIndex: 0,
            explanation: "Rendkívüli oktatást súlyos munkabaleset, rendkívüli esemény vagy súlyos üzemzavar esetén kell tartani figyelemfelkeltés és a tanulságok átadása céljából.",
          },
          {
            id: "A-03-q3",
            question: "Hány hónapot meghaladó, nem egészségi okú munkaszünet után kötelező soron kívüli munkaköri alkalmassági vizsgálat?",
            options: [
              "1 hónap",
              "3 hónap",
              "6 hónap",
              "12 hónap",
            ],
            correctIndex: 2,
            explanation: "Ha a munkavállaló munkavégzése – nem egészségi ok miatt – 6 hónapot meghaladóan szünetel, soron kívüli alkalmassági vizsgálatot kell végezni.",
          },
          {
            id: "A-03-q4",
            question: "Milyen gyakran kötelező az időszakos munkaköri alkalmassági vizsgálat 50 éves kor felett?",
            options: [
              "Kétévente",
              "Évente",
              "Háromévente",
              "Csak munkakörváltáskor",
            ],
            correctIndex: 1,
            explanation: "Időszakos munkaköri alkalmassági vizsgálatot kell végezni 18 év alatti és 50 év feletti munkavállalónál egyaránt évente.",
          },
        ],
      },
      {
        id: "A-04",
        number: 4,
        title: "A baleset fogalma, fajtái, a munkahelyi balesetek kivizsgálása és megelőzése",
        subQuestions: [
          "Mi a baleset? Milyen fajtái lehetnek a baleseteknek?",
          "Részletezze a munkaterületen bekövetkezett balesetek kivizsgálását!",
          "Hogyan előzhetők meg a balesetek?",
        ],
        keyPoints: [
          "A baleset az emberi szervezetet ért egyszeri, külső hatás, amely a sérült akaratától függetlenül, hirtelen vagy aránylag rövid idő alatt következik be, és sérülést, mérgezést, egyéb egészségkárosodást vagy halált okoz.",
          "Az úti baleset nem munkabaleset (kivéve, ha a munkáltató saját vagy bérelt járművével történt), de társadalombiztosítási ellátás szempontjából üzemi balesetnek számít.",
          "Súlyos munkabaleset többek között a halálos (90 napon belüli halál is), az érzékszerv elvesztése/jelentős károsodása, az életveszélyes sérülés, a hüvelykujj vagy kéz/láb két vagy több ujja nagyobb részének elvesztése, a beszélőképesség elvesztése, feltűnő eltorzulás, bénulás vagy elmezavar.",
          "Balesetkor a 4 alapvető teendő: 1. segítségnyújtás / orvosi ellátás, 2. munkahelyi vezető értesítése, 3. helyszín változatlan állapotú biztosítása, 4. bejelentés.",
          "A munkabaleseti jegyzőkönyvet legkésőbb a balesetet követő hónap 8. napjáig kell megküldeni a sérültnek, a társadalombiztosítási szervnek (NEAK/kifizetőhely), és 3 napot meghaladó munkakiesés vagy halál esetén a munkavédelmi felügyelőségnek.",
          "A munkabaleseti nyilvántartást telephelyenként kell vezetni és 3 évig megőrizni; súlyos munkabalesetet haladéktalanul be kell jelenteni, és csak munkavédelmi szaktevékenységet végző személy vizsgálhatja ki.",
        ],
        sections: [
          {
            heading: "A baleset fogalma és fő fajtái",
            paragraphs: [
              "A baleset meghatározó elemei: egyszeri külső hatás (a szervi eredetű betegségek, pl. infarktus, agyvérzés nem balesetek), a sérült akaratától független (az öncsonkítás, öngyilkosság nem baleset), és hirtelen következik be (a folyamatos ártalom, pl. halláskárosodás nem baleset). A munkabalesetet két szempontból vizsgálják: statisztikai számbavétel (munkavédelmi hatóság) és baleseti kártérítés/ellátás (TB-szervek, munkáltató).",
            ],
            table: {
              headers: ["Balesettípus", "Meghatározás és legfontosabb jellemzők"],
              rows: [
                ["Munkabaleset", "Szervezett munkavégzés során vagy azzal összefüggésben (közlekedés, anyagmozgatás, tisztálkodás, üzemi étkeztetés stb.) bekövetkező baleset, helytől, időtől és a sérült közrehatásától függetlenül."],
                ["Úti baleset", "Lakás/szállás és munkahely között menet közben történik. Nem munkabaleset (kivéve munkáltatói saját vagy bérelt járművel), de TB-szempontból üzemi baleset (átlagkeresettel azonos táppénz)."],
                ["Súlyos munkabaleset", "Halált (90 napon belül is), érzékszerv elvesztését/súlyos károsodását, életveszélyt, súlyos csonkulást (hüvelykujj vagy kéz/láb 2+ ujjának nagyobb része), beszélőképesség-vesztést, feltűnő eltorzulást, bénulást vagy elmezavart okoz."],
                ["Majdnem (kvázi-) baleset", "Olyan esemény, amely a körülmények szerencsés alakulása miatt (pl. nem állt ott senki) nem okozott személyi sérülést."],
              ],
            },
          },
          {
            heading: "Teendők baleset esetén és a balesetek kiváltó okai",
            bullets: [
              "Kiváltó okok: szokatlan külső körülmények, emberi tényező, műszaki hibák, hibás döntések, nem biztonságos tevékenység.",
              "1. Segítségnyújtás: hidegvér megőrzése, gyors beavatkozás a tevékenységhez és létszámhoz illeszkedő, érvényes szavatosságú mentődobozzal; súlyosságtól függően azonnali orvos- vagy mentőhívás.",
              "2. Munkáltató, vezető értesítése: a közvetlen felettes vagy munkáltató azonnali értesítése.",
              "3. Helyszín biztosítása: a helyszínt lehetőség szerint érintetlenül kell hagyni a pontos munkavédelmi kivizsgáláshoz; a sérültet és a szemtanúkat meg kell hallgatni, a tanulságokat rendkívüli oktatásba kell foglalni.",
              "4. Minősítés tisztázása: a munkáltató munkavédelmi szakember bevonásával dönt arról, hogy munkabaleset történt-e; ha nem minősíti annak, a sérültet tájékoztatni kell a jogorvoslati lehetőségekről.",
            ],
          },
          {
            heading: "Nyilvántartásba vétel, bejelentés, kivizsgálás és munkabaleseti jegyzőkönyv",
            bullets: [
              "Nyilvántartásba vétel: minden tudomásra jutott munkabalesetet telephelyenként haladéktalanul nyilvántartásba kell venni (tárgyévi sorszám, sérült adatai és munkaköre, időpont, helyszín, sérülés jellege, ellátás, folytatta-e a munkát). Kiterjed a kirendelt dolgozókra és szakmai gyakorlaton lévő tanulókra is; megőrzési kötelezettség 3 év.",
              "Bejelentés: a súlyos munkabalesetet haladéktalanul (telefonon, személyesen stb.) be kell jelenteni az illetékes munkavédelmi felügyelőségnek. Tanuló esetén az oktatási intézményt, kirendelt dolgozónál a kirendelő munkáltatót is értesíteni kell.",
              "Kivizsgálás: minden munkaképtelenséget okozó munkabalesetet haladéktalanul ki kell vizsgálni; súlyos vagy egyidejűleg 2-nél több személyt érintő balesetet kizárólag munkavédelmi szaktevékenységet folytató személy vizsgálhat ki. Tisztázni kell a tárgyi, szervezési és személyi okokat, és intézkedni kell a megelőzésről; súlyos balesetnél a hatóság hivatalból felülvizsgálja az eljárást.",
              "Munkabaleseti jegyzőkönyv: sérültenként külön kell felvenni, tanúvallomásokkal, fényképpel, helyszínrajzzal és sorszámmal ellátva. A vizsgálat befejezésekor, de legkésőbb a baleset hónapját követő hónap 8. napjáig meg kell küldeni a sérültnek (halálkor hozzátartozójának), a társadalombiztosítási szervnek (NEAK/kifizetőhely), valamint halál vagy 3 napot meghaladó munkakiesés esetén a munkavédelmi felügyelőségnek (egy példány az irattárba kerül). Az úti balesetről üzemi baleseti jegyzőkönyv készül.",
            ],
          },
          {
            heading: "Hogyan előzhetők meg a balesetek?",
            bullets: [
              "Biztonságos, egészséges munkakörülmények, megfelelő tárgyi feltételek és biztonságos munkaeszközök biztosítása.",
              "Egyéni és kollektív védőeszközök biztosítása és következetes alkalmazása, veszélyhelyzetben a menekülés feltételeinek megteremtése.",
              "A munkavállaló részéről: biztonságos munkavégzésre alkalmas állapotban való munkavégzés, a munkáltatói utasítások és tájékoztatások betartása, a gépek, védőeszközök és munkahely rendeltetésszerű használata.",
              "Rendszeres szerelői ellenőrzések, időszakos szabványossági felülvizsgálatok, valamint érthető, saját nyelven megtartott munkavédelmi oktatások és tájékoztatások (munkába álláskor, gépátalakításkor, új gép üzembe helyezésekor).",
            ],
          },
        ],
        quiz: [
          {
            id: "A-04-q1",
            question: "Meddig kell legkésőbb megküldeni a 3 napot meghaladó munkakieséssel járó munkabaleset jegyzőkönyvét a munkavédelmi felügyelőségnek?",
            options: [
              "A balesetet követő 24 órán belül",
              "A baleset hónapját követő hónap 8. napjáig",
              "A balesetet követő 30 napon belül",
              "Az év végi zárásig",
            ],
            correctIndex: 1,
            explanation: "A munkabaleseti jegyzőkönyvet legkésőbb a baleset napját követő hónap 8. napjáig kell megküldeni az érintett szerveknek és a sérültnek.",
          },
          {
            id: "A-04-q2",
            question: "Melyik eset minősül súlyos munkabalesetnek?",
            options: [
              "A baleset bekövetkezésétől számított 90 napon belüli, azzal összefüggő halál",
              "Egyetlen ujjpercen keletkezett felületes horzsolás",
              "2 nap munkakieséssel járó bokarándulás",
              "Kvázi-baleset, amelynél senki nem sérült meg",
            ],
            correctIndex: 0,
            explanation: "Halálos (és így súlyos) az a munkabaleset is, amelynek bekövetkezésétől számított 90 napon belül a sérült a balesettel összefüggésben vesztette életét.",
          },
          {
            id: "A-04-q3",
            question: "Hány év elteltével szűnik meg a munkáltató munkabaleseti nyilvántartási kötelezettsége egy adott balesetnél?",
            options: [
              "1 év",
              "2 év",
              "3 év",
              "10 év",
            ],
            correctIndex: 2,
            explanation: "A telephelyenként vezetett munkabaleseti nyilvántartásra vonatkozó munkáltatói kötelezettség a baleset időpontját követő 3 év eltelte után megszűnik.",
          },
          {
            id: "A-04-q4",
            question: "Mikor minősül munkabalesetnek a lakás és a munkahely közötti úton történt baleset?",
            options: [
              "Minden esetben, ha a dolgozó időben indult el",
              "Soha semmilyen körülmények között",
              "Csak akkor, ha tömegközlekedési járművön történt",
              "Ha a munkáltató saját vagy bérelt járművével történt",
            ],
            correctIndex: 3,
            explanation: "Az úti baleset főszabály szerint nem munkabaleset, kivéve, ha a munkáltató saját vagy bérelt járművével történt.",
          },
        ],
      },
      {
        id: "A-05",
        number: 5,
        title: "Munkahelyi ártalmak, foglalkozási megbetegedések és megelőzésük",
        subQuestions: [
          "Milyen ártalmak érhetik az emberi szervezetet munkavégzés közben?",
          "Mi az a foglalkozási megbetegedés?",
          "Mit tehet a munkáltató és a munkavállaló a foglalkozási megbetegedések elkerülése érdekében?",
        ],
        keyPoints: [
          "Foglalkozási ártalom a munkahelyen és környezetében fellépő káros hatás, amelyet az ember maradandó egészségkárosodás nélkül el tud viselni.",
          "A foglalkozási ártalom 6 fő típusa: fizikai terhelés (zaj max. 85 dB/8 óra, vibráció, sugárzások), pszichikai hatások, munkahelyi klíma, vegyi ártalmak, fertőzési ártalmak és porártalmak.",
          "Foglalkozási megbetegedés az ártalom tartós, hosszabb idejű hatása miatt kialakuló, munkával összefüggő betegség, amikor a szervezet már nem képes a regenerációra (függ az ártalom erősségétől, időtartamától és az egyéni ellenálló képességtől).",
          "64-féle foglalkozási megbetegedés jogosít kártérítésre és rehabilitációra; a munkáltató köteles az esetet az illetékes népegészségügyi hatóságnak (ÁNTSZ) bejelenteni, kivizsgálni és megelőző intézkedéseket hozni.",
          "Vegyi mérgezésnél az elhatárolás: hosszan tartó behatás → foglalkozási betegség; egyszeri, váratlan bejutás → baleset.",
          "A munkáltató 3 kötelezettsége az egyéni védőeszközökkel kapcsolatban: meghatározni, biztosítani és megkövetelni a használatukat; hiányuk vagy működésképtelenségük közvetlen és súlyos veszélyeztetés, ami munkamegtagadásra és bírságra ad okot.",
        ],
        sections: [
          {
            heading: "Foglalkozási ártalom fogalma, tünetei és típusai",
            paragraphs: [
              "Foglalkozási ártalom a munkahelyen és környezetében fellépő, a dolgozóra ható olyan káros hatás, amelyet az ember maradandó egészségkárosodás nélkül el tud viselni. Tünetei: fáradtságérzet, koncentráció- és figyelemcsökkenés, pszichés túlterheltség, a szervezet fokozott igénybevétele, fizikai fájdalom.",
            ],
            bullets: [
              "1. Fizikai terhelésből eredő ártalmak: zajártalom (8 órás munkaidő alatt a tartós zaj legfeljebb 85 dB lehet); rezgések, vibráció, rázkódás (pl. targoncavezetőnél); sugárzási ártalmak (látható, infravörös, ibolyántúli, lézer, röntgen, radioaktív sugarak).",
              "2. Munkafolyamat pszichikai hatása: egyhangú, monoton munka, tartós figyelemigény, aktív szellemi munka 4 órát meghaladóan.",
              "3. Munkahelyi klíma: a hőmérséklet, légnedvesség és levegőminőség kedvezőtlen eltérése (meleg munkahely, illetve hideg munkahely külső térben +4 °C, belső térben +10 °C alatt), valamint a nagy hőmérséklet-ingadozás.",
              "4. Vegyi ártalmak: ingerlő, fojtó, bódító, rákkeltő, maró, mérgező, irritáló, magzatkárosító hatású anyagok.",
              "5. Fertőzési ártalmak: a bőrfelületen vagy a légutakon keresztül a szervezetbe jutó kórokozók.",
              "6. Porártalmak: hatásuk függ a porszemek nagyságától, mennyiségétől, ásványi-fizikai jellemzőitől, a por fajtájától (növényi, kvarc, azbeszt, fémpor) és a szervezet védekezőképességétől.",
            ],
          },
          {
            heading: "A foglalkozási megbetegedés fogalma, bejelentése és fajtái",
            paragraphs: [
              "Foglalkozási betegség a foglalkozási ártalom tartós, hosszabb idejű hatása következtében alakul ki, amikor a károsító hatás meghaladja az elviselhető szintet, és a szervezet már nem képes regenerálódni. Létrejötte az ártalom erősségétől, időtartamától és az egyén ellenálló képességétől függ.",
            ],
            bullets: [
              "Bejelentés és kártérítés: a munkáltató köteles bejelenteni az illetékes népegészségügyi szervnek (ÁNTSZ), kivizsgálni az okokat és megelőző intézkedéseket tenni. 64-féle elismert foglalkozási megbetegedés jogosít kártérítésre és rehabilitációra.",
              "Elhatárolás a balesettől (pl. vegyi mérgezésnél): hosszan tartó munkahelyi behatás esetén foglalkozási betegség, egyszeri és váratlan behatás esetén munkabaleset.",
              "Jellemző fajtái: csontritkulás, aranyér, ízületi bántalmak, légúti bántalmak, sejtek pusztulása, hajszálérgörcsök stb.",
            ],
          },
          {
            heading: "Megelőzés, oktatás, technológiai innováció és felelősségmegosztás",
            bullets: [
              "Műszaki, szervezési és egészségügyi megelőzés: új, korszerű technológia (technológiai innováció: kiválasztás, K+F, ütemezés), automatizált és zárt folyamatok bevezetése, fokozott hang- és hőszigetelés, szellőztetés és elszívás, munkaközi szünetek, tevékenységi körök cseréje, egyéni és kollektív védőeszközök, rendszeres orvosi ellátás.",
              "Az oktatás szerepe: rendszeresen ismételt, dokumentált elméleti és gyakorlati oktatás (szúrópróbaszerű visszakérdezéssel), amelyben az ártalmakat és a védőeszközök helyes használatát be is kell gyakoroltatni.",
              "Munkáltatói felelősség: a kockázatok felmérése után meg kell határozni a szükséges egyéni védőeszközöket, azokkal el kell látni a dolgozókat, használatukat meg kell követelni és rendszeresen ellenőrizni kell. Az Mvt. szerint a védőeszköz hiánya vagy működésképtelensége közvetlen és súlyos veszélyeztetés (munkamegtagadási jog, munkavédelmi bírság).",
              "Munkavállalói felelősség: a rendelkezésre bocsátott egyéni védőeszköz rendeltetésszerű használata és elvárható tisztítása, a szabályok betartása és együttműködés a munkáltatóval.",
            ],
          },
        ],
        quiz: [
          {
            id: "A-05-q1",
            question: "Mi a különbség a vegyi anyag okozta foglalkozási betegség és a baleset között?",
            options: [
              "Foglalkozási betegség csak irodai munkában fordul elő",
              "Balesetnél a munkáltatónak nem kell kivizsgálást tartania",
              "Foglalkozási betegség hosszan tartó behatás, baleset pedig egyszeri, váratlan bejutás következménye",
              "Nincs különbség, minden mérgezés foglalkozási betegség",
            ],
            correctIndex: 2,
            explanation: "Hosszan tartó munkahelyi vegyi behatásnál foglalkozási betegségről, míg egyszeri, váratlan bejutásnál balesetről beszélünk.",
          },
          {
            id: "A-05-q2",
            question: "Hányféle foglalkozási megbetegedés jogosít összefoglalva kártérítésre és rehabilitációra a tananyag szerint?",
            options: [
              "12-féle",
              "25-féle",
              "120-féle",
              "64-féle",
            ],
            correctIndex: 3,
            explanation: "Társadalombiztosítási ellátás és munkajogi kártérítés szempontjából 64-féle foglalkozási megbetegedés jogosítja fel a dolgozót kártérítésre és rehabilitációra.",
          },
          {
            id: "A-05-q3",
            question: "Melyik a munkáltató három alapvető kötelezettsége az egyéni védőeszközökkel kapcsolatban?",
            options: [
              "Megvásárlás, bérből levonás és tárolás",
              "Meghatározás, biztosítás (ellátás) és használatuk megkövetelése",
              "Csak a beszerzési lista kifüggesztése",
              "Kihordási idő megállapítása és havi csere",
            ],
            correctIndex: 1,
            explanation: "A munkáltatónak meg kell határoznia a védőeszközöket, el kell látnia velük a munkavállalókat, és meg kell követelnie (ellenőriznie) a használatukat.",
          },
        ],
      },
      {
        id: "A-06",
        number: 6,
        title: "A biztonságos munkavégzés tárgyi feltételei és a védőeszközök rendszere",
        subQuestions: [
          "Sorolja fel a biztonságos munkavégzés tárgyi feltételeit!",
          "Mit nevezünk védőeszköznek?",
          "Csoportosítsa a védőeszközöket!",
          "Beszéljen a munkáltató és a munkavállaló kötelmeiről a védőeszközökkel kapcsolatban!",
        ],
        keyPoints: [
          "A biztonságos munkavégzés fő tárgyi feltételei: megfelelően kialakított munkahely (menekülési utak, ivóvíz-ellátás, megvilágítás, szellőzés), biztonságos és CE-jelölésű, EK-megfelelőségi nyilatkozattal rendelkező gépek/technológia, valamint csoportos és egyéni védőeszközök.",
          "Ipari víz jelenlétekor a csapokat „ivóvíz” és „nem ivóvíz” felirattal és piktogrammal kell megjelölni; ivóvíztartályból közvetlenül inni nem szabad, rendszeresen fertőtleníteni kell.",
          "A védelem elsődlegesen műszaki-szervezési megoldásokkal és csoportos (kollektív) védőberendezésekkel (korlát, védőfal, burkolat) történik; az egyéni védőeszköz kiegészítő, de előírt esetben a munkavégzés feltétele.",
          "Az egyéni védőeszköznek kihordási ideje nincs (addig használható, amíg védelmi képességét megőrzi), biztosítása a munkáltató nem átruházható kötelezettsége.",
          "Az egyéni védőeszközöket a védendő testrész szerint 8 fő csoportba soroljuk: fej-, arc-, szem-, légzés-, hallás-, test- (védőruházat), láb- és kézvédő eszközök.",
          "Az egyéni védőeszköz-juttatás belső rendjét a munkáltatónak írásban kell meghatároznia (munkabiztonsági és munka-egészségügyi szaktevékenység); a munkavállaló köteles rendeltetésszerűen használni és tisztán tartani.",
        ],
        sections: [
          {
            heading: "A biztonságos munkavégzés tárgyi feltételei",
            bullets: [
              "Menekülési utak és vészkijáratok: állandóan szabadon tartva, kulcsra nem zárva, gyors menekülést és mentést biztosítva.",
              "Vízellátás: ivóvízcsap vagy ivókút biztosítása és tisztán tartása; ipari víz esetén „ivóvíz” és „nem ivóvíz” felirat és piktogram kötelező. Vízvezeték hiányában ivóvíztartály szükséges (közvetlenül inni belőle tilos, rendszeresen fertőtleníteni kell, csak ivóvíz minőségű vízzel tölthető).",
              "Megvilágítás: elegendő természetes és a munkához igazodó mesterséges világítás (megfelelő színhőmérséklet, színvisszaadás, káprázásmentesség, névleges érték), rendszeres ellenőrzés és veszélyes helyen automatikus biztonsági világítás.",
              "Gépek és technológia megfelelősége: gép csak akkor hozható forgalomba és helyezhető üzembe, ha megfelel a biztonsági és egészségvédelmi előírásoknak, viseli a CE-jelölést, rendelkezik EK-megfelelőségi nyilatkozattal, illetve honosított harmonizált szabvány szerint készült.",
            ],
          },
          {
            heading: "A védőeszköz fogalma és alapvető szabályai",
            bullets: [
              "Egyéni védőeszköz: minden olyan készülék, felszerelés, berendezés vagy eszköz, amelyet egy személy visel vagy használ az egészségét és biztonságát fenyegető egy vagy több kockázat elleni védekezés céljából.",
              "Csoportos (kollektív) védőeszköz: a berendezés hatósugarán belül tartózkodó összes személy védelmét szolgálja (pl. korlátok, védőfalak, védőburkolatok).",
              "Alkalmazási elvek: elsősorban műszaki és szervezési védelemmel kell csökkenteni a kockázatot; ha ez nem ad teljes biztonságot, kiegészítésként kötelező az egyéni védőeszköz. Hiányában a munka nem kezdhető meg, illetve le kell állítani. Kihordási ideje nincs.",
            ],
          },
          {
            heading: "Az egyéni védőeszközök csoportosítása",
            table: {
              headers: ["Védendő testrész", "Jellemző eszközök és védelmi céljuk"],
              rows: [
                ["Fejvédő eszközök", "Munkavédelmi sisak (mechanikai sérülések ellen), védősapka, kendő (szennyeződés ellen és forgó alkatrészeknél a haj eltakarására)."],
                ["Arcvédő eszközök", "Fejpántra vagy sisakra szerelt védőlemez (mechanikai, hő-, sugárzási, vegyi ártalom ellen), ívhegesztő védőpajzs (szem és arc együttes védelme)."],
                ["Szemvédő eszközök", "Védőszemüveg por, szemcsék, forgácsok okozta sérülések ellen."],
                ["Légzésvédő eszközök", "Félálarc, kombinált félálarc, teljes álarc, frisslevegős és sűrített levegős készülékek (por, füst, köd, gázok, gőzök ellen, illetve oxigénellátásra)."],
                ["Hallásvédő eszközök", "Zajvédő sisak, védő fültok, zajvédő füldugó, zajvédő vatták."],
                ["Védőruházat (test)", "Védelem mechanikai hatás, hideg/meleg, nedvesség, maró anyagok (sav, lúg, olaj), megégés, elektrosztatikus feltöltődés és biológiai ártalom ellen."],
                ["Lábvédő eszközök", "Szandál, félcipő, bakancs, csizma – orrmerevítővel, csúszásgátlással, szigetelő gumitalppal."],
                ["Kézvédő eszközök", "Különféle, a veszélyhez igazított védőkesztyűk."],
              ],
            },
          },
          {
            heading: "Követelmények, munkáltatói és munkavállalói kötelmek",
            bullets: [
              "Követelmények a védőeszközökkel szemben: biztosítsák a veszélytelen munkavégzést, feleljenek meg a műszaki, esztétikai, ergonómiai, fiziológiai és higiénés előírásoknak, legyenek kényelmesek, használati utasításuk pedig tartalmazza a rendeltetést és élettartamot.",
              "Munkáltató kötelmei: az egyéni védőeszköz biztosítása (nem hárítható át a dolgozóra), karbantartásának és tisztításának megszervezése, valamint a juttatás belső rendjének írásos meghatározása (amely munkabiztonsági és munka-egészségügyi szaktevékenység, és kiterjed a felelősökre, határidőkre, ellenőrzésre és vészhelyzeti kiürítésre is).",
              "Munkavállaló kötelmei: a rendelkezésére bocsátott védőeszközt rendeltetésének megfelelően használni, elvárható tisztításáról gondoskodni, illetve hiánya/sérülése esetén a munkát nem megkezdeni.",
            ],
          },
        ],
        quiz: [
          {
            id: "A-06-q1",
            question: "Melyik állítás igaz az egyéni védőeszköz kihordási idejére?",
            options: [
              "Egységesen 1 év minden munkakörben",
              "Egységesen 2 év, kivéve a kesztyűket",
              "Az egyéni védőeszköznek kihordási ideje nincs",
              "Csak a munkavállaló kérésére cserélhető 6 havonta",
            ],
            correctIndex: 2,
            explanation: "Az egyéni védőfelszerelésnek kihordási ideje nincs; addig használható, amíg védelmi képességét megőrzi, utána azonnal cserélni kell.",
          },
          {
            id: "A-06-q2",
            question: "Melyik tartozik a csoportos (kollektív) védőeszközök közé?",
            options: [
              "Korlátok, védőfalak, védőburkolatok",
              "Zajvédő füldugó",
              "Orrmerevítős munkavédelmi bakancs",
              "Félálarcos légzésvédő",
            ],
            correctIndex: 0,
            explanation: "A csoportos védőeszközök (korlátok, védőfalak, burkolatok) a hatósugarukon belül tartózkodó összes személy védelmét szolgálják.",
          },
          {
            id: "A-06-q3",
            question: "Melyik jelölés és dokumentum igazolja, hogy egy új gép megfelel az alapvető biztonsági és egészségvédelmi követelményeknek?",
            options: [
              "Csak a magyar nyelvű számla",
              "A CE-jelölés és az EK-megfelelőségi nyilatkozat",
              "A telephelyi parkolási engedély",
              "A kezelő saját kézzel írt nyilatkozata",
            ],
            correctIndex: 1,
            explanation: "Az a gép tekinthető a rendeletnek megfelelőnek, amely viseli a CE-jelölést és mellékelték hozzá az EK-megfelelőségi nyilatkozatot.",
          },
          {
            id: "A-06-q4",
            question: "Kinek a feladata az egyéni védőeszköz-juttatás belső rendjének írásbeli meghatározása?",
            options: [
              "A munkavállalónak saját belátása szerint",
              "A helyi polgármesteri hivatalnak",
              "A beszállító boltnak",
              "A munkáltatónak, munkabiztonsági és munka-egészségügyi szakember bevonásával",
            ],
            correctIndex: 3,
            explanation: "Az egyéni védőeszköz juttatásának belső rendjét a munkáltató köteles írásban meghatározni; ez munkabiztonsági és munka-egészségügyi szaktevékenység.",
          },
        ],
      },
      {
        id: "A-07",
        number: 7,
        title: "Elsősegélynyújtás alapvető szabályai, életjelek vizsgálata, sérülések és ellátásuk",
        subQuestions: [
          "Melyek az elsősegélynyújtás alapvető szabályai?",
          "Beszéljen az életjelek vizsgálatáról!",
          "Milyen sérüléseket ismer?",
          "Hogyan történik ezek ellátása?",
        ],
        keyPoints: [
          "Az elsősegélynyújtás célja az élet megmentése, a további egészségkárosodás megakadályozása és a gyógyulás elősegítése; a legelső lépés mindig a helyszínbiztosítás.",
          "Mentőhívás (104 vagy 112): bejelentő neve és telefonszáma, mi történt, hol történt, sérültek száma/neme/életkora/állapota, majd meg kell várni a mentésirányító kérdéseit és tanácsait.",
          "Életjelenségek (beszéd, tudatos mozgás, légzés, szívműködés) vizsgálata az „érzem, látom, hallom” elvvel; a sérültet a nyilvánvaló, élettel összeegyeztethetetlen sérülés kivételével mindaddig élőnek kell tekinteni, amíg orvos a halált meg nem állapítja.",
          "A klinikai halál kb. 4 percig tart; eszméletlen, lélegző sérültet stabil oldalfekvésbe kell helyezni; légzés és szívműködés hiányában azonnal befúvásos lélegeztetést (16–20/perc) és mellkaskompressziót kell végezni (1 segélynyújtónál 15:2, 2 főnél 5:1 arányban a tananyag szerint).",
          "Vérzések: hajszáleres (szivárog → fedőkötés), visszeres (sötét, egyenletesen csorog → nyomókötés), ütőeres (élénkpiros, lüktetve fecskendez → azonnali ujjnyomás a seb és a szív között, végtagon átmeneti szorító körülkötés max. 1–1,5 óráig). Sebbe jódot vagy vattát tenni szigorúan tilos!",
          "Áramütésnél menteni csak 1000 V alatti áramkörből szabad (nagyfeszültségnél tilos közelíteni!); kisfeszültségnél első a kikapcsolás vagy szigetelt kiszabadítás, az áramütöttnek orvosi engedély nélkül étel, ital, gyógyszer nem adható.",
        ],
        sections: [
          {
            heading: "Az elsősegélynyújtás célja, szabályai, lépései és a mentőhívás",
            paragraphs: [
              "Az elsősegélynyújtás törvényben előírt és elsőrendű emberi kötelesség: az a beavatkozás, amellyel a balesetet szenvedett személynek az orvosi ellátás megkezdéséig segítünk.",
            ],
            bullets: [
              "Célja: az élet megmentése, a további egészségkárosodás megakadályozása, a gyógyulás elősegítése.",
              "Alapvető szabályai: határozott és nyugodt fellépés; saját magunk és a sérült biztonságának, nyugalmának megteremtése; kíméletes, emberséges beavatkozás; több sérült esetén ellátás a súlyosság sorrendjében.",
              "Lépései: 1. helyszínbiztosítás (saját és jelenlévők biztonsága); 2. kapcsolatteremtés és állapotfelmérés (tájékozódás, megnyugtatás); 3. életjelenségek vizsgálata és szaksegítség hívása; 4. szakszerű elsősegélynyújtás.",
              "Mentőhívás (104 vagy 112): közölni kell a bejelentő nevét és telefonszámát, mi történt, hol történt, a sérültek számát, nemét, életkorát és állapotát; a hívást csak a diszpécser kérdései és tanácsai után szabad befejezni.",
            ],
          },
          {
            heading: "A sérültek osztályozása súlyosság szerint",
            table: {
              headers: ["Súlyossági fokozat", "Jellemző sérülések, állapotok"],
              rows: [
                ["Életveszélyes sérült", "Klinikai halál; élettel összeegyeztethetetlen sérülés (még él); súlyos légzészavar; artériás vérzés; eszméletlenség; nyílt hasi sérülés; sokk; 30%-ot meghaladó testfelületű égés."],
                ["Súlyos sérült", "Bő vénás vérzés; gerinc-, medence-, borda- vagy combcsonttörés gyanúja; nyílt törés; nagy kiterjedésű lágyrész-sérülés; eszméleténél lévő koponyasérült; 5–30% közötti testfelületű égés."],
                ["Könnyű sérült", "Kar-, kéz- vagy lábfejtörés; rándulás, zúzódás; felületes lágyrész-sérülés; 5% testfelület alatti égés."],
              ],
            },
          },
          {
            heading: "Az életjelenségek vizsgálata és az újraélesztés",
            bullets: [
              "Életjelenségek vizsgálata („érzem, látom, hallom”): a legnyilvánvalóbb életjelek a beszéd, a tudatos mozgás, a légzés (mellkas és hasfal mozgása) és a szívműködés (füllel a bal mellbimbó alatt hallgatva, vagy pulzustapintással a csuklónál, nyak oldalán).",
              "Klinikai és biológiai halál: a légzés és szívműködés megállása a klinikai halál (kb. 4 percig tart, ekkor még van esély az újraélesztésre); a végleges, visszafordíthatatlan megállás a biológiai halál. Az újraélesztést 4 percen túl is folytatni kell, amíg orvos a halált meg nem állapítja vagy a keringés/légzés vissza nem tér.",
              "Eszméletlen, de lélegző sérült: szájüreg kitisztítása (étel, műfogsor, vér eltávolítása) és stabil oldalfekvésbe helyezés (megakadályozza a nyelv hátracsúszását; egyik láb nyújtva, másik csípőben és térdben hajlítva, test enyhén előredőlve).",
              "Befúvásos lélegeztetés és mellkaskompresszió: hanyatt fektetve, fejet hátraszegve orron át (vagy szájból-szájba) 16–20 befúvás/perc. Szívmegálláskor nyújtott karral a szegycsont alsó harmadán végzett kompresszió (kb. 1/mp): 1 fő esetén 4 kezdeti befúvás után 15 kompresszió és 2 befúvás váltakozva; 2 fő esetén 4 kezdeti befúvás után 5 kompresszió és 1 befúvás. Az életjeleket a 2. percben, majd 3–4 percenként ellenőrizzük, és újraélesztés után is állandó felügyelet szükséges.",
            ],
          },
          {
            heading: "Sebek, vérzések fajtái és ellátásuk",
            bullets: [
              "Sebek (vágott, húzott, szakadt): kettős veszélyük a fertőzés és a vérzés. A sérültet le kell ültetni/fektetni, a vérző testrészt megemelni; a seb környékét steril gézzel kifelé töröljük és kb. kétujjnyi sávban fertőtlenítjük (a sebet kimosni, jódozni, kézzel érinteni vagy közvetlenül vattát rátenni szigorúan tilos!).",
              "Hajszáleres vérzés (gyengén szivárog): steril fedőkötéssel (4–5 réteg steril géz + vatta + pólya vagy kötéscsomag) rendszerint eláll.",
              "Visszeres / gyűjtőeres vérzés (sötét vér egyenletesen csorog): nyomókötés (keményre összenyomott gézpárna a sebfedő fölé, szorosan pólyázva).",
              "Ütőeres vérzés (élénkpiros vér lüktetve fecskendez): azonnali ujjnyomás a seb és a szív között (nyaki ütőérnél hüvelykujjal a sérülés alatt, felkarnál a felkarcsonthoz, combnál a combhajlat közepén). Végtagon átmeneti szorító körülkötés (pl. háromszögű kendő + 25–30 cm-es fadarab) alkalmazható legfeljebb 1–1,5 óráig (utána rövid lazítás közvetlen géznyomás mellett).",
              "Utóellátás és tetanusz: nagy vérveszteségnél (sápadtság, szapora gyenge pulzus) vízszintes fektetés, alsó végtagok felpolcolása, eszméletnél folyadékpótlás; földdel szennyezett sebnél és állatharapásnál 6 órán belül tetanuszoltás szükséges; a belső vérzés csak orvosilag látható el.",
            ],
          },
          {
            heading: "Csont-, ízületi, vegyi/gáz-, égési és áramütéses sérülések ellátása",
            bullets: [
              "Csonttörések, rándulás, ficam: a csonttörés lehet fedett (alaki deformitás, fájdalom, rendellenes mozgathatóság, funkciókiesés) vagy nyílt (sebben látható csontvég → előbb sebellátás, aztán rögzítés). Legfontosabb a mozgás megakadályozása párnázott sínnel (a törés feletti és alatti ízületen is érjen túl; alsó végtagnál saroktól lapockáig 5–7 helyen kötözve). Rándulást, ficamot tilos helyretenni, törésként kell rögzíteni; a nagy fájdalom sokkot okozhat.",
              "Vegyi felmaródások és gázmérgezések: sav, lúg, fémsó okozta felmaródásnál azonnali bőséges vízzel való lemosás, majd orvosi ellátás és fedőkötés. Szén-monoxid (színtelen, szagtalan, levegőnél könnyebb, cseresznyepiros bőr/ajak) és szén-dioxid (savanyú szagú, levegőnél nehezebb) mérgezésnél azonnali kivitel friss levegőre, szükség esetén újraélesztés és oxigénpótlás.",
              "Égési sérülések (I–IV. fok, IV. fok = elszenesedés): 5%-nál nagyobb kiterjedésű égésnél kórházi ellátás szükséges. A sebet kézzel érinteni tilos; száraz steril gézzel, sok vattával és laza pólyával fedjük, itatjuk és mielőbb orvoshoz juttatjuk.",
              "Áramütés: elvi sorrend: 1. kiszabadítás, 2. elsősegély, 3. orvos/mentő, 4. tűzoltóság/rendőrség (ha kell), 5. munkahelyi vezető. Menteni csak 1000 V alatt szabad (kikapcsolással, vagy szigetelt eszközzel / száraz felületen, ruha segítségével – vizes padlón tilos!). Nagyfeszültségnél tilos közelíteni, csak a villamos művek szakembere kapcsolhatja ki. Eszméletnél lévő áramütöttnek orvosi engedély nélkül étel, ital, gyógyszer nem adható; eszméletlennél életjelek vizsgálata, stabil oldalfekvés vagy az újraélesztés ABC-je.",
            ],
          },
        ],
        quiz: [
          {
            id: "A-07-q1",
            question: "Mi minden esetben az elsősegélynyújtás legelső lépése?",
            options: [
              "A sérült azonnali felemelése és elszállítása",
              "A seb jódozása és vattával való kitömése",
              "A helyszínbiztosítás (saját, sérült és jelenlévők biztonsága)",
              "Fájdalomcsillapító gyógyszer beadása",
            ],
            correctIndex: 2,
            explanation: "Minden esetben a legelső teendő a helyszínbiztosítás, hogy a segélynyújtó, a sérült és a jelenlévők ne kerüljenek további veszélybe.",
          },
          {
            id: "A-07-q2",
            question: "Melyik jellemző az ütőeres (artériás) vérzésre?",
            options: [
              "Élénkpiros vér sugárban, ütemesen, lüktetve fecskendez",
              "Sötétvörös vér kis nyomással, egyenletesen csorog",
              "A vér csak gyengén szivárog a sebfelületen",
              "A bőr felületén egyáltalán nem látható vér",
            ],
            correctIndex: 0,
            explanation: "Ütőeres vérzésnél élénkpiros vér lüktetve, sugárban fecskendez; azonnali ujjnyomás szükséges a seb és a szív között.",
          },
          {
            id: "A-07-q3",
            question: "Legfeljebb mennyi ideig maradhat fent a végtagra felhelyezett szorító körülkötés lazítás nélkül?",
            options: [
              "10–15 percig",
              "1–1,5 óráig",
              "4–5 óráig",
              "Korlátlan ideig",
            ],
            correctIndex: 1,
            explanation: "A szorítókötés csak átmenetileg, legfeljebb 1–1,5 óráig alkalmazható, mert azon túl a végtag elhalása következhet be.",
          },
          {
            id: "A-07-q4",
            question: "Milyen feszültséghatár alatt szabad áramütöttet kiszabadítani az áramkörből?",
            options: [
              "Csak 50 V alatt",
              "Csak 230 V alatt",
              "Bármilyen feszültségnél fanyelű lapáttal",
              "1000 V alatti (kisfeszültségű) áramkörből; nagyfeszültségnél tilos közelíteni",
            ],
            correctIndex: 3,
            explanation: "Menteni csak 1000 V alatti áramkörből szabad; nagyfeszültség esetén az áramütötthöz közelíteni tilos, a kikapcsolást csak a villamos művek szakembere végezheti.",
          },
        ],
      },
      {
        id: "A-08",
        number: 8,
        title: "A tűz keletkezése, a tűz jelzése és a tűzveszélyességi osztályok",
        subQuestions: [
          "Beszéljen a tűz keletkezéséről!",
          "Hogyan jelezzük a tüzet?",
          "Mutassa be a tűzveszélyességi osztályokat és jellemzőiket!",
        ],
        keyPoints: [
          "Az égés négy egyidejű feltétele: éghető anyag, égéshez szükséges oxigén, gyulladási hőmérséklet, valamint e három feltétel egyidejű, egy térben való megléte.",
          "Lobbanásponton a gőzök gyújtóforrással ellobbannak (eltávolítva leállnak), gyulladásponton a gyújtóforrás eltávolítása után is égnek tovább, öngyulladási hőmérsékleten külső gyújtóforrás sem kell.",
          "Az égés sebessége szerint: lassú (mm/s), normális (cm/s), gyors (dm/s) és robbanás (100–12 000 m/s, ezen belül explózió 100–1000 m/s és detonáció >1000 m/s).",
          "A tűz jelzése lehet közvetlen (105 tűzoltóság vagy 112 egységes segélyhívó: pontos cím, mi ég/mi veszélyeztetett, van-e emberélet veszélyben, jelző neve és száma) vagy közvetett (kiabálás, vészcsengő, kézi jelzésadó, házi telefon).",
          "Az 54/2014. (XII. 5.) BM rendelet (OTSZ) szerint az anyagok 3 tűzveszélyességi osztályba tartoznak: fokozottan tűz- vagy robbanásveszélyes, mérsékelten tűzveszélyes és nem tűzveszélyes.",
          "A Tűzriadó Terv tartalmazza a tűzjelzés és riasztás rendjét, a kiürítés módját, a dolgozók teendőit, a főbb veszélyforrásokat, valamint a helyszín- és alaprajzokat (központi elzárók, vízszerzési helyek, kiürítési útvonalak).",
        ],
        sections: [
          {
            heading: "Az égés feltételei, sebessége és alapfogalmai",
            paragraphs: [
              "Az égés az éghető anyag és az oxigén hőfejlődéssel járó (exoterm) reakciója, amelyet füst-, illetve lángképződés kísér. A robbanás az energia szélsőségesen gyors felszabadulása, amely a környező levegő hirtelen felmelegedésével és nyomásnövekedésével pusztító léglökési hullámot hoz létre.",
            ],
            bullets: [
              "Az égés feltételei: 1. éghető anyag, 2. égéshez szükséges oxigén, 3. égéshez szükséges hőmérséklet, 4. a három feltétel egyidejűleg, egy térben való jelenléte.",
              "Lobbanáspont: az a legalacsonyabb hőmérséklet, amelyen az anyag gőzei gyújtóeszközzel meggyújthatók (ellobbannak), de a gyújtóforrást eltávolítva az égés leáll.",
              "Gyulladáspont: az a legalacsonyabb hőmérséklet, amelyen a gyújtóforrást eltávolítva az égés fennmarad.",
              "Öngyulladási hőmérséklet: az a legalacsonyabb hőmérséklet, amelyen az anyag külső gyújtóeszköz nélkül is meggyullad.",
            ],
            table: {
              headers: ["Égési kategória", "Terjedési sebesség", "Példa"],
              rows: [
                ["Lassú égés", "mm/másodperc", "Izzás, rothadás, bomlás"],
                ["Normális égés", "cm/másodperc", "Szilárd éghető anyagok szokásos égése"],
                ["Gyors égés", "dm/másodperc", "Tűzveszélyes folyadék égése"],
                ["Robbanás – explózió", "100–1 000 m/másodperc", "Lőpor"],
                ["Robbanás – detonáció", "> 1 000 m/másodperc (12 000 m/s-ig)", "Brizáns robbanóanyagok"],
              ],
            },
          },
          {
            heading: "A tűz jelzésének módjai, a Tűzriadó Terv és az automata tűzjelzők",
            bullets: [
              "Közvetlen riasztás: a tűzjelzés közvetlenül a tűzoltóságra fut be (105 vagy 112; ennek hiányában rendőrség, mentők vagy polgármesteri hivatal). A telefonos tűzjelzés 4 kötelező eleme: a tűzeset pontos helye (címe); mi ég, milyen káreset történt, mi van veszélyeztetve; van-e emberélet veszélyben; a jelző neve és telefonszáma.",
              "Közvetett riasztás: emberi vagy technikai eszköz közbeiktatásával (hangos kiabálás, kongatás, vészcsengő, házi telefon, kültéri riasztó, falra szerelt kézi jelzésadó). A munkahelyen a tüzet minden esetben be kell jelenteni.",
              "Tűzriadó Terv: veszélyhelyzet-kezelési forgatókönyv, amely tartalmazza a tűzjelzés és riasztás rendjét, a létesítmény elhagyásának módját, a dolgozók tűz esetére szóló teendőit (tűzoltás, mentés, leállítás, áramtalanítás), a főbb veszélyforrásokat, valamint a helyszín- és alaprajzokat (központi elzárók/kapcsolók, vízszerzési helyek, kiürítési útvonalak).",
              "Automata tűzjelző berendezések: analóg, intelligens (centralizált vagy decentralizált) rendszerek; a címzett érzékelők (detektorok) folyamatos jelszintet küldenek a központnak, amely több detektor jelzését együttesen is képes értékelni.",
            ],
          },
          {
            heading: "Az anyagok tűzveszélyességi osztályai (54/2014. BM rendelet – OTSZ)",
            paragraphs: [
              "Az Országos Tűzvédelmi Szabályzat (54/2014. (XII. 5.) BM rendelet) a tűzvédelmi követelményeket az anyagok tűzveszélyességi osztálya, valamint az építmény/kockázati egység kockázati osztálya alapján határozza meg.",
            ],
            table: {
              headers: ["Tűzveszélyességi osztály", "Jellemző anyagok és kritériumok"],
              rows: [
                [
                  "Fokozottan tűz- vagy robbanásveszélyes",
                  "Instabil és 1.1–1.5. alosztályú robbanóanyagok; 1–2. kategóriájú tűzveszélyes gázok, aeroszolok, szilárd anyagok; piroforos anyagok; A–D önreaktív anyagok és szerves peroxidok; vízzel tűzveszélyes gázt kibocsátó (1–2. kat.) és 1. kat. oxidáló anyagok; 21 °C alatti zárttéri, vagy 21 °C zárttéri és legfeljebb 55 °C nyílttéri lobbanáspontú folyadékok/olvadékok; 35 °C feletti üzemi hőmérsékletű folyadékok (ha üzemi hőmérséklet > nyílttéri lobbanáspont − 20 °C, kivéve ≥50 °C-os gázolaj/tüzelőolaj/petróleum); éghető gázok, gőzök, ködök és robbanásveszélyes porkeverékek.",
                ],
                [
                  "Mérsékelten tűzveszélyes",
                  "1.6. alosztályú robbanóanyag; 1. kat. oxidáló gáz; E–G önreaktív anyagok és szerves peroxidok; önmelegedő anyagok; 3. kat. vízzel tűzveszélyes gázt képző anyagok; 2–3. kat. oxidáló folyadékok/szilárd anyagok; 55 °C feletti nyílttéri lobbanáspontú folyadékok/olvadékok; ≥50 °C nyílttéri lobbanáspontú gázolaj, tüzelőolaj és világításra használt petróleum; egyéb szilárd éghető anyagok; égést tápláló gázok (levegő kivételével); 150 °C feletti gyulladási hőmérsékletű B–F építőanyagok.",
                ],
                [
                  "Nem tűzveszélyes",
                  "A nem éghető anyagok (amelyek nem tartoznak a fenti két osztályba), az A1 vagy A2 tűzvédelmi osztályú építőanyagok, valamint a CLP szerinti 3. kategóriába tartozó aeroszolok.",
                ],
              ],
            },
          },
        ],
        quiz: [
          {
            id: "A-08-q1",
            question: "Mi jellemzi a lobbanáspontot a gyulladásponthoz képest?",
            options: [
              "Lobbanásponton a gyújtóforrás eltávolítása után az égés leáll",
              "Lobbanásponton külső gyújtóforrás nélkül is meggyullad az anyag",
              "Lobbanásponton kizárólag fémek égnek",
              "Lobbanásponton az anyag már felrobban",
            ],
            correctIndex: 0,
            explanation: "Lobbanásponton a gőzök gyújtóforrással ellobbannak, de a gyújtóforrás eltávolításával az égés leáll; gyulladásponton viszont tovább égnek.",
          },
          {
            id: "A-08-q2",
            question: "Melyik tűzveszélyességi osztályba tartozik a legalább 50 °C nyílttéri lobbanásponttal rendelkező gázolaj és tüzelőolaj az OTSZ szerint?",
            options: [
              "Nem tűzveszélyes osztályba",
              "Mérsékelten tűzveszélyes osztályba",
              "Fokozottan tűz- vagy robbanásveszélyes osztályba",
              "A1 építőanyag osztályba",
            ],
            correctIndex: 1,
            explanation: "Az OTSZ 9. § (2) b) bd) pontja alapján a legalább 50 °C nyílttéri lobbanáspontú gázolaj, tüzelőolaj és világításra használt petróleum a mérsékelten tűzveszélyes osztályba tartozik.",
          },
          {
            id: "A-08-q3",
            question: "Mi a különbség az explózió és a detonáció között?",
            options: [
              "Az explózió lassú izzás, a detonáció normális égés",
              "Az explózió csak vízzel oltható, a detonáció homokkal",
              "Az explózió 100–1 000 m/s, a detonáció 1 000 m/s feletti terjedési sebességű robbanás",
              "Nincs sebességbeli különbség köztük",
            ],
            correctIndex: 2,
            explanation: "Robbanáson belül az explózió 100–1 000 m/s (pl. lőpor), míg a detonáció >1 000 m/s (pl. brizáns robbanóanyagok) terjedési sebességű.",
          },
          {
            id: "A-08-q4",
            question: "Melyik adat NEM kötelező eleme a tűzoltóság (105 / 112) felé történő telefonos tűzjelzésnek?",
            options: [
              "A tűzeset pontos helye (címe)",
              "Mi ég, mi van veszélyeztetve, és van-e emberélet veszélyben",
              "A jelző neve és a jelzésre használt telefonszám",
              "Az épület építési évszáma és a tulajdonos adószáma",
            ],
            correctIndex: 3,
            explanation: "A tűzjelzésnek tartalmaznia kell a pontos címet, hogy mi ég és mi veszélyeztetett, van-e emberélet veszélyben, valamint a jelző nevét és telefonszámát.",
          },
        ],
      },
      {
        id: "A-09",
        number: 9,
        title: "Tűzosztályok, tűzoltó anyagok, készülékek és használatuk",
        subQuestions: [
          "Milyen tűzosztályokat ismer?",
          "Mutassa be a tűzoltó anyagokat és készülékeket!",
          "Hogyan történik ezek használata?",
        ],
        keyPoints: [
          "A négy fő tűzosztály (az égő anyag szerint): A – szilárd, szerves eredetű anyagok (fa, papír, szén, szalma); B – folyékony vagy olvadék anyagok; C – éghető gázok; D – fémek, fémötvözetek tüzei.",
          "A tűzoltás elve az égés feltételeinek valamelyikének megszüntetése (hűtés, fojtás/oxigénkiszorítás, éghető anyag elvonása, kémiai inhibíció).",
          "Vizet tilos használni alkáli- és könnyűfémeknél, megolvadt fémeknél, vízzel hevesen reagáló anyagoknál és meghatározott feszültségű elektromos berendezéseknél.",
          "A hordozható tűzoltó készülék üzemképes tömege legfeljebb 20 kg, használhatósági hőmérséklet-tartománya -15 és +40 °C között szavatolt, karbantartása évente kötelező (BM OKF regisztrált szervezet, öntapadós matrica, tartály élettartama általában 20 év).",
          "Porral és habbal oltó készülék akkor üzemképes, ha a nyomásmérő mutatója a zöld mezőben áll; porral oltásnál biztosítószeg kihúzása után az oltóport a lángzónába kell juttatni felülről lefelé, vízszintesen pásztázva (nem az égő anyag felületére, hogy ne szórja szét!).",
          "Szén-dioxiddal oltó készüléknél a kiáramló -78 °C-os CO₂ súlyos fagyást okozhat (a tölcséres szórófejet tilos megfogni!), zárt térben fulladásveszélyes, izzó/parázsló anyagokra (A) és fémekre (D) nem alkalmas; a tűzoltó eszközök jelölése piros alapon fehér piktogramos négyszögletes tábla.",
        ],
        sections: [
          {
            heading: "Tűzosztályok",
            paragraphs: [
              "A tűzosztályok az égő anyag halmazállapota és tulajdonságai alapján határozzák meg, milyen oltóanyaggal és tűzoltó készülékkel oltható biztonságosan az adott tűz.",
            ],
            table: {
              headers: ["Tűzosztály", "Égő anyag jellege", "Példák"],
              rows: [
                ["A", "Szilárd, általában szerves eredetű anyagok tüze, amelyek lángolás és/vagy parázslás kíséretében égnek", "Fa, papír, szén, szalma, textil"],
                ["B", "Folyékony vagy cseppfolyós szilárd anyagok (olvadékok) tüzei", "Benzin, olajok, oldószerek, műanyag-olvadékok"],
                ["C", "Éghető gázok tüzei", "Földgáz, PB-gáz, acetilén, hidrogén"],
                ["D", "Fémek, fémötvözetek tüzei", "Magnézium, alumíniumpor, alkálifémek"],
              ],
            },
          },
          {
            heading: "Tűzoltó anyagok jellemzői és alkalmazásuk",
            bullets: [
              "Víz: legolcsóbb, nem mérgező, nem összenyomható (akár 90 bar nyomásig), nagy hőelvonó képességű és tömlőn messzire szállítható. Hátrányai: téli fagyásveszély, jelentős vízkár, az éghető folyadékok többsége úszik rajta. Tilos használni alkáli- és könnyűfémeknél, megolvadt fémeknél, vízzel hevesen reagáló anyagoknál és meghatározott feszültségű elektromos berendezéseknél.",
              "Tűzoltó homok: „TŰZOLTÓ HOMOK” feliratú ládákban, tartályokban tárolják, mellette kötelezően rendelkezésre kell állnia lapátnak a kiszóráshoz.",
              "Tűzoltó takaró: egyszer használatos eszköz, elsősorban éghető folyadékok és emberi ruházat oltására.",
              "Tűzoltó habok: gőzzel, gázzal vagy levegővel töltött buborékok folyadékhártyával elválasztva (képzéséhez habképző anyag, víz, levegő és habfejlesztő szükséges).",
              "Tűzoltó porok: 15–80 mikrométeres szemcseméretű, nem mérgező, elektromosan nem vezető, nedvességtaszító (de tömörödésre, csomósodásra hajlamos) porok, CO₂ vagy nitrogén hajtógázzal. Oltóhatásuk: hűtő-bomlási hatás, oxigénkoncentráció-csökkentés, fojtó-kiszorító hatás.",
              "Tűzoltó gázok (halonok, szén-dioxid/CO₂ szénsavhó, inert semleges gázok – nitrogén): zárt térben, gépek, számítógépek, elektromos tápegységek, laboratóriumok védelmére előnyösek. Oltóhatásuk: fojtó-kiszorító, hűtő-kiegyenlítő, szublimációs (CO₂ szárazjég) és homogén kémiai inhibíció.",
            ],
          },
          {
            heading: "Tűzoltó készülékek csoportosítása, karbantartása és automata sprinkler rendszerek",
            bullets: [
              "Tűzoltó készülék követelményei: biztonságos, egyszerűen kezelhető, megbízható, hatékony; használhatósági hőmérséklet-tartománya -15 és +40 °C között szavatolt.",
              "Csoportosításuk: 1. oltóanyag szerint (vízzel, habbal, gázzal, porral oltó); 2. hajtóanyag szerint (semleges gáz: CO₂, N, Ar, He vagy sűrített levegő); 3. hajtóanyag tárolása szerint (állandó nyomású / belenyomott gázos, illetve nem állandó nyomású külső vagy belső hajtóanyag-palackos); 4. nagyság szerint (hordozható ≤20 kg készenléti tömegű és szállítható).",
              "Karbantartás és élettartam: az MSZ EN 3 és MSZ EN 1866 szabványú készülékeket évente kell felülvizsgáltatni BM OKF regisztrációs számmal rendelkező szervezettel; erről öntapadós matrica tanúskodik (enélkül nem üzemképes!). A tartályba ütött gyártási év és próbanyomás alapján általában 20 évig tarthatók használatban.",
              "Automata sprinkler rendszerek (tápvezeték → riasztószelep → fő elosztóvezeték → elosztóvezeték → sprinkler csőág → sprinkler): nedves rendszer (túlnyomásos víz), száraz rendszer (sűrített levegő), vegyes rendszer (nedveshez csatlakozó korlátozott száraz szakasz), elővezérelt rendszer (száraz rendszer tűzjelzővel összekapcsolva).",
            ],
            table: {
              headers: ["Sprinklerfej színjelölése", "Nyitási hőmérséklet (°C)", "Nyitási hőmérséklet (°F)"],
              rows: [
                ["Narancssárga", "57 °C", "135 °F"],
                ["Piros", "68 °C", "155 °F"],
                ["Sárga", "79 °C", "175 °F"],
                ["Zöld", "93 °C", "200 °F"],
                ["Kék", "141 °C", "286 °F"],
                ["Lila (ibolya)", "182 °C", "360 °F"],
              ],
            },
          },
          {
            heading: "A porral, habbal és szén-dioxiddal oltó készülékek használata és jelölése",
            bullets: [
              "Porral oltó készülék (A, B, C tűzosztály és feszültség alatti villamos berendezés): részei az oltóanyagtartály és a fejrész (szelepkar/működtető, biztosítószeg, portömlő, nyomásmérő óra – mutatója a zöld mezőben legyen!). Használata: 1. biztosítószeg kihúzása, 2. tömlő tűzre irányítása, 3. működtető kar lenyomása. Az oltóport a lángzónába kell juttatni felülről lefelé haladva, vízszintes mozgatással (nem közvetlenül az égő anyagra, mert szétszórja a tűzfészket!). Lángolás után is hívni kell a tűzoltóságot az esetleges parázslás és rejtett átterjedés miatt; a használt készüléket haladéktalanul pótolni kell.",
              "Habbal oltó készülék (nyomásmérő óra a zöld mezőben): alkalmas éghető folyadékok, szilárd anyagok, közlekedési, gumi-, konyhai és gépjárműtüzek oltására, valamint mérgező anyagok párolgásának csökkentésére. Tilos használni villamos feszültség alatt álló berendezéseknél (kivéve külön tanúsított kivitel korlátai között), gáztüzeknél, cseppfolyós gázoknál, magasból lezúduló/nyomás alatti folyadékoknál, karbidoknál és alkálifémeknél.",
              "Szén-dioxiddal (CO₂) oltó készülék: alkalmas éghető folyadékok (B) és villamos feszültség alatt álló berendezések oltására; nem használható izzó, parázsló szilárd anyagoknál (A) és éghető fémeknél (D). Tölcsérszerű szórófeje van, amelyet használat közben tilos megfogni (csak a fogantyút!), mert a -78 °C-os szén-dioxid súlyos fagyási sérülést okoz; zárt térben (pl. szerverszobában) oxigénkiszorító hatása miatt fulladásveszélyes, csak légzésvédelemmel alkalmazható.",
              "Tűzoltó eszközök jelölése: négyszögletes táblákon, piros alapon fehér betűkkel és rajzi jelekkel (piktogramokkal).",
            ],
          },
        ],
        quiz: [
          {
            id: "A-09-q1",
            question: "Melyik tűzosztályba tartoznak az éghető gázok tüzei?",
            options: [
              "A tűzosztály",
              "B tűzosztály",
              "C tűzosztály",
              "D tűzosztály",
            ],
            correctIndex: 2,
            explanation: "A tűzosztályok: A = szilárd szerves anyagok, B = folyékony/olvadék anyagok, C = éghető gázok, D = fémek, fémötvözetek.",
          },
          {
            id: "A-09-q2",
            question: "Hová kell irányítani az oltóport porral oltó készülék használatakor?",
            options: [
              "A lángzónába, felülről lefelé haladva és vízszintesen pásztázva",
              "Közvetlenül az égő anyag alsó tűzfészkébe, hogy szétterítse",
              "Kizárólag a mennyezetre, hogy onnan hulljon alá",
              "A helyiség ablakai felé",
            ],
            correctIndex: 0,
            explanation: "Az oltóport a lángzónába kell juttatni felülről lefelé, vízszintesen mozgatva; az égő anyag felé tartva a kiáramló por szétszórja az égő anyagot és új tűzfészkeket hoz létre.",
          },
          {
            id: "A-09-q3",
            question: "Miért tilos kézzel megfogni a szén-dioxiddal oltó készülék tölcsérszerű szórófejét használat közben?",
            options: [
              "Mert a tölcsér 200 °C fölé forrósodik",
              "Mert a kiáramló -78 °C-os szén-dioxid súlyos fagyási sérülést okozhat",
              "Mert nagyfeszültségű áram halad át rajta",
              "Mert eltömíti a nyomásmérő órát",
            ],
            correctIndex: 1,
            explanation: "A CO₂-oltóból kiáramló -78 °C-os szén-dioxid súlyos fagyási sérülést okozhat, ezért csak a fogantyút szabad megfogni.",
          },
          {
            id: "A-09-q4",
            question: "Milyen gyakran kötelező elvégeztetni az MSZ EN 3 szabvány szerinti tűzoltó készülékek karbantartását?",
            options: [
              "Ötévente",
              "Háromévente",
              "Kétévente",
              "Évente, BM OKF regisztrációs számmal rendelkező szervezettel",
            ],
            correctIndex: 3,
            explanation: "Az MSZ EN 3 és MSZ EN 1866 szabvány szerinti tűzoltó készülékek karbantartását évente kell elvégeztetni BM OKF regisztrált szervezettel, amit öntapadós matrica igazol.",
          },
        ],
      },
      {
        id: "A-10",
        number: 10,
        title: "Műszak előtti gépkezelői ellenőrzési teendők és a műszakos vizsgálat menete",
        subQuestions: [
          "Milyen ellenőrzési teendői vannak a gépkezelőnek a műszak megkezdése előtt?",
          "Fejtse ki a műszakos vizsgálat menetét!",
        ],
        keyPoints: [
          "A műszakos vizsgálat célja, hogy a gépkezelő a munka megkezdése előtt meggyőződjön arról: a gép megfelel a használati utasítás műszaki, üzemeltetési és biztonságtechnikai előírásainak.",
          "A műszakos vizsgálat két fő részből áll: szemrevételezéses vizsgálat (a gép körbejárásával, álló állapotban) és üresjárati funkciópróba / működési vizsgálat (beindítva, terheletlenül).",
          "Üresjárati funkciópróbánál a munkavégző és emelő egységeket egyik végállástól a másikig ki kell járatni a végálláshatárolók ellenőrzéséhez.",
          "A kormánykerék holtjátéka üzemszerű állapotban legfeljebb 20° lehet; a semleges helyzetbe visszatérő kezelőelemeknél a vezérelt mozgásnak azonnal meg kell szűnnie.",
          "A gépek biztonsági berendezései (védőburkolatok, táblák, fény- és hangjelzők, hidraulikus túlterhelés-, túlnyomás-, visszacsapó és zuhanásgátló szelepek, reteszelők, végálláskapcsolók, fék, biztonsági öv) hibátlan működése kötelező.",
          "A műszakos vizsgálat eredményét és az észlelt hibákat kötelező dokumentálni (emelőgépnaplóban, gépnaplóban vagy munkagépnaplóban), a hibát pedig azonnal jelezni kell a felettes vezetőnek.",
        ],
        sections: [
          {
            heading: "A műszakos vizsgálat célja és fő szakaszai",
            paragraphs: [
              "A gép üzemeltetését megelőző műszakos vizsgálat a gépkezelő egyik legfontosabb feladata, amelynek részletes tárgyát és módját az adott gép kezelési utasítása határozza meg. Elmulasztása rendellenes működéshez, súlyos anyagi kárhoz vagy akár halálos balesethez vezethet.",
            ],
            bullets: [
              "1. Szemrevételezéses vizsgálat: a gépkezelő körbejárja az álló gépet, ellenőrzi a szerkezeti elemeket, a biztonsági berendezéseket, jelöléseket, tömítettséget és folyadékszinteket.",
              "2. Üresjárati funkciópróba (működési vizsgálat): a gép beindítása után terheletlen állapotban minden funkciót és szerkezeti egységet kipróbál; a munkavégző és emelő egységeket egyik végállástól a másikig kijáratja a végálláshatárolók működőképességének ellenőrzésére.",
            ],
          },
          {
            heading: "A szemrevételezéses vizsgálat ellenőrzési pontjai",
            bullets: [
              "Dokumentáció és jelölések: emelőgépnapló / gépnapló megléte; adattábla, terhelési diagram, biztonsági jelzések, feliratok és kezelőelem-ábrák olvashatósága.",
              "Vázszerkezet és védelem: vázszerkezet alakváltozása, torzulása, korróziója; védőburkolatok, védőtető, villarács, tetőrács, vezetőfülke állapota és biztonsági színjelzése.",
              "Futómű és fék: kerekek felerősítése, gumiabroncsok állapota és levegőnyomása; fékfolyadék és fékhengerek állapota.",
              "Hidraulika és emelőmechanika: csővezetékek állapota és külső sérülés elleni védelme; terheléshatároló illetéktelen beavatkozás elleni védelme; csőtörés elleni védőszelepek; emelőlánc, görgők, csúszófelületek, csapágyak holtjátéka, biztosítások, kenés; emelővilla, megfogók és acélszerkezet repedésmentessége, kopása.",
              "Elektromos rendszer és motor: akkumulátor, csatlakozó vezetékek, saruk, töltőcsatlakozók, celladugók és feltöltöttség; kapcsolók, érintkezők; motor tisztasága, villamos motor szellőzése, csapágyak, kollektor, kefetartó, szénkefék és tekercselések állapota.",
            ],
          },
          {
            heading: "Működési vizsgálat és a gépek biztonsági berendezései",
            bullets: [
              "Fék- és kormányszerkezet: üzemi és rögzítőfék hatásossága; kormányszerkezet működése; kormánykerék holtjátéka üzemszerű állapotban legfeljebb 20°.",
              "Kezelőelemek: karok, pedálok kenése, szorulás- és berágódásmentessége, kezelési irányhűsége, visszatérése semleges helyzetbe (kivéve fokozatváltó, irányváltó, nyomógombos funkciók), és a vezérelt mozgás azonnali megszűnése elengedéskor.",
              "Hidraulikus rendszer és jelzők: egyenletes, rángatásmentes működés, véghelyzet-határolás és munkahengerek szinkron mozgása, csatlakozók és munkahengerek szivárgásmentessége, hidraulikaolaj-szint; hang- és fényjelzők, műszerek működése.",
              "Gépeken alkalmazott biztonsági berendezések: védőburkolatok; biztonsági táblák és jelölések; fény- és hangjelzők (féklámpa, kürt, sárga villogó, helyzetjelző, tolatólámpa, csipogó); hidraulikai biztonsági elemek (túlterhelésgátló, visszacsapó, túlnyomás-határoló és zuhanásgátló szelep); jelzőműszerek; reteszelő, összehangoló, kétkezes, önműködő visszakapcsolós, alakzárásos, érzékelő és határoló berendezések; fék, biztonsági öv, tolatóradar, nyomatékhatároló.",
            ],
          },
          {
            heading: "Dokumentációs és jelzési kötelezettség meghibásodás esetén",
            paragraphs: [
              "Emelőgépeknél kötelezően emelőgépnaplót, egyéb munkagépeknél gépnaplót vagy munkagépnaplót kell vezetni, amelyben minden műszakos vizsgálatot, meghibásodást és a hibaelhárítás tényét is rögzíteni kell.",
            ],
            bullets: [
              "Meghibásodás észlelésekor a gépkezelő köteles azt bejegyezni a naplóba és azonnal jelezni felettes vezetőjének.",
              "Biztonságot veszélyeztető hiba esetén a géppel a munka nem kezdhető meg, illetve a gépet üzemen kívül kell helyezni a javítás elvégzéséig.",
            ],
          },
        ],
        quiz: [
          {
            id: "A-10-q1",
            question: "Legfeljebb mekkora lehet a kormánykerék holtjátéka üzemszerű állapotban a működési vizsgálat során?",
            options: [
              "5°",
              "10°",
              "20°",
              "45°",
            ],
            correctIndex: 2,
            explanation: "A műszakos működési vizsgálat előírása szerint a kormánykerék holtjátéka üzemszerű állapotban legfeljebb 20° lehet.",
          },
          {
            id: "A-10-q2",
            question: "Miért kell az üresjárati funkciópróbánál a munkavégző és emelő egységeket egyik végállástól a másikig kijáratni?",
            options: [
              "A gumiabroncsok bemelegítése céljából",
              "Az akkumulátor lemerítése érdekében",
              "A gépnapló kitöltésének kiváltására",
              "A végálláshatárolók működőképességének ellenőrzése miatt",
            ],
            correctIndex: 3,
            explanation: "Az üresjárati funkciópróba során a végálláshatárolók működőképességének ellenőrzése miatt kell a munkavégző, emelő egységeket végállástól végállásig kijáratni.",
          },
          {
            id: "A-10-q3",
            question: "Mi a gépkezelő kötelessége, ha a műszakos vizsgálat során meghibásodást észlel?",
            options: [
              "Csak a műszak végén szóban megemlíteni a következő kezelőnek",
              "Rögzíteni az emelőgép-/gépnaplóban és jelezni a felettes vezetőjének",
              "A hibát szigetelőszalaggal eltakarni és folytatni a munkát",
              "Saját költségen pótalkatrészt vásárolni",
            ],
            correctIndex: 1,
            explanation: "A műszakos vizsgálatokat és a meghibásodásokat kötelező az emelőgépnaplóban (vagy gépnaplóban) rögzíteni, a hibát pedig jelezni kell a felettes vezetőnek.",
          },
        ],
      },
      {
        id: "A-11",
        number: 11,
        title: "Egyéni és csoportos védőeszközök a gépekkel végzett munka során",
        subQuestions: [
          "Beszéljen a gépekkel történő munkavégzés során használt egyéni és csoportos védőeszközökről!",
          "Mit kell tennie ezekkel kapcsolatban?",
        ],
        keyPoints: [
          "A munkavédelem elsődlegesen műszaki-szervezési megoldásokra és csoportos védőeszközökre (korlátok, védőfalak, gépburkolatok) támaszkodik; ha ezek nem nyújtanak teljes védelmet, kiegészítésként kötelező az egyéni védőeszköz.",
          "Egyéni védőeszköz minden olyan eszköz, amelyet egy személy visel vagy használ az egészségét és biztonságát fenyegető kockázatok elleni védekezésre; kihordási ideje nincs.",
          "A gépkezelőnél használt egyéni védőeszközök testrész szerint: fejvédők (sisak, hajtakaró sapka), arc- és szemvédők, légzésvédők, hallásvédők (fültok, füldugó), védőruházat, lábvédők (orrmerevítős, csúszásgátlós, szigetelt talpú) és védőkesztyűk.",
          "Ahol az egyéni védőeszköz előírt, ott a munkavégzés feltétele: hiányában a munkát nem szabad megkezdeni, illetve a védőeszköz nélküli munkát le kell állítani.",
          "A munkáltató köteles a védőeszközöket térítésmentesen biztosítani, karbantartásukról és tisztításukról gondoskodni, valamint a juttatás belső rendjét írásban (szakemberek bevonásával) meghatározni.",
          "A gépkezelő jogosult megkövetelni a szükséges védőeszközök biztosítását, és köteles azokat rendeltetésszerűen használni, a tőle elvárható tisztításukról gondoskodni és hibájukat jelezni.",
        ],
        sections: [
          {
            heading: "Egyéni és csoportos védőeszközök fogalma és alapelvei",
            bullets: [
              "Csoportos (kollektív) védőeszközök: a védőeszköz vagy berendezés hatósugarán belül tartózkodó valamennyi személy védelmét szolgálják (pl. védőkorlátok, védőfalak, védőburkolatok).",
              "Egyéni védőeszközök: egy személy által viselt vagy használt készülékek, felszerelések a munkavégzés során fennmaradó kockázatok ellen.",
              "Elsőbbségi sorrend: a biztonságos munkavégzést elsődlegesen biztonságos gépekkel, technológiával és kollektív védelemmel kell megoldani; ahol ez nem ad teljes biztonságot, kiegészítésképpen kötelező az egyéni védőeszköz.",
              "Munkavégzési feltétel: védőeszköz hiányában a munka nem kezdhető meg, illetve le kell állítani; az ellátás a munkáltató át nem hárítható kötelessége; kihordási ideje nincs.",
            ],
          },
          {
            heading: "Egyéni védőeszközök csoportjai gépkezelésnél",
            bullets: [
              "Fejvédők: munkavédelmi sisak mechanikai sérülések ellen; sapka/kendő szennyeződések ellen, illetve kötelezően ott, ahol a forgó-mozgó gépalkatrészek miatt a hajat takarni kell.",
              "Arc- és szemvédők: fejpántra vagy sisakra szerelt arcvédő lemez (mechanikai, hő-, sugárzási, vegyi ártalom ellen), ívhegesztő pajzs; védőszemüveg por, szemcsék, forgácsok ellen.",
              "Légzésvédők: félálarc, kombinált félálarc, teljes álarc, frisslevegős és sűrített levegős készülékek (por, füst, köd, gázok, gőzök ellen).",
              "Hallásvédők: védősisak, védő fültok, zajvédő füldugó, zajvédő vatták.",
              "Védőruházat, láb- és kézvédelem: testet védő ruházat (mechanikai, hideg/meleg, nedvesség, maró anyagok, égés, elektrosztatikus feltöltődés, biológiai ártalmak ellen); lábvédők (szandál, félcipő, bakancs, csizma orrmerevítővel, csúszásgátlással, szigetelő gumitalppal); védőkesztyűk.",
            ],
          },
          {
            heading: "Követelmények, munkáltatói kötelezettségek és a gépkezelő teendői",
            bullets: [
              "Minőségi követelmények: nyújtsanak megfelelő védelmet, feleljenek meg a műszaki, esztétikai, ergonómiai, fiziológiai és higiénés előírásoknak, legyenek kényelmesek, használati utasításuk tartalmazza a rendeltetésüket és élettartamukat.",
              "Munkáltató kötelezettségei: a juttatás belső rendjének írásos meghatározása munkabiztonsági és munka-egészségügyi szakember bevonásával (folyamatok, felelősök, határidők, rendeltetésszerű használat ellenőrzése, kiürítési intézkedések); a védőeszközök beszerzése, karbantartása és tisztításának biztosítása.",
              "A gépkezelő jogai és teendői: jogosult megkövetelni a munkához szükséges védőeszközök biztosítását; köteles a védőeszközöket a szükséges esetekben rendeltetésszerűen viselni/használni, használat előtt állapotukat ellenőrizni, a tőle elvárható tisztításukról gondoskodni, a sérült vagy elhasználódott védőeszköz cseréjét pedig azonnal kérni (és a csoportos védőberendezéseket – pl. burkolatokat, korlátokat – tilos eltávolítani vagy kiiktatni).",
            ],
          },
        ],
        quiz: [
          {
            id: "A-11-q1",
            question: "Mikor kötelező sapka vagy kendő viselése a gépekkel végzett munka során?",
            options: [
              "Kizárólag téli időszakban, fagypont alatt",
              "Csak szabadtéri esős időben",
              "Csak 50 év feletti gépkezelőknél",
              "Ott, ahol forgó, mozgó alkatrészek miatt a hajat takarni kell",
            ],
            correctIndex: 3,
            explanation: "A haj becsípődésének megelőzésére sapka vagy kendő viselése kötelező minden olyan munkahelyen, ahol forgó, mozgó alkatrészek működnek.",
          },
          {
            id: "A-11-q2",
            question: "Mi a teendő, ha egy előírt egyéni védőeszköz hiányzik vagy használhatatlan?",
            options: [
              "A munka fokozott óvatossággal azért megkezdhető",
              "A munka legfeljebb 1 óráig végezhető nélküle",
              "A munka nem kezdhető meg, illetve a védőeszköz nélküli munkavégzést le kell állítani",
              "A gépkezelőnek saját pénzből kell pótolnia a műszak után",
            ],
            correctIndex: 2,
            explanation: "Ahol egyéni védőeszköz szükséges, az a munkavégzés feltétele; hiányában a munka nem kezdhető meg, illetve le kell állítani.",
          },
          {
            id: "A-11-q3",
            question: "Melyik tartozik a munkavállaló (gépkezelő) jogai és kötelezettségei közé az egyéni védőeszközzel kapcsolatban?",
            options: [
              "Jogosult megkövetelni a biztosítását, és köteles rendeltetésszerűen használni, valamint az elvárható tisztításáról gondoskodni",
              "Önkéntesen eldöntheti, hogy kényelmi okból viseli-e a sisakot",
              "Köteles írásban elkészíteni a vállalat belső juttatási rendjét",
              "Jogosult hazavinni és másnak továbbadni a védőeszközt",
            ],
            correctIndex: 0,
            explanation: "A munkavállaló jogosult megkövetelni a szükséges védőeszközök biztosítását, ugyanakkor köteles azokat rendeltetésszerűen használni és a tőle elvárható tisztításukról gondoskodni.",
          },
        ],
      },
      {
        id: "A-12",
        number: 12,
        title: "Az elektromos áram veszélyei, a dolgozók és a gépek villamos védelme",
        subQuestions: [
          "Beszéljen az elektromos áram veszélyeiről!",
          "Hogyan védjük a dolgozókat és a gépeket az elektromos áram veszélyeitől?",
        ],
        keyPoints: [
          "Az áramütés veszélyessége nemcsak az áramerősségtől, hanem az áram testen belüli útjától is függ: a mellkason (két kar között) áthaladó áram sokkal veszélyesebb és halálos lehet, mint az egy végtagon átfolyó.",
          "Az elektromos áram 3 módon károsítja a szervezetet: hőhatással (melegítés, égési sérülések), az idegrendszer és a szívműködés megzavarásával, valamint szabályozatlan izomrángásokkal/izomgörccsel (az áramütött nem tudja elengedni a vezetéket).",
          "Nedves bőrrel, nedves kézzel vagy nedves helyiségben (pl. fürdőszoba, szabad tér) a test ellenállása lecsökken, ezért az áramütés veszélye különösen nagy.",
          "Testzárlat akkor jön létre, ha meghibásodás miatt a berendezés feszültség alatt nem álló vezető része a fázissal kapcsolatba kerül; ennek elhárítása az érintésvédelem feladata.",
          "Passzív érintésvédelem: elkerítés, burkolás, szigetelés, elfedés; aktív érintésvédelem: feszültségvédő kapcsolás, áramvédő kapcsolás (FI-relé, 0,2 s alatt leold), nullázás és védőföldelés.",
          "A gépeket és fogyasztókat zárlat és túláram ellen olvadóbiztosítékkal, védőszigeteléssel, védőföldeléssel, FI-relével és védőelválasztással (elválasztó transzformátorral) védjük.",
        ],
        sections: [
          {
            heading: "Az elektromos áram veszélyei az emberi szervezetre",
            paragraphs: [
              "Az áramütés következményei az áramerősségtől, a feszültségtől, a környezet nedvességétől és különösen attól függnek, milyen úton halad át az áram az emberi testen. Míg az ujjhegytől a könyökig folyó áram fájdalmas, de rendszerint nem végzetes, addig a két kar között, a mellkason és szíven áthaladó azonos nagyságú áram halálos lehet.",
            ],
            bullets: [
              "Hőhatás: felmelegíti a szöveteket, erősebb áramnál külső és belső égési sérüléseket okoz.",
              "Idegrendszeri és szívműködési zavarok: megzavarja az ingerületvezetést, szívritmuszavart vagy szívmegállást idézhet elő.",
              "Szabályozatlan izomrángások és görcs: az áramütés hatására az izmok görcsbe rándulnak, időszakos bénulás lép fel, így a sérült akarata ellenére sem képes elengedni a feszültség alatt álló vezetéket.",
              "Megelőzés és nedvesség: még alacsony feszültségnél is gondosan kell eljárni; nedves kézzel, nedves testtel vagy nedves/szabadtéri környezetben különösen nagy a veszély, ezért itt speciális védettségű aljzatokat és lámpafoglalatokat, valamint földelt csatlakozókat kell alkalmazni.",
            ],
          },
          {
            heading: "A dolgozók védelme: passzív és aktív érintésvédelem",
            paragraphs: [
              "Meghibásodott villamos berendezésnél testzárlat jöhet létre (a fázis a berendezés burkolatával érintkezik). Az érintésvédelem feladata a testzárlatból adódó életveszély megelőzése vagy elhárítása.",
            ],
            bullets: [
              "Passzív érintésvédelem: áramot nem vezető (szigetelő) anyagokkal és fizikai akadályokkal előzi meg az érintést vagy a testzárlat kialakulását – ilyen az elkerítés, burkolás, szigetelés, elfedés.",
              "Aktív érintésvédelem: ha testzárlat miatt a megengedettnél nagyobb érintési feszültség lép fel, a meghibásodott berendezést az előírt rövid időn belül lekapcsolja a hálózatról. Fajtái: feszültségvédő kapcsolás, áramvédő kapcsolás, nullázás, védőföldelés.",
            ],
          },
          {
            heading: "A gépek és fogyasztók védelme zárlat és túláram ellen",
            bullets: [
              "Túláramvédelem (olvadóbiztosíték, kismegszakító): nemcsak érintésvédelmi szerepe van, hanem a saját áramköröket és alkatrészeket is védi – ha meghibásodás vagy zárlat miatt a megengedettnél nagyobb áram folyik, leold és megakadályozza a további károsodást, tüzet.",
              "Elektromos meghajtású munkagépek fő védőelemei: olvadóbiztosíték, védőszigetelés, védőföldelés, áramvédő kapcsoló (FI-relé, amely 0,2 másodperc alatt leold) és védőelválasztás (elválasztó transzformátor az áramforrás és a fogyasztó között).",
            ],
          },
        ],
        quiz: [
          {
            id: "A-12-q1",
            question: "Miért nem tudja elengedni az áramütést elszenvedő személy a feszültség alatt álló vezetéket?",
            options: [
              "Mert a vezeték mágnesesen vonzza a bőrt",
              "Mert a hálózati feszültség összeolvasztja a kesztyűt",
              "Mert az áramütés hatására az izmok görcsbe rándulnak és időszakos bénulás lép fel",
              "Mert a test ellenállása hirtelen végtelenre nő",
            ],
            correctIndex: 2,
            explanation: "Az áramütés hatására az izmok görcsbe rándulnak, időszakos bénulás alakul ki, így a sérült legnagyobb erőfeszítése ellenére sem képes elengedni a vezetéket.",
          },
          {
            id: "A-12-q2",
            question: "Melyik tartozik a passzív érintésvédelmi megoldások közé?",
            options: [
              "Áramvédő kapcsolás (FI-relé)",
              "Nullázás",
              "Feszültségvédő kapcsolás",
              "Elkerítés, burkolás, szigetelés, elfedés",
            ],
            correctIndex: 3,
            explanation: "A passzív érintésvédelem (elkerítés, burkolás, szigetelés, elfedés) fizikai/szigetelő megoldásokkal akadályozza meg az áramütést; a többi aktív érintésvédelmi mód.",
          },
          {
            id: "A-12-q3",
            question: "Mennyi időn belül old le az áramvédő kapcsoló (FI-relé) hibaáram fellépésekor?",
            options: [
              "0,2 másodperc alatt",
              "2 másodperc alatt",
              "5 másodperc alatt",
              "10 másodperc alatt",
            ],
            correctIndex: 0,
            explanation: "Az áramvédő kapcsoló (FI-relé) hatásosságának feltétele, hogy nagyon rövid időn – 0,2 másodpercen – belül lekapcsolja a védett fogyasztót a hálózatról.",
          },
        ],
      },
      {
        id: "A-13",
        number: 13,
        title: "Közúton, közterületen és villamos szabadvezeték közelében végzett munka, közúti közlekedés",
        subQuestions: [
          "Beszéljen a közúton, közterületen, villamos szabadvezeték veszélyes környezetében végzett munka szabályairól!",
          "Beszéljen a közúton történő közlekedés szabályairól!",
        ],
        keyPoints: [
          "Közforgalmi út, vasút, repülőtér, vízi útvonal vagy lakott épület közelében a létesítmény kezelőjének előírásait figyelembe véve írásos utasításban kell rögzíteni a biztonságos üzemeltetés feltételeit.",
          "Erősáramú szabadvezeték veszélyes közelében a szerkezet feszültség alá kerülését műszaki megoldással ki kell zárni, és előre be kell szerezni az áramszolgáltató írásbeli nyilatkozatát a feszültségről és a biztonsági térközről (amelyet a kezelővel írásban is közölni kell).",
          "Szabadvezeték veszélyes megközelítési távolságai ((a) / (b) oszlop): 1000 V-ig 2 m / 1 m; 1–110 kV között 6 m / 3 m; 110–220 kV között 7 m / 4 m; 220–400 kV között 8 m / 5 m – a szél és teherlengés figyelembevételével is!",
          "Munkanap végén, éjszakára rendet kell rakni, a munkagödröket lehetőség szerint befedni, a munkaterületet körbekeríteni, sötétben megvilágítani vagy borostyánsárga villogóval jelölni; üzemanyaghordót vagy áramfejlesztőt levegőbe emelni vagy szereléket ráengedni tilos!",
          "Munkagép közúton csak megfelelő műszaki vizsgával, lassú járműként kiadott piros rendszámmal és KRESZ szerinti jelző-világító berendezésekkel (irányjelző, világítás, féklámpa, tolatólámpa) közlekedhet, legfeljebb 25 km/h sebességgel (alkalmi esetben útvonalengedéllyel).",
          "Közúti közlekedéshez „B” kategóriás (teherautóra szerelt gépnél a megfelelő tehergépkocsi-kategóriás) vezetői engedély kell; magához a közúti haladáshoz nem kell gépkezelői jogosítvány, de anélkül a munkagép felépítménye nem kezelhető.",
        ],
        sections: [
          {
            heading: "Közterületen végzett munka, forgalombiztosítás és a munkaterület éjszakai védelme",
            bullets: [
              "Közterületek és létesítmények környezete: ha a munkagép közforgalmi út, vasúti vágány, repülési útvonal/repülőtér, vízi létesítmény vagy lakott épület hatósugarába esik, a tulajdonos/üzemeltető/kezelő előírásai alapján a kockázatok csökkentésére a biztonságos üzemeltetés feltételeit utasításban kell rögzíteni.",
              "Gyalogos- és járműforgalom biztosítása: a munkavégzés ideje alatt is biztosítani kell a zavartalan és biztonságos közlekedést jelzőtáblák, sebességkorlátozó táblák kihelyezésével vagy forgalomtereléssel.",
              "Munkaterület biztosítása munkanap végén és éjszaka: rendrakás, törmelék és hulladék eltakarítása, munkagödrök lefedése (ha lehetséges), a munkaterület körbekerítése, sötétben megvilágítása vagy borostyánsárga villogó felszerelése. Gondoskodni kell a gépek vagyonvédelméről és illetéktelenek elleni biztosításáról; üzemanyaghordók, áramfejlesztők levegőbe emelése vagy szerelékek rájuk engedése tilos!",
            ],
          },
          {
            heading: "Erősáramú szabadvezeték közelében végzett emelés és biztonsági távolságok",
            paragraphs: [
              "Ha emelőgépet erősáramú szabadvezeték veszélyes (érintési, átívelési) közelébe telepítenek vagy ott üzemeltetnek, a szerkezet feszültség alá kerülését műszaki megoldással ki kell zárni. A munka megkezdése előtt ki kell kérni a vezeték kezelőjének (áramszolgáltató) írásbeli nyilatkozatát a feszültség nagyságáról és a biztonsági térközről, és azt a gépkezelővel írásban is közölni kell. Veszélyes a távolság, ha nem haladja meg a táblázat (a) oszlopának értékét; a biztonsági távolságot a legkedvezőtlenebb körülmények (szél okozta vezetéklengés, teher lengése) között is tartani kell.",
            ],
            table: {
              headers: [
                "Vezeték névleges feszültsége",
                "Biztonsági távolság (a) – veszélyes övezet határa (m)",
                "Biztonsági távolság (b) – legkisebb térköz (m)",
              ],
              rows: [
                ["1000 V-ig", "2 m", "1 m"],
                ["1 kV – 110 kV", "6 m", "3 m"],
                ["110 kV – 220 kV", "7 m", "4 m"],
                ["220 kV – 400 kV", "8 m", "5 m"],
              ],
            },
          },
          {
            heading: "A munkagépekkel történő közúti közlekedés szabályai",
            bullets: [
              "Műszaki és forgalmi feltételek: a munkagép közúton csak megfelelő vizsgák és rendszám (lassú járműként piros rendszám) birtokában közlekedhet; alkalmi áthaladáshoz az illetékes hatóságnál útvonalengedély kérhető.",
              "Kötelező KRESZ-felszerelések: irányjelző berendezés, világítás, féklámpa és tolatólámpa.",
              "Sebességhatár: a lassú járműként közlekedő munkagépek megengedett legnagyobb sebessége közúton 25 km/h.",
              "Vezetői jogosultság és alkalmasság: közúti vezetéshez „B” kategóriás (tehergépkocsira szerelt gépnél a megfelelő teherautó-kategóriás) vezetői engedély szükséges. Magához a közúti közlekedéshez nem kell gépkezelői jogosítvány, de anélkül a munkagép és felépítménye nem kezelhető. A járművezetőnek közlekedésre és munkára alkalmas állapotban kell lennie.",
            ],
          },
        ],
        quiz: [
          {
            id: "A-13-q1",
            question: "Mekkora a veszélyes távolság ((a) oszlop) és a (b) biztonsági távolság 1 kV – 110 kV közötti erősáramú szabadvezeték esetén?",
            options: [
              "(a) 2 m / (b) 1 m",
              "(a) 6 m / (b) 3 m",
              "(a) 7 m / (b) 4 m",
              "(a) 8 m / (b) 5 m",
            ],
            correctIndex: 1,
            explanation: "A szabadvezeték-táblázat szerint 1000 V-ig 2/1 m, 1–110 kV-nál 6/3 m, 110–220 kV-nál 7/4 m, 220–400 kV-nál 8/5 m a biztonsági távolság.",
          },
          {
            id: "A-13-q2",
            question: "Mennyi a lassú járműként (piros rendszámmal) közúton közlekedő munkagépek megengedett legnagyobb sebessége?",
            options: [
              "15 km/h",
              "20 km/h",
              "25 km/h",
              "40 km/h",
            ],
            correctIndex: 2,
            explanation: "A közúton piros rendszámmal (lassú járműként) közlekedő munkagépek sebességkorlátozása 25 km/h (a 15 km/h a telephelyi munkaterületre vonatkozik).",
          },
          {
            id: "A-13-q3",
            question: "Kinek az írásbeli nyilatkozatát kell beszerezni erősáramú szabadvezeték veszélyes közelében végzett emelés előtt?",
            options: [
              "A vezeték kezelőjének (áramszolgáltató) írásbeli nyilatkozatát a feszültségről és a biztonsági térközről",
              "A munkagép gyártójának garancialevelét",
              "A helyi polgármester szóbeli hozzájárulását",
              "A szomszédos ingatlan tulajdonosának engedélyét",
            ],
            correctIndex: 0,
            explanation: "Az üzemeltetés előtt az áramszolgáltató írásbeli nyilatkozatát kell kikérni a feszültség nagyságáról és a biztonsági térközről, és azt a kezelővel írásban is közölni kell.",
          },
          {
            id: "A-13-q4",
            question: "Melyik állítás igaz a munkagépek közúti közlekedésének jogosultsági feltételeire?",
            options: [
              "Közúton elég a gépkezelői jogosítvány, KRESZ-jogosítvány nem kell",
              "Közúton rendszám nélkül is szabad közlekedni sárga villogóval",
              "A „B” kategóriás jogosítvánnyal a munkagép felépítménye is kezelhető gépkezelői jogosítvány nélkül",
              "Közúti közlekedéshez „B” (teherautónál megfelelő) kategóriás jogosítvány kell; gépkezelői jogosítvány nélkül viszont a munkagép/felépítmény nem kezelhető",
            ],
            correctIndex: 3,
            explanation: "Közúti vezetéshez „B” (vagy teherautóra szerelt gépnél a megfelelő) kategóriás jogosítvány szükséges; gépkezelői jogosítvány a közúti haladáshoz nem, a gép kezeléséhez viszont elengedhetetlen.",
          },
        ],
      },
      {
        id: "A-14",
        number: 14,
        title: "Veszélyes anyagok és veszélyes hulladékok kezelése, tárolása a gépkezelői munkában",
        subQuestions: [
          "Mit nevezünk veszélyes anyagnak?",
          "Milyen szabályok vonatkoznak a veszélyes anyagok tárolására?",
          "Milyen veszélyes anyagokat alkalmaz munkája során? Mi a teendője a keletkezett veszélyes hulladékkal?",
        ],
        keyPoints: [
          "Veszélyes anyag minden olyan anyag vagy készítmény, amely fizikai, kémiai vagy biológiai hatása révén veszélyforrást jelent (pl. robbanó, oxidáló, gyúlékony, sugárzó, mérgező, maró, ingerlő, szenzibilizáló, fertőző, rákkeltő, mutagén, teratogén, utódkárosító).",
          "Öngyulladásra hajlamos anyagot egyéb éghető anyaggal, továbbá egymással hőt, tüzet vagy robbanást okozó anyagokat együtt tárolni tilos!",
          "Folyékony és légnemű veszélyes anyagok csak jól záródó palackban, tartályban vagy edényben tárolhatók és szállíthatók, megfelelő szellőzésű, megvilágított, jelölt útvonalú tárolóhelyen.",
          "A gépkezelői munkában használt jellemző veszélyes anyagok és keletkező veszélyes hulladékok: motor-, hidraulika- és fékolaj, üzemanyagok, olajos szűrők, olajos textíliák/rongyok, akkumulátorok, izzók, fénycsövek.",
          "Veszélyes anyagokkal végzett munkánál mindig az adott anyag jellemzőihez igazodó egyéni védőfelszerelést (saválló ruha, védőkesztyű, védőszemüveg, védőmaszk/légzőkészülék, sugárvédő öltözet) kell használni.",
          "A keletkezett veszélyes hulladékokat külön-külön, megfelelő gyűjtőedényekben, elkülönített tárolóhelyen kell gyűjteni, elszállításuk pedig kizárólag speciális járművel, az ADR előírásainak betartásával történhet.",
        ],
        sections: [
          {
            heading: "A veszélyes anyag fogalma és jellemzői",
            paragraphs: [
              "Veszélyes anyag minden olyan anyag vagy készítmény, amely fizikai, kémiai vagy biológiai hatása révén veszélyforrást képviselhet.",
            ],
            bullets: [
              "Fő veszélyességi tulajdonságok: robbanó, oxidáló, gyúlékony, sugárzó, mérgező, maró, ingerlő, szenzibilizáló, fertőző.",
              "Kiemelt egészségkárosító hatások: rákkeltő, mutagén, teratogén, utódkárosító (ideértve a spontán vetélést, koraszülést és a magzat retardált fejlődését), valamint egyéb egészségkárosító anyagok.",
            ],
          },
          {
            heading: "Veszélyes anyagok tárolásának és a tárolóhelyeknek a szabályai",
            bullets: [
              "Szabványos tárolás és együtttárolási tilalom: a veszélyes áruk szállítását és tárolását szabvány írja elő. Öngyulladásra hajlamos anyagot egyéb éghető anyaggal, illetve egymással reakcióba lépve hőt, tüzet vagy robbanást okozó anyagokat együtt tárolni tilos!",
              "Csomagolás és zárás: folyékony és légnemű anyagokat kizárólag jól záródó palackban, tartályban vagy edényben szabad tárolni és szállítani.",
              "Tárolóhelyek műszaki követelményei: az adott anyagnak megfelelő fizikai körülmények és állagmegóvás; akadálytalan közlekedést biztosító ajtók; létszámhoz és tűzveszélyességi besoroláshoz igazított vészkijáratok; megfelelő mesterséges szellőztetés; elválasztott vagy megjelölt gyalogos- és jármű-/anyagmozgatási útvonalak; megfelelő természetes és mesterséges megvilágítás.",
              "Szervezési és védelmi intézkedések: oktatás megtartása, munka- és tűzvédelmi előírások betartása, folyamatos ellenőrzés és felülvizsgálat, valamint az anyag tulajdonságaihoz illeszkedő védőfelszerelés (saválló ruha, kesztyű, védőszemüveg, védőmaszk/légzőkészülék, sugárvédő öltözet) használata.",
            ],
          },
          {
            heading: "Gépkezelés során alkalmazott veszélyes anyagok és a veszélyes hulladék kezelése",
            paragraphs: [
              "Veszélyes hulladék minden olyan hulladék, amely egy vagy több veszélyességi jellemzővel (robbanó, erős hőtermelő, tűzveszélyes, mérgező, maró, fertőző) rendelkezik, vagy ilyen veszélyes összetevőt tartalmaz, ezért kockázatot jelent az egészségre és a környezetre.",
            ],
            bullets: [
              "Gépkezelés, üzemeltetés során alkalmazott anyagok és keletkező veszélyes hulladékok: különféle olajok (motorolaj, hidraulikaolaj, fékolaj), üzemanyagok, akkumulátorok (savas/ólmos), olajos szűrők, olajos textíliák/rongyok, kiégett izzók és fénycsövek.",
              "Gyűjtés és tárolás: a veszélyes hulladékokat fajtánként külön-külön, megfelelő, zárt gyűjtőedényekben, külön kijelölt gyűjtő- és tárolóhelyen kell tárolni úgy, hogy a környezetet (talajt, vizet, levegőt) ne szennyezzék.",
              "Elszállítás: kizárólag elkülönítve, erre speciálisan kialakított szállítójárművel, az ADR (veszélyes áruk közúti szállításáról szóló egyezmény) előírásainak maradéktalan betartásával végezhető.",
            ],
          },
        ],
        quiz: [
          {
            id: "A-14-q1",
            question: "Melyik szabály vonatkozik a veszélyes anyagok együtttárolására?",
            options: [
              "Öngyulladásra hajlamos anyagot egyéb éghető anyaggal vagy egymással hőt, tüzet, robbanást okozó anyagokat együtt tárolni tilos",
              "Bármely veszélyes anyag tárolható együtt, ha egy polcon vannak",
              "Csak a folyékony anyagokat tilos együtt tárolni, a szilárdakat nem",
              "Együtttárolási tilalom csak nyitott udvaron érvényes",
            ],
            correctIndex: 0,
            explanation: "Öngyulladásra hajlamos anyagot egyéb éghető anyaggal, illetve egymással reakcióba lépve hőt, tüzet vagy robbanást okozó anyagokat együtt tárolni szigorúan tilos.",
          },
          {
            id: "A-14-q2",
            question: "Melyik előírásrendszer betartásával szabad a gépkezelés során keletkezett veszélyes hulladékot közúton elszállítani?",
            options: [
              "Csak a kommunális szemétszállítás szabályai szerint",
              "Az ADR előírásainak maradéktalan betartásával, speciális szállítójárművel",
              "Bármilyen nyitott platós kisteherautóval, külön engedély nélkül",
              "Személygépkocsi csomagtartójában műanyag zsákban",
            ],
            correctIndex: 1,
            explanation: "A veszélyes hulladék elszállítása elkülönítve, speciálisan kialakított járművel, az ADR előírásainak maradéktalan betartásával végezhető.",
          },
          {
            id: "A-14-q3",
            question: "Melyek a gépkezelés és üzemeltetés során jellemzően keletkező veszélyes hulladékok?",
            options: [
              "Csak a tiszta papírcsomagolások és fűrészpor",
              "Csak az esővíz és a tiszta homok",
              "Fáradt motor-, hidraulika- és fékolaj, olajos szűrők, olajos textíliák, akkumulátorok, izzók, fénycsövek",
              "Kizárólag az építési tégla- és betontörmelék",
            ],
            correctIndex: 2,
            explanation: "A gépek üzemeltetésekor fáradt olajok, olajos szűrők és textíliák, akkumulátorok, izzók és fénycsövek keletkeznek, amelyeket fajtánként külön gyűjtőedényben kell tárolni.",
          },
        ],
      },
      {
        id: "A-15",
        number: 15,
        title: "Karbantartások és javítások személyi, tárgyi és biztonságtechnikai feltételei",
        subQuestions: [
          "Beszéljen a karbantartások és javítások személyi és tárgyi feltételeiről!",
          "Milyen szabályok, biztonságtechnikai előírások vonatkoznak ezekre a munkafolyamatokra?",
        ],
        keyPoints: [
          "Az EBSZ 2.13. és 5.7. pontja szerint szerelést csak írásban megbízott, szakmunkás végzettségű (gép-/villany-/hidraulikaszerelő), orvosilag alkalmas, 18. életévét betöltött (vagy szakmunkás iskolát végzett), a szerelési utasítást ismerő szakember végezhet, aki a gép kezeléséhez szükséges képesítéssel is rendelkezik (vagy a képesített kezelő jelen van).",
          "A telepítés/szerelés csak előkészített csatlakozási pontokon és talajmechanikailag igazolt helyen kezdhető meg; szabadtéri szélkorlátnál szélmérés/előjelzés kell; az érintésvédelmet és szabadtéren a villámvédelmet mérési jegyzőkönyvvel kell igazolni.",
          "Javításhoz csak előírt, új, ép, sérülésmentes alkatrészek, gyártó által előírt szerszámok használhatók, a nyomás- és nyomatékértékek pontos beállításával.",
          "Gép belső terébe nyúlni vagy azon dolgozni kizárólag a hajtómotor kikapcsolása, a forgó-mozgó részek leállítása és a hálózatról való leválasztás után szabad, a kapcsolón rögzített bekapcsolást tiltó felirattal!",
          "Zárt tartályokban, hűtőkamrákban és elektromos szerelésnél egyedül munkát végezni TILOS! Ha a kezelő nem jogosult a hiba javítására, a gépet azonnal üzemen kívül kell helyezni.",
          "A szerelésről szerelési naplót kell vezetni, a szerelő pedig köteles írásban nyilatkozni a munka befejezéséről, a hiba kijavításáról és a gép üzemeltethetőségéről („Berendezés megjavítva, ÜZEMELTETHETŐ!”).",
        ],
        sections: [
          {
            heading: "A szerelői munkakör személyi feltételei (EBSZ 2.13. és 5.7.)",
            bullets: [
              "Írásos megbízás: a rendszeresen átszerelhető emelőgépek, munkagépek fel- és leszerelésére jogosult és erre írásban megbízott személy (emelőgép-/munkagép-szerelő).",
              "Szakmai képesítés: a gép, illetve a működtető energiafajta szerinti (gép-, villany-, hidraulika-) szerelő szakmunkás végzettség, valamint a szerelési utasítás ismerete.",
              "Egészségügyi és életkori feltétel: előzetes és időszakos munkaköri orvosi vizsgálat alapján alkalmas; 18. életévét betöltötte vagy a szakmunkás iskolát befejezte.",
              "Gépkezelői képesítés: rendelkezik a szerelt berendezés kezeléséhez szükséges képesítéssel – kivéve, ha az előírt képesítéssel rendelkező gépkezelő a szerelésnél jelen van.",
            ],
          },
          {
            heading: "Tárgyi feltételek, felhasznált anyagok és a szerelés megkezdése",
            bullets: [
              "Előkészített helyszín: az erőfelvevő csatlakozási pontok előírt módon elkészültek, a telepítési hely talajmechanikai vizsgálattal/számítással igazoltan elbírja az üzemi és üzemen kívüli erőhatásokat.",
              "Időjárási és villamos feltételek: szabadtéri szélsebesség-korlátnál szélmérést vagy szél-előjelzést kell biztosítani; megszakításnál a már összeszerelt géprész állékonyságát biztosítani kell; a villamos berendezés csak szakaszolható és biztosított hálózatról táplálható; az érintésvédelmet és szabadtéren a villámvédelmet mérési jegyzőkönyvvel kell igazolni.",
              "Felhasznált anyagok és szerszámok: csak előírt, új, ép, sérülésmentes alkatrészek, kötőelemek és segédanyagok építhetők be; a gyártó által előírt szerszámokkal, a megadott nyomás- és meghúzási nyomatékértékekkel kell dolgozni; tisztításhoz és karbantartáshoz csak a munkáltató által meghatározott biztonságos kéziszerszám használható.",
            ],
          },
          {
            heading: "Biztonságtechnikai előírások karbantartás és javítás során",
            bullets: [
              "Leállítás és áramtalanítás: gép belső terébe nyúlni, ott bármilyen munkát végezni csak a hajtómotor kikapcsolása, a forgó-mozgó alkatrészek teljes leállása és a hálózatról való leválasztás után szabad.",
              "Tiltó tábla rögzítése: javítás, karbantartás, illesztés, tisztítás ideje alatt a gép kapcsolóján biztonságosan rögzített, a bekapcsolást megtiltó feliratot kell elhelyezni.",
              "Kézi segédeszköz és meghibásodás: ha kézi segédeszköz használata szükséges, a kötelezettségre felhívó táblát jól láthatóan ki kell függeszteni. Olyan meghibásodásnál, amelynek javítására a dolgozó nincs feljogosítva, a gépet azonnal üzemen kívül kell helyezni.",
              "Egyedüli munkavégzés tilalma: zárt tartályokban, hűtőkamrákban és elektromos szerelésnél egyedül munkát végezni szigorúan TILOS!",
            ],
          },
          {
            heading: "A felszerelt gép ellenőrzése és a szerelési nyilatkozat",
            bullets: [
              "Szerelői ellenőrzési lista átadás előtt: nem maradt-e befejezetlen művelet, szerszám, idegen tárgy vagy rögzítetlen alkatrész; állékonysági ellensúlyok, támaszok, kikötések megfelelősége; hidraulikarendszer és hajtómű olajfeltöltése; teheremelő mű és elemek rögzítése; emelőkötél épsége, kenése, végződése, vezetése és sorolása; minden mozgás irányhűsége, végálláskapcsolók, fékek és biztonsági berendezések működése; kenési helyek ellátása; biztonsági távolságok, feliratok, korlátok és elkerítések megléte.",
              "Szerelési napló és írásos nyilatkozat: a szerelésről naplót kell vezetni (munkafolyamat, felhasznált anyagok, feltárt veszélyek), és a szerelő köteles írásban nyilatkozni a munka befejezéséről, a hiba kijavításáról és a berendezés üzemeltethetőségéről („Berendezés megjavítva, ÜZEMELTETHETŐ!”).",
            ],
          },
        ],
        quiz: [
          {
            id: "A-15-q1",
            question: "Mely munkaterületeken/tevékenységeknél TILOS egyedül munkát végezni?",
            options: [
              "Irodai adminisztráció közben",
              "Szabadtéri söprögetésnél",
              "Zárt tartályokban, hűtőkamrákban és elektromos szerelésnél",
              "Gépnapló kitöltése közben",
            ],
            correctIndex: 2,
            explanation: "Zárt tartályokban, hűtőkamrákban és elektromos szerelésnél egyedül munkát végezni szigorúan tilos.",
          },
          {
            id: "A-15-q2",
            question: "Mit kell kötelezően elhelyezni a gép kapcsolóján javítás, karbantartás vagy tisztítás idejére?",
            options: [
              "A karbantartási költségvetést",
              "A bekapcsolást megtiltó, biztonságosan rögzített feliratot",
              "A gépkezelő fényképes igazolványát",
              "Egy sárga fényvisszaverő mellényt",
            ],
            correctIndex: 1,
            explanation: "Javítás, karbantartás, illesztés, tisztítás időtartama alatt a gép kapcsolójánál biztonságosan rögzített, a bekapcsolást megtiltó feliratot kell elhelyezni.",
          },
          {
            id: "A-15-q3",
            question: "Mikor szabad gép belső terébe nyúlni karbantartás vagy tisztítás céljából?",
            options: [
              "A hajtómotor kikapcsolása, a forgó-mozgó alkatrészek leállítása és a hálózatról való leválasztás után",
              "Üresjáratban, lassú fordulaton",
              "Ha a munkatárs figyeli a vészleállítót",
              "Csak vastag bőrkesztyűben, járó motornál is",
            ],
            correctIndex: 0,
            explanation: "Gép belső terébe nyúlni kizárólag a hajtómotor kikapcsolása, a forgó-mozgó alkatrészek megállása és a hálózatról való leválasztás után szabad.",
          },
          {
            id: "A-15-q4",
            question: "Miről köteles írásban nyilatkozni a szerelő a szerelési naplóban a javítás/szerelés végén?",
            options: [
              "Csak a felhasznált munkaórák számáról",
              "Kizárólag a következő festés időpontjáról",
              "Csak a szerszámok leltári számáról",
              "A munka befejezéséről, a hiba kijavításáról és a berendezés üzemeltethetőségéről",
            ],
            correctIndex: 3,
            explanation: "A szerelő köteles írásban nyilatkozni a munka befejezéséről, a hiba kijavításáról és arról, hogy a berendezés üzemeltethető.",
          },
        ],
      },
      {
        id: "A-16",
        number: 16,
        title: "Munkaterületi közlekedési szabályok, megengedett sebességek és közlekedési utak kijelölése",
        subQuestions: [
          "Foglalja össze a közlekedési szabályokat a munkaterületen a munkagépekre és a gyalogosokra vonatkozóan!",
          "Milyen megengedett sebességértékkel közlekedhetünk a munkaterületen belül?",
          "Hogyan történhet a közlekedési utak kijelölése?",
        ],
        keyPoints: [
          "A munkaterületen belül általában a KRESZ szabályai és a munkáltató által meghatározott speciális belső közlekedési előírások érvényesek.",
          "A munkaterületen belül a megengedett legnagyobb sebesség 15 km/óra, amennyiben nincs ennél szigorúbb helyi korlátozás.",
          "Minimális oldaltávolság elhaladáskor: rakomány mellett legalább 30 cm, személy mellett legalább 50 cm; felemelt villával közlekedni tilos (szállítási magasság a talajtól kb. 25–35 cm).",
          "Raktári belső targoncás úton nem érvényes a „jobbkéz-szabály” (a főúton haladónak van elsőbbsége); azonos rendű úton a teherrel haladónak van elsőbbsége.",
          "Hátramenet előtt és nem belátható kereszteződésben hangjelzést kell adni; kilátást zavaró nagy teher előremenetben csak kísérettel, anélkül hátramenetben szállítható; lejtőn a teher mindig „fent” (emelkedő felé) legyen.",
          "A közlekedési útvonalakat sárga vagy fehér felfestéssel (csíkozással), korláttal, ráccsal és közlekedési táblákkal kell kijelölni és elválasztani a gyalogosforgalomtól; gyalogosoknál elrendelhető láthatósági mellény és védősisak viselése.",
        ],
        sections: [
          {
            heading: "Telephelyen belüli közlekedési szabályok és megengedett sebességértékek",
            paragraphs: [
              "A telephelyen és munkaterületen belül a KRESZ általános szabályait és a munkáltató speciális belső előírásait egyaránt be kell tartani; a munkaterületen tartózkodókat ezekről tájékoztatni kell.",
            ],
            table: {
              headers: ["Közlekedési paraméter / szabály", "Előírt érték vagy kötelezettség"],
              rows: [
                ["Megengedett legnagyobb sebesség munkaterületen", "Maximum 15 km/óra (ha nincs szigorúbb helyi korlátozás)"],
                ["Oldaltávolság rakomány mellett elhaladáskor", "Minimum 30 cm"],
                ["Oldaltávolság személy mellett elhaladáskor", "Minimum 50 cm"],
                ["Emelővilla szállítási magassága haladáskor", "Kb. 25–35 cm a talajtól (felemelt villával közlekedni tilos)"],
                ["Elsőbbség belső targoncás úton", "A „jobbkéz-szabály” nem érvényes: a főúton lévőnek van elsőbbsége; azonos rendű úton a teherrel haladónak van előnye"],
              ],
            },
            bullets: [
              "Személyszállítás tilalma: munkagépen, targoncán személyt szállítani tilos, kivéve, ha erre alkalmas, gyárilag kialakított ülőhely van rajta.",
              "Vezetési stílus és hangjelzés: óvakodni kell a hirtelen indulástól, megállástól és kanyarodástól; hátramenet megkezdése előtt és nem belátható útkereszteződésben kötelező hangjelzést adni.",
              "Nagy terjedelmű teher és lejtő: a kilátást zavaró, nagy terjedelmű teher előremenetben csak irányító/kísérő segítségével, kíséret nélkül kizárólag hátramenetben szállítható. Lejtőn haladáskor a teher mindig „fent” (az emelkedő irányában) legyen.",
            ],
          },
          {
            heading: "Gyalogos közlekedés szabályai és a közlekedési utak kijelölése",
            bullets: [
              "Közlekedési útvonalak kijelölése: általában sárga vagy fehér csíkozással (felfestéssel), egyértelmű közlekedési irányokkal és közlekedési táblákkal, a közlekedő járművek méreteinek és tulajdonságainak figyelembevételével.",
              "Teher- és személyforgalom elválasztása: a gépek útvonalát a gyalogosforgalomtól fizikailag (korláttal, ráccsal) vagy jól látható felfestéssel el kell választani.",
              "Gyalogosok védelme: kijelölt gyalogos útvonal használata, kereszteződéseknél jól látható közlekedési táblák és jelzések elhelyezése, előírt egyéni védőeszközök (pl. láthatósági mellény, védősisak) viselése, valamint legalább 50 cm biztonsági távolság betartása.",
            ],
          },
        ],
        quiz: [
          {
            id: "A-16-q1",
            question: "Mennyi a megengedett legnagyobb sebesség munkaterületen belül, ha nincs egyéb helyi korlátozás?",
            options: [
              "5 km/óra",
              "15 km/óra",
              "25 km/óra",
              "30 km/óra",
            ],
            correctIndex: 1,
            explanation: "A munkaterületen belül – szigorúbb helyi korlátozás hiányában – legfeljebb 15 km/óra sebességgel szabad közlekedni (a 25 km/óra a közúti lassú járművek határa).",
          },
          {
            id: "A-16-q2",
            question: "Mekkora a minimális oldaltávolság rakomány, illetve személy mellett történő elhaladáskor a munkaterületen?",
            options: [
              "Rakomány mellett min. 30 cm, személy mellett min. 50 cm",
              "Rakomány mellett min. 10 cm, személy mellett min. 20 cm",
              "Mindkettőnél egységesen 15 cm",
              "Rakomány mellett min. 100 cm, személy mellett min. 30 cm",
            ],
            correctIndex: 0,
            explanation: "A telephelyi előírások szerint rakomány melletti elhaladáskor legalább 30 cm, személy mellett legalább 50 cm oldaltávolságot kell tartani.",
          },
          {
            id: "A-16-q3",
            question: "Hogyan szabad szállítani a kilátást zavaró, nagy terjedelmű terhet targoncával?",
            options: [
              "Felemelt villával, hogy alatta kilássunk",
              "Fokozott sebességgel előremenetben, hangjelzéssel",
              "Előremenetben csak kísérettel, kíséret nélkül pedig hátramenetben",
              "Kizárólag a gyalogos útvonalon haladva",
            ],
            correctIndex: 2,
            explanation: "A kilátást zavaró nagy terjedelmű teher előremenetben csak kísérettel szállítható, kísérő nélkül hátramenetben kell haladni.",
          },
          {
            id: "A-16-q4",
            question: "Kinek van elsőbbsége két azonos rendű belső munkaterületi úton közlekedő targonca közül?",
            options: [
              "Mindig a jobbról érkezőnek",
              "Az üresen haladó, gyorsabb targoncának",
              "A nagyobb önsúlyú gépnek",
              "Annak, aki teherrel közlekedik",
            ],
            correctIndex: 3,
            explanation: "A belső targoncás úton nem a „jobbkéz-szabály” érvényesül: a főúton haladónak van elsőbbsége, azonos rendű úton pedig annak, aki teherrel van.",
          },
        ],
      },
      {
        id: "A-17",
        number: 17,
        title: "A gépkezelői tevékenységgel kapcsolatos fizikai veszélyforrások",
        subQuestions: [
          "Ismertesse a gépkezelői tevékenységgel kapcsolatos fizikai veszélyforrásokat!",
        ],
        keyPoints: [
          "Veszélyforrás a munkavégzés során (vagy azzal összefüggésben) jelentkező minden olyan tényező, amely a munkát végző vagy a munkavégzés hatókörében tartózkodó személyre veszélyt vagy ártalmat jelenthet.",
          "A veszélyforrások három fő csoportja: 1. fizikai veszélyforrások (és veszélyes anyagok), 2. biológiai veszélyforrások, 3. fiziológiai, idegrendszeri és pszichés igénybevételek.",
          "A gépkezelőnél a legfőbb mechanikai-fizikai veszélyforrások a gépek, szállító- és anyagmozgató eszközök (targonca, daru) és a mozgatott anyagok/terhek mozgása (pl. leszakadó teher), valamint a szerkezetek egyensúlyának megbomlása.",
          "Kiemelt felületi és környezeti fizikai veszélyek: csúszós (pl. olajos) padló, éles/sorjás/egyenetlen felületek és sarkok, szélsőséges tárgy- és léghőmérséklet, huzat, légnyomásváltozás (pl. keszon), valamint a magasság és mélység (leesés, lezuhanó tárgy).",
          "További fontos fizikai veszélyforrások a gépkezelői munkában: a zaj és a rezgés (vibráció), a nem megfelelő világítás, az áramütés veszélye és a poros levegő.",
        ],
        sections: [
          {
            heading: "A veszélyforrás fogalma és csoportjai",
            paragraphs: [
              "Veszélyforrás a munkavégzés során vagy azzal összefüggésben jelentkező minden olyan dolog, amely a munkát végző vagy a munkavégzés hatókörében (környezetében) tartózkodó személyre veszélyt vagy ártalmat jelenthet.",
            ],
            bullets: [
              "1. Fizikai veszélyforrások (valamint a munkakörnyezetben előforduló veszélyes anyagok).",
              "2. Biológiai veszélyforrások: mikroorganizmusok és anyagcseretermékeik (baktériumok, gombák), makroorganizmusok (növények, állatok).",
              "3. Fiziológiai, idegrendszeri és pszichés igénybevétel (pl. monoton munka, fokozott figyelemigény).",
            ],
          },
          {
            heading: "A gépkezelői tevékenység fizikai veszélyforrásai részletesen",
            bullets: [
              "Munkaeszközök, gépek és anyagok mozgása: szerszámok, szállító- és anyagmozgató eszközök (pl. targonca, daru) mozgása, valamint a mozgatott termékek és anyagok mozgása (pl. daruról leszakadó vagy lecsúszó teher).",
              "Szerkezetek egyensúlyának megbomlása: anyag vagy termék lerakása, leemelése miatt megbillenő tartó, instabil rakat, rosszul támasztott létra, megbillenő munkagép.",
              "Felületi veszélyek: csúszós felületek (pl. olajos, nedves padló), valamint éles, sorjás, egyenetlen felületek, szélek és sarkok.",
              "Tárgyak hőmérséklete: forró (pl. izzó kovácsdarab, forró kipufogó/hidraulika) vagy extrém hideg tárgyak (pl. edzéshez használt szárazjég).",
              "Magasság és mélység: magasból való leesés veszélye, munkagödörbe esés vagy a magasból a dolgozó fejére hulló tárgyak.",
              "Levegő fizikai állapota: a levegő nyomása (pl. keszonban), hőmérséklete és áramlása (pl. huzatos munkahely).",
              "Zaj és rezgés: gépmotorok, hidraulika, ütődés és haladás keltette zaj- és vibrációs terhelés.",
              "Világítás, villamos áram és por: nem megfelelő (túl gyenge, vakító vagy árnyékos) világítás, az áramütés veszélye, valamint a poros levegő.",
            ],
          },
          {
            heading: "Kapcsolódó veszélyes anyagok áttekintése",
            paragraphs: [
              "A fizikai veszélyforrások mellett a munkaterületen előforduló veszélyes anyagok (robbanó, robbanókeveréket alkotó, gyúlékony, mérgező, maró – pl. sav, lúg –, fertőző és egyéb egészségre káros, pl. sugárzó anyagok) szintén súlyos kockázatot jelenthetnek a gépkezelőre és környezetére.",
            ],
          },
        ],
        quiz: [
          {
            id: "A-17-q1",
            question: "Az alábbiak közül melyik tartozik a fizikai veszélyforrások csoportjába?",
            options: [
              "Baktériumok és penészgombák",
              "Csúszós (olajos) padló, mozgó gépek, zaj, rezgés, áramütés veszélye és poros levegő",
              "Munkahelyi konfliktus a kollégákkal",
              "Mérgező növények és állatok",
            ],
            correctIndex: 1,
            explanation: "A mozgó gépek és terhek, az egyensúlyvesztés, a csúszós/éles felületek, a hőmérséklet, a magasság/mélység, a zaj, a rezgés, a világítás, az áramütés és a por a fizikai veszélyforrások közé tartoznak.",
          },
          {
            id: "A-17-q2",
            question: "Kire jelenthet veszélyt vagy ártalmat a veszélyforrás fogalma szerint?",
            options: [
              "A munkát végző személyre és a munkavégzés hatókörében tartózkodó személyekre egyaránt",
              "Kizárólag a gépkezelőre",
              "Csak a telephelyen kívül tartózkodókra",
              "Kizárólag a gépekre és berendezésekre",
            ],
            correctIndex: 0,
            explanation: "Veszélyforrás minden olyan dolog, amely a munkát végző vagy a munkavégzés hatókörében (környezetében) tartózkodó személyre veszélyt vagy ártalmat jelenthet.",
          },
          {
            id: "A-17-q3",
            question: "Melyik veszélyforrás-csoportba tartozik a monoton munka?",
            options: [
              "Fizikai veszélyforrás",
              "Kémiai veszélyforrás",
              "Villamos veszélyforrás",
              "Fiziológiai, idegrendszeri és pszichés igénybevétel",
            ],
            correctIndex: 3,
            explanation: "A monoton munka a fiziológiai, idegrendszeri és pszichés igénybevételek csoportjába tartozik.",
          },
        ],
      },
      {
        id: "A-18",
        number: 18,
        title: "Érintésvédelmi szabályok, érintésvédelmi osztályok és a villamos áram élettani hatásai",
        subQuestions: [
          "Milyen érintésvédelmi szabályokat ismer? Ismertesse a készülékek érintésvédelmi osztályba sorolását!",
          "Beszéljen a villamos áram élettani hatásairól!",
        ],
        keyPoints: [
          "Közvetlen érintésvédelem a berendezés aktív (üzemszerűen feszültség alatt álló) részeinek érintését előzi meg; közvetett érintésvédelem a meghibásodás (testzárlat) miatt feszültség alá kerülő részek érintéséből származó veszélyt hárítja el.",
          "Védővezetős érintésvédelmi módok: nullázás, védőföldelés, áram-védőkapcsolás (0,2 s alatti lekapcsolás, földelt test kell, működését havonta ellenőrizni kell!) és egyenpotenciálra hozás (EPH).",
          "Védővezető nélküli módok: törpefeszültség (váltakozó ≤50 V, egyen ≤120 V), elszigetelés és védőelválasztás (biztonsági transzformátor – a szekunder áramkört földelni vagy fémszerkezethez kötni tilos!).",
          "A villamos gyártmányok 4 érintésvédelmi osztálya: 0. (csak üzemi szigetelés), I. (védővezető csatlakoztatása – nullázás/védőföldelés), II. (kettős vagy megerősített szigetelés – kettős négyzet jel), III. (törpefeszültségű táplálás: A ≤50/120 V, B ≤25/60 V, C ≤12/30 V).",
          "A villamos áram 3 fő élettani hatása: izmok összerándulása, vegyi hatás (egyenáramnál ez a legveszélyesebb!) és hőhatás; a veszélyesség elsősorban az áramerősségtől, az áram útjától (szív, légzőközpont, fej a legveszélyesebb), a frekvenciától, az időtartamtól és a bőr ellenállásától függ.",
          "Egyenáram hatásai áramerősség szerint: 2–6 mA enyhe rázásérzet; 8–10 mA rángásérzet; 60–70 mA fájdalmas izomgörcs (nem tudja elengedni); 80–90 mA szabálytalan szívműködés, légzőizomgörcs; 110–140 mA eszméletvesztés; 300–500 mA szívbénulás, halálveszély.",
        ],
        sections: [
          {
            heading: "Érintésvédelmi alapfogalmak, védővezetős és védővezető nélküli módok",
            paragraphs: [
              "Az érintésvédelem a testzárlatok következtében fellépő érintési és lépésfeszültségek élettani veszélyeinek megelőzésére szolgáló műszaki intézkedések összessége (berendezéseknél az MSZ 1600, gyártmányoknál a termékszabványok írják elő).",
            ],
            bullets: [
              "Közvetlen és közvetett érintésvédelem: közvetlen érintésvédelem (érintés elleni védelem) az aktív részek megérintését akadályozza meg; közvetett érintésvédelem a testzárlat miatt feszültség alá kerülő fémrészek érintésének veszélyét hárítja el.",
              "Földelés és földelőhálózat: a gép testének közvetlen összekötése a földdel; két része az F földelő (talajjal közvetlenül érintkező vezető) és a V földelővezető. A földelőhálózat a különálló földelőket és fémrészeket vezetővel összekötő egységes rendszer.",
              "Védővezetős érintésvédelmi módok: 1. Nullázás (közvetlenül földelt üzemi – nulla – vezető csatlakozik a szerkezet testére); 2. Áram-védőkapcsolás (az üzemi vezetők pillanatnyi áramainak előjeles összegére működik, 0,2 s-on belül lekapcsol, a védett testnek földeltnek kell lennie, működőképességét havonta ellenőrizni kell!); 3. Egyenpotenciálra hozás (EPH – a testek és nem villamos vezető szerkezetek összekötése azonos potenciálra).",
              "Védővezető nélküli érintésvédelmi módok: a testen átfolyó áramot veszélytelen érték alá korlátozzák, testet nem kell védővezetővel összekötni. Ide tartozik az érintésvédelmi törpefeszültség (váltakozó ≤50 V, egyenfeszültség ≤120 V), a villamos szerkezetek elszigetelése és a védőelválasztás (biztonsági transzformátorral táplálva – a szekunder áramkört földelni vagy fémszerkezethez kötni tilos!).",
            ],
          },
          {
            heading: "A villamos gyártmányok érintésvédelmi osztályba sorolása",
            paragraphs: [
              "Az érintésvédelmi osztály meghatározza, milyen érintésvédelmi móddal vagy módhoz való csatlakozásra készült a gyártmány (nem minőségi és nem biztonsági rangsort jelent).",
            ],
            table: {
              headers: ["Érintésvédelmi osztály", "Védelmi elv és azonosítás"],
              rows: [
                ["0. osztály", "Csak üzemi szigetelés; védővezető csatlakoztatására nincs lehetőség, meghibásodáskor a védelem a környezetre (pl. elszigetelt környezet) hárul."],
                ["I. osztály", "Üzemi szigetelés + védővezető csatlakoztatása a berendezés testéhez (nullázás, védőföldelés), hogy hiba esetén se kerüljön veszélyes feszültség alá."],
                ["II. osztály", "Üzemi szigetelés + kettős vagy megerősített szigetelés; a védelem független a hálózattól. Az adattáblán látható kettős négyzet jelről ismerhető fel."],
                ["III. osztály", "Érintésvédelmi törpefeszültségű táplálás: III.A (max. 50 V AC / 120 V DC), III.B (max. 25 V AC / 60 V DC), III.C (max. 12 V AC / 30 V DC)."],
              ],
            },
          },
          {
            heading: "A villamos áram élettani hatásai az emberi szervezetre",
            paragraphs: [
              "Az emberi test vezető, így potenciálkülönbség hatására áram folyik rajta keresztül. A három fő élettani hatás: izmok összerándulása, vegyi hatás (egyenáramú balesetnél ez a legveszélyesebb) és hőhatás. A veszélyesség függ az áramerősségtől, az áram útjától (legveszélyesebb, ha szíven, légzőközponton vagy fejen halad át; enyhébb, ha csak pl. két lábon), a frekvenciától, az időtartamtól, valamint a szervezet és a bőrfelület ellenállásától.",
            ],
            table: {
              headers: ["Az áramütés élettani hatása", "Egyenáram erőssége (mA)"],
              rows: [
                ["Értékelési küszöb, enyhe rázásérzet", "2–6 mA"],
                ["Rángásérzet", "8–10 mA"],
                ["Fájdalmas izomgörcs, a sérült a vezetéket nem képes elengedni", "60–70 mA"],
                ["Szabálytalan szívműködés, légzőizomgörcs", "80–90 mA"],
                ["Eszméletvesztés", "110–140 mA"],
                ["Szívbénulás, halálveszély", "300–500 mA"],
              ],
            },
          },
        ],
        quiz: [
          {
            id: "A-18-q1",
            question: "Melyik jelölésről ismerhető fel a II. érintésvédelmi osztályú (kettős vagy megerősített szigetelésű) gyártmány?",
            options: [
              "Az adattáblán látható kettős négyzet jelről",
              "A háromszög alakú villámjelről",
              "A zöld-sárga csíkozású fogantyúról",
              "A piros alapon fehér kör jelölésről",
            ],
            correctIndex: 0,
            explanation: "A II. érintésvédelmi osztályú, kettős vagy megerősített szigetelésű készülékeket az adattáblán látható kettős négyzet jelről ismeri fel a felhasználó.",
          },
          {
            id: "A-18-q2",
            question: "Milyen gyakran kell ellenőrizni az áram-védőkapcsolók működőképességét?",
            options: [
              "Naponta",
              "Havonta",
              "Évente",
              "Háromévente",
            ],
            correctIndex: 1,
            explanation: "Az áram-védőkapcsolók működőképességét havonta ellenőrizni kell (és 0,2 s-on belül le kell kapcsolniuk).",
          },
          {
            id: "A-18-q3",
            question: "Mi tilos szigorúan a védőelválasztás (biztonsági transzformátor) alkalmazásakor?",
            options: [
              "A transzformátor dobozolása",
              "Egyfázisú fogyasztó csatlakoztatása",
              "A szekunder áramkör földelése vagy bármilyen fémszerkezethez kötése",
              "A hálózati feszültség ellenőrzése",
            ],
            correctIndex: 2,
            explanation: "Védőelválasztásnál a szekunder áramkört földelni vagy bármilyen fémszerkezethez kötni szigorúan tilos!",
          },
          {
            id: "A-18-q4",
            question: "Melyik egyenáramú áramerősség-tartományban lép fel szívbénulás és halálveszély a tananyag táblázata szerint?",
            options: [
              "2–6 mA",
              "8–10 mA",
              "60–70 mA",
              "300–500 mA",
            ],
            correctIndex: 3,
            explanation: "A táblázat szerint egyenáram esetén 60–70 mA-nél fájdalmas izomgörcs, 110–140 mA-nél eszméletvesztés, 300–500 mA-nél pedig szívbénulás és halálveszély lép fel.",
          },
        ],
      },
      {
        id: "A-19",
        number: 19,
        title: "A veszélyforrás fogalma és a munkavédelmi kockázatok felmérése",
        subQuestions: [
          "Mit nevezünk veszélyforrásnak?",
          "Hogyan történik a munkavédelmi kockázatok felmérése?",
        ],
        keyPoints: [
          "Veszélyforrás a munkavégzés során (vagy azzal összefüggésben) jelentkező minden olyan dolog, amely a munkát végzőre vagy a munkavégzés hatókörében tartózkodó személyre veszélyt vagy ártalmat jelenthet.",
          "A veszélyforrások 3 fő csoportja: 1. fizikai veszélyforrások (és veszélyes anyagok), 2. biológiai veszélyforrások, 3. fiziológiai, idegrendszeri és pszichés igénybevétel.",
          "A kockázatértékelés annak gondos, dokumentált áttekintése, hogy az adott munkahelyen mi károsíthatja/veszélyeztetheti a munkavállalókat, és milyen óvóintézkedések szükségesek a megelőzéshez.",
          "A kockázatértékelés a cég létszámától függetlenül munkabiztonsági és munka-egészségügyi szaktevékenység: elkészítésében munkavédelmi szakember, foglalkozás-egészségügyi orvos és munkáltatói képviselő működik közre.",
          "A kockázatértékelést legfeljebb 3 évente újra el kell készíteni (indokolt esetben soron kívül felül kell vizsgálni), a dokumentumot pedig 5 évig meg kell őrizni.",
          "A gépkezelői munkakör tipikus kockázatai (mechanikus, villamos, hő-, zaj-, rezgés-, anyagmozgatási, ergonómiai, monotonitási, rálátási, megvilágítási, védőeszköz-használati, műszaki és emberi hiba) ellen műszaki és egészségügyi intézkedésekkel védekezünk.",
        ],
        sections: [
          {
            heading: "A veszélyforrás fogalma és csoportjai",
            paragraphs: [
              "Veszélyforrás a munkavégzés során vagy azzal összefüggésben jelentkező minden olyan tényező, amely a munkát végző vagy a munkavégzés hatókörében tartózkodó személyre veszélyt vagy ártalmat jelenthet.",
            ],
            bullets: [
              "1. Fizikai veszélyforrások: munkaeszközök, szállító- és anyagmozgató gépek, termékek mozgása; szerkezetek egyensúlyának megbomlása; csúszós, éles, sorjás, egyenetlen felületek; tárgyak hőmérséklete; magasság, mélység; levegő nyomása, hőmérséklete, áramlása; zaj és rezgés; nem megfelelő világítás; áramütés veszélye; poros levegő.",
              "Veszélyes anyagok: robbanó, robbanókeveréket alkotó, gyúlékony, mérgező, maró (sav, lúg), fertőző, sugárzó és egyéb egészségre káros anyagok.",
              "2. Biológiai veszélyforrások: mikroorganizmusok és anyagcseretermékeik (baktériumok, gombák), makroorganizmusok (növények, állatok).",
              "3. Fiziológiai, idegrendszeri és pszichés igénybevétel (pl. monoton munka).",
            ],
          },
          {
            heading: "A munkavédelmi kockázatértékelés menete, szereplői és határidői",
            bullets: [
              "Célja és kötelező jellege: a munkáltató valamennyi munkahelyre köteles elvégeztetni és dokumentálni a munkavállalók egészségét és biztonságát veszélyeztető kockázatok felmérését, valamint meghatározni a megelőző óvóintézkedéseket.",
              "Szaktevékenység és szereplők: létszámtól függetlenül munkabiztonsági és munka-egészségügyi szaktevékenység – a munkavédelmi szakember, a foglalkozás-egészségügyi orvos és a munkáltató képviselője közösen készíti el.",
              "Időbeli előírások és megőrzés: nem kell évente felülvizsgáltatni, hanem legfeljebb 3 évente újra el kell készíteni; indokolt esetben (pl. új technológia, súlyos baleset) soron kívüli felülvizsgálat szükséges. A dokumentumot legalább 5 évig meg kell őrizni (kivéve, ha felülvizsgálati jegyzőkönyv másként rendelkezik).",
            ],
          },
          {
            heading: "Kockázatok a gépkezelői munkakörben és a védekezés módjai",
            bullets: [
              "Jellemző gépkezelői kockázatok: mechanikus és villamos veszélyek; hőhatás; zajártalmak és rezgés; a mozgatott anyag veszélyei; ergonómiai veszélyek és monoton munka; nem megfelelő rálátás a teherre és a közlekedési útra; nem megfelelő helyi megvilágítás; személyi védőfelszerelések nem megfelelő használata; hibás működés és emberi hiba.",
              "Védekezés: a felmerülő veszélyek nagy részével szemben műszaki és egészségügyi intézkedésekkel, módszerekkel és védőeszközökkel lehet eredményesen védekezni.",
            ],
          },
        ],
        quiz: [
          {
            id: "A-19-q1",
            question: "Milyen gyakran kell legfeljebb újra elkészíteni a munkahelyi kockázatértékelést, és hány évig kell megőrizni?",
            options: [
              "Évente, és 1 évig kell megőrizni",
              "Legfeljebb 3 évente újra el kell készíteni, és 5 évig kell megőrizni",
              "5 évente újra elkészíteni, és 2 évig megőrizni",
              "Csak egyszer, a cég alapításakor kell elkészíteni",
            ],
            correctIndex: 1,
            explanation: "A kockázatértékelést legfeljebb 3 évente újra el kell készíteni (indokolt esetben soron kívül felülvizsgálni), és a dokumentumot 5 évig meg kell őrizni.",
          },
          {
            id: "A-19-q2",
            question: "Függ-e a cég létszámától, hogy a kockázatértékelés munkabiztonsági és munka-egészségügyi szaktevékenységnek minősül-e?",
            options: [
              "Nem, a cég létszámától függetlenül mindkét szaktevékenységnek minősül",
              "Igen, 10 fő alatt nem kell szakember",
              "Igen, csak 50 fő felett szükséges üzemorvos",
              "Igen, csak veszélyes üzemekben kell dokumentálni",
            ],
            correctIndex: 0,
            explanation: "A kockázatértékelés a cég létszámától függetlenül munkabiztonsági és munka-egészségügyi szaktevékenység.",
          },
          {
            id: "A-19-q3",
            question: "Melyik NEM tartozik a gépkezelői munkakör kiemelt kockázatai közé a tananyag szerint?",
            options: [
              "Mechanikus, villamos, zaj-, rezgés- és ergonómiai veszélyek",
              "Nem megfelelő rálátás a teherre és a közlekedési útra",
              "A cég tőzsdei árfolyamkockázata",
              "Személyi védőfelszerelések nem megfelelő használata, hibás működés és emberi hiba",
            ],
            correctIndex: 2,
            explanation: "A gépkezelői kockázatok a munkavégzéssel összefüggő fizikai, műszaki, ergonómiai, megvilágítási, rálátási, védőeszköz-használati és emberi tényezők.",
          },
        ],
      },
      {
        id: "A-20",
        number: 20,
        title: "Foglalkozási ártalmak (hőmérsékleti, zaj- és porártalmak) és a foglalkozási megbetegedés",
        subQuestions: [
          "Mi a foglalkozási ártalom?",
          "Sorolja föl a foglalkozási ártalmakat!",
          "Ismertesse a hőmérsékleti, a zaj- és a porártalmakat!",
          "Mondja el, hogy mit nevezünk foglalkozási megbetegedésnek!",
        ],
        keyPoints: [
          "Foglalkozási ártalom a munkahelyen és környezetében fellépő káros hatás, amelyet az ember maradandó egészségkárosodás nélkül el tud viselni; 6 típusa: fizikai (zaj, vibráció, sugárzás), pszichikai, klíma, vegyi, fertőzési és porártalom.",
          "Meleg okozta ártalmak: hőguta (legveszélyesebb – megáll az izzadás, forró száraz bőr, azonnali hűtés és orvos!), hőkimerülés (hideg, nyirkos verejték → folyadék + hűtés), hypertermia (sóvesztéses izomgörcs), melegkiütés és napégés.",
          "Hőség elleni védekezés: 3. fokú hőségriadó (≥27 °C napi középhőmérséklet legalább 3 napig), 24 °C felett óránként 5–10 perc kötelező, munkaidőbe számító és nem összevonható speciális pihenőidő, félóránként 14–16 °C ivóvíz, 11–15 óra között a tűző nap kerülése.",
          "Hideg ártalmak (lehűlés, fagyás): a szél, nedves ruha, kimerültség, alkohol (értágító) és dohányzás (érszűkítő) gyorsítja; a fagyott végtagot dörzsölni tilos, fokozatosan langyos–melegebb vízben melegítjük, súlyos fagyásnál kórház!",
          "Zajártalom: 8 órás munkaidőben a tartós zaj határértéke 85 dB (amelynél az emberi beszéd már nem hallható); védekezés hangszigeteléssel, fültokkal/füldugóval és időszakos hallásvizsgálattal. Porártalmak: kvarcpor → szilikózis, azbesztpor → hörghurut/tüdőgyulladás/rák, növényi por → nyálkahártya- és kötőhártya-gyulladás.",
          "Foglalkozási betegség a tartós ártalom okozta, regenerációval már nem kompenzálható munkahelyi eredetű betegség (64-féle elismert megbetegedés, ÁNTSZ felé bejelentendő, kártérítésre és rehabilitációra jogosít).",
        ],
        sections: [
          {
            heading: "A foglalkozási ártalom fogalma, tünetei és típusai",
            paragraphs: [
              "Foglalkozási ártalom a munkahelyen és környezetében fellépő olyan káros hatás, amelyet az ember maradandó egészségkárosodás nélkül el tud viselni. Tünetei: fáradtságérzet, koncentráció- és figyelemcsökkenés, pszichés túlterheltség, a szervezet fokozott igénybevétele, fizikai fájdalom.",
            ],
            bullets: [
              "1. Fizikai terhelésből eredő ártalmak: zajártalom (8 óra alatt max. 85 dB), rezgések/vibráció/rázkódás, sugárzási ártalmak (látható, infravörös, UV, lézer, röntgen, radioaktív).",
              "2. Munkafolyamat pszichikai hatása: egyhangú munka, tartós figyelemigény, 4 óránál hosszabb aktív szellemi munka.",
              "3. Munkahelyi klíma: meleg és hideg (külső térben +4 °C, belső térben +10 °C alatt) munkahely, nagy hőmérséklet-ingadozás.",
              "4. Vegyi ártalmak: ingerlő, fojtó, bódító, rákkeltő, maró, mérgező, irritáló, magzatkárosító anyagok.",
              "5. Fertőzési ártalmak: bőrön vagy légutakon bejutó kórokozók.",
              "6. Porártalmak: növényi, kvarc-, azbeszt-, fémporok stb.",
            ],
          },
          {
            heading: "Hőmérsékleti ártalmak: meleg és hideg elleni védekezés",
            bullets: [
              "Meleg okozta ártalmak: hőguta (legsúlyosabb, a hőszabályozás összeomlik, izzadás megáll, forró száraz bőr, zavartság, eszméletvesztés → azonnali vizes hűtés és orvos); hőkimerülés (fejfájás, hányinger, szédülés, hideg nyirkos verejték → folyadékpótlás, vizes lepedő, hűvös hely); hypertermia (sóvesztéses izomgörcsök → folyadék és ásványi só); melegkiütés (eldugult verejtékmirigyek); napégés (bőrpír, hólyag, késői bőröregedés, bőrrák).",
              "Hőség elleni megelőző intézkedések: meteorológiai előrejelzések követése (3. fokú hőségriadó: legalább 3 egymást követő napon ≥27 °C napi középhőmérséklet); dolgozók tájékoztatása; világos, laza, jól szellőző nyári ruházat, fejfedő, UV-szemüveg, hűthető kiegészítők; félóránként 14–16 °C védőital; árnyékolás (ponyva/sátor) és felhevült fém szerszámok elleni kesztyű; 3/2002. SzCsM-EüM rendelet szerint 24 °C felett óránként 5–10 perc speciális pihenőidő (nem összevonható, a munkaidő része); munka átszervezése (11–15 óra között kerülendő a tűző nap).",
              "Hideg okozta ártalmak (lehűlés, fagyás): a hőszabályozás kimerülésével libabőr, vacogás, lassuló keringés, helyi szövetelhalás (fagyás) vagy teljes kihűlés és halál léphet fel. Gyorsítja a szél, nedves ruha, éhség, kimerültség, az alkohol (értágító → gyorsabb hőleadás) és a dohányzás (érszűkület). Megelőzés: réteges, nem szoros, nem műszálas öltözék. Elsősegély: védett helyre vitel, száraz ruha és takaró, meleg ital, kihűlt végtag fokozatos langyos–melegebb vízbe merítése, fájdalomcsillapító; fagyott végtagot dörzsölni TILOS; súlyos fagyásnál sürgős kórházi ellátás!",
            ],
          },
          {
            heading: "Zajártalom és porártalom",
            paragraphs: [
              "Zajártalomnál a levegőben terjedő hanghullámok elvonják a figyelmet, átmeneti halláscsökkenést, tartósan pedig halláskárosodást és idegrendszeri elváltozásokat okoznak. A magyar szabvány szerint 8 órás munkaidőben a tartós zaj legfeljebb 85 dB lehet (85 dB felett az emberi beszéd már nem hallható).",
            ],
            table: {
              headers: ["Zajerősség-kategória", "Zajszint (dB)", "Példa"],
              rows: [
                ["Nagyon halk zaj", "0–20 dB", "Suttogás, levélzörgés"],
                ["Halk zaj", "30–40 dB", "Csendes beszélgetés"],
                ["Mérsékelt zaj", "50–60 dB", "Átlagos beszélgetés"],
                ["Hangos zaj", "70–80 dB", "Hangos rádióhang"],
                ["Nagyon hangos zaj", "90–100 dB", "Mentő szirénája"],
                ["Süketítő zaj", "110–120 dB", "Mennydörgés"],
              ],
            },
            bullets: [
              "Védekezés és megelőzés zaj ellen: zajos tevékenységek egy épületszárnyba telepítése, új technológia, fokozott hangszigetelés, egyéni hallásvédők (füldugó, fültok), valamint munkába állás előtti és időszakos hallásvizsgálatok.",
              "Porártalmak: hatásuk a porszemcse nagyságától, ásványi-fizikai jellemzőitől, mennyiségétől és a szervezet ellenállásától függ. Kvarcpor: szilikózis (légzőfelület csökkenése, fulladás); azbesztpor: hörghurut, tüdőgyulladás, rák; növényi por: nyálkahártya-, szem- és kötőhártya-gyulladás. Megelőzés: zárt technológia, elszívás, egyéni védőfelszerelés.",
            ],
          },
          {
            heading: "A foglalkozási megbetegedés fogalma és kezelése",
            bullets: [
              "Fogalma: a foglalkozási ártalom tartós, hosszabb idejű hatására kialakuló, munkával összefüggő betegség, amikor a károsító hatás meghaladja az elviselhető szintet, és a szervezet már nem képes regenerálódni (függ az ártalom erősségétől, időtartamától és az egyén ellenálló képességétől).",
              "Elhatárolás és eljárás: 64-féle elismert foglalkozási megbetegedés jogosít kártérítésre és rehabilitációra; a munkáltató köteles az ÁNTSZ illetékes szervének bejelenteni, kivizsgálni és megelőző intézkedéseket hozni. Vegyi mérgezésnél a hosszan tartó behatás foglalkozási betegség, az egyszeri váratlan behatás baleset. Fajtái pl.: csontritkulás, aranyér, ízületi és légúti bántalmak, sejtek pusztulása, hajszálérgörcsök.",
            ],
          },
        ],
        quiz: [
          {
            id: "A-20-q1",
            question: "Mekkora a 8 órás munkaidő alatt megengedett legnagyobb tartós zajszint a magyar szabvány szerint?",
            options: [
              "65 dB",
              "75 dB",
              "85 dB",
              "105 dB",
            ],
            correctIndex: 2,
            explanation: "A magyar előírások szerint a 8 órás munkaidő alatt a tartós zaj legfeljebb 85 dB lehet; ennél erősebb zajban az emberi beszéd már nem hallható.",
          },
          {
            id: "A-20-q2",
            question: "Melyik tünet jellemzi a legsúlyosabb melegártalmat, a hőgutát?",
            options: [
              "Az izzadás megáll, a bőr forró és száraz, zavartság és eszméletvesztés léphet fel",
              "Bőséges, hideg verejtékezés és enyhe fejfájás",
              "Csak apró bőrkiütések a nyakon",
              "Remegés és libabőr",
            ],
            correctIndex: 0,
            explanation: "Hőgutánál a szervezet belső hőszabályozása összeomlik, az izzadás megáll, a bőr forró és száraz, ami azonnali hűtést és orvosi segítséget igényel.",
          },
          {
            id: "A-20-q3",
            question: "Milyen betegséget okoz a kvarcpor belélegzése?",
            options: [
              "Tetanuszt",
              "Szilikózist (a légzőfelület csökkenésével és fulladással)",
              "Hőgutát",
              "Keszonbetegséget",
            ],
            correctIndex: 1,
            explanation: "A kvarcpor szilikózist okoz, amely a tüdő légzőfelületének csökkenéséhez és fulladáshoz vezet.",
          },
          {
            id: "A-20-q4",
            question: "Mit TILOS tenni a fagyott végtaggal elsősegélynyújtáskor?",
            options: [
              "Száraz ruhába, pokrócba bugyolálni a sérültet",
              "Esőtől, széltől védett helyre vinni",
              "Fokozatosan langyos, majd melegebb vízbe meríteni",
              "Dörzsölgetni a fagyott végtagot (vagy alkoholt itatni a sérülttel)",
            ],
            correctIndex: 3,
            explanation: "A fagyott végtagot tilos dörzsölni, mert az további szöveti sérüléseket okoz, az alkohol pedig értágító hatásával gyorsítja a hőleadást.",
          },
        ],
      },
      {
        id: "A-21",
        number: 21,
        title: "Védőburkolatok fajtái, feladatai és a gépkezelő teendői",
        subQuestions: [
          "Beszéljen a gépeken található védőburkolatok fajtáiról!",
          "Milyen feladata van ezen gépelemeknek?",
          "Milyen teendői vannak a gépkezelőnek a védőburkolattal kapcsolatban?",
        ],
        keyPoints: [
          "A védőburkolat a gép azon passzív része, amely térbelileg (és időbelileg) elzárja, elhatárolja a veszélyforrásokat a dolgozótól; reteszeléssel vagy biztonsági berendezéssel összekapcsolva még hatásosabb.",
          "Feladata megakadályozni, hogy a veszélyforrás a munkavállalóval bármilyen módon érintkezésbe kerüljön, és veszélyes hatását kifejtse.",
          "Öt fő fajtája: rögzített (szilárdan a helyén marad), nyitható (gépvázhoz kapcsolódik, segédeszköz nélkül nyitható), állítható/szabályozható (csak a feltétlenül szükséges hozzáférést engedi), reteszelt (zárhatóan reteszelt) és vezérlő védőburkolat.",
          "Kialakítása (anyagszerkezete) lehet tömör, lyuggatott, perforált vagy rácsból készült.",
          "Három követelménycsoport vonatkozik rá: gépi (eltávolítás nélkül lehessen a szokásos munkát végezni, mechanikai szilárdság), emberi (veszélyzóna elérésének kizárása, munkafolyamat láthatósága) és anyagválasztási szempontok (szilárdság, környezet-, hő-, sugárzásállóság, elektrosztatikusan nem töltődő anyag).",
          "A gépkezelő teendői: műszak megkezdése előtt a védőburkolat állapotának ellenőrzése (repedés, horpadás, rögzítés), műszak végén pedig ápolása lemosással, letörléssel.",
        ],
        sections: [
          {
            heading: "A védőburkolat fogalma, feladata és fajtái",
            paragraphs: [
              "A védőburkolatok a veszélyforrások térbeli és időbeli elszigetelésére szolgáló, passzív védőberendezések (azzal védenek, hogy ott vannak), amelyek reteszeléssel vagy más biztonsági berendezéssel összekapcsolva még nagyobb védelmet adnak. Feladatuk megakadályozni, hogy a veszélyforrás emberrel érintkezésbe kerüljön és veszélyes hatását kifejtse.",
            ],
            bullets: [
              "Rögzített védőburkolat: szilárdan a helyén marad (eltávolításához szerszám szükséges).",
              "Nyitható védőburkolat: mechanikusan kapcsolódik a gépvázhoz, és segédeszköz nélkül nyitható.",
              "Állítható (szabályozható) védőburkolat: a mozgó szerkezeti elemhez való hozzáférést a feltétlenül indokolt mértékre korlátozza.",
              "Reteszelt (zárhatóan reteszelt) védőburkolat: nyitott állapotában megakadályozza a veszélyes gépindítást, illetve zárva marad a veszély megszűnéséig.",
              "Vezérlő védőburkolat: zárásával/nyitásával vezérli a gép működését.",
              "Szerkezeti kivitele lehet: tömör, lyuggatott, perforált vagy rácsból készült.",
            ],
          },
          {
            heading: "A védőburkolatok kialakításának általános követelményei",
            bullets: [
              "1. Gépi szempontok: a szokásos munkaműveleteket a védőburkolat eltávolítása nélkül is el lehessen végezni; legyen mechanikailag szilárd, hogy ráülés, nekiesés vagy anyagkivágódás esetén is megfelelő védelmet nyújtson.",
              "2. Emberi szempontok: akadályozza meg a veszélyzónába jutást és a veszélyes tér testrészekkel való elérését, ugyanakkor biztosítsa a munkafolyamatok megfelelő láthatóságát.",
              "3. Anyagmegválasztási szempontok (a teljes élettartam alatt megőrizve): belső és külső erőkre méretezett szilárdság és ellenállóság; ellenállás a technológiai és környezeti ártalmakkal szemben; elektrosztatikusan nem töltődő anyag; hőmérséklet-ingadozás tűrése; káros sugárzások elleni védelem.",
            ],
          },
          {
            heading: "A gépkezelő teendői a védőburkolattal kapcsolatban",
            bullets: [
              "Műszak megkezdése előtt: a védőburkolatok meglétének és épségének alapos szemrevételezéses ellenőrzése (repedés, horpadás, törés, rögzítések állapota).",
              "Műszak végén: a védőburkolatok rendszeres ápolása lemosással, letörléssel (a szennyeződések eltávolítása a láthatóság és élettartam megőrzéséért).",
            ],
          },
        ],
        quiz: [
          {
            id: "A-21-q1",
            question: "Melyik védőburkolat-típus kapcsolódik mechanikusan a gépvázhoz és nyitható segédeszköz nélkül?",
            options: [
              "Nyitható védőburkolat",
              "Rögzített védőburkolat",
              "Állandóan hegesztett tömör lemez",
              "Kizárólag a rácsos padlózat",
            ],
            correctIndex: 0,
            explanation: "A nyitható védőburkolat mechanikusan kapcsolódik a gépvázhoz, és segédeszköz nélkül nyitható; a rögzített védőburkolat viszont szilárdan a helyén marad.",
          },
          {
            id: "A-21-q2",
            question: "Melyik tartozik a védőburkolatok anyagmegválasztási szempontjai közé?",
            options: [
              "Minél könnyebben töltődjön fel elektrosztatikusan",
              "Legyen szilárd, ellenálljon a környezeti ártalmaknak, hőingadozásnak, káros sugárzásoknak, és elektrosztatikusan ne töltődjön fel",
              "Csak faanyagból készülhet",
              "Nem kell belső erőkre méretezni",
            ],
            correctIndex: 1,
            explanation: "A védőburkolat anyagának teljes élettartama alatt belső és külső erőkre méretezettnek, környezet-, hő- és sugárzásállónak, valamint elektrosztatikusan nem töltődőnek kell lennie.",
          },
          {
            id: "A-21-q3",
            question: "Mi a gépkezelő teendője a védőburkolatokkal műszak előtt és műszak végén?",
            options: [
              "Műszak előtt leszerelni, műszak végén visszatenni",
              "Semmi, mert a védőburkolat karbantartásmentes",
              "Műszak előtt állapotának ellenőrzése (repedés, horpadás), műszak végén ápolása lemosással, letörléssel",
              "Hetente egyszer átfesteni",
            ],
            correctIndex: 2,
            explanation: "Műszak megkezdése előtt a védőburkolat állapotát (repedés, horpadás stb.) ellenőrizni kell, műszak végén pedig lemosással, letörléssel ápolni kell.",
          },
        ],
      },
      {
        id: "A-22",
        number: 22,
        title: "A környezetvédelem fogalma, célja, területei és a gépkezelő környezetvédelmi feladatai",
        subQuestions: [
          "Ismertesse a környezetvédelem fogalmát és célját!",
          "Milyen területei vannak a környezetvédelemnek?",
          "Mit tehet gépkezelőként a környezet védelméért?",
        ],
        keyPoints: [
          "A környezetvédelem azon tevékenységek és intézkedések összessége, amelyek célja a környezet veszélyeztetésének, károsításának, szennyezésének megelőzése, a károk mérséklése/megszüntetése és az eredeti állapot helyreállítása.",
          "A környezetvédelmi törvény célja az ember és környezete harmonikus kapcsolatának kialakítása, a környezet magas szintű, összehangolt védelme és a fenntartható fejlődés biztosítása.",
          "A fenntartható fejlődés olyan társadalmi-gazdasági rendszer, amely a természeti értékeket megőrzi a jelen és a jövő nemzedékek számára.",
          "A környezetvédelem 7 fő területe: levegőtisztaság-védelem, vízminőség-védelem (felszín feletti és alatti), talajvédelem, zajártalmak elleni védekezés, hőszennyezés elleni védelem, hulladékgazdálkodás és sugárzások elleni védelem.",
          "A szelektív hulladékgyűjtés a hulladékok anyagfajta szerinti különválogatása (fém, fehér üveg, színes üveg, papír, műanyag), amelyet az újrahasznosítás követ.",
          "Gépkezelőként a környezetért tehetünk: a levegőért (megfelelő sebesség, fölösleges motorjáratás kerülése), a talajért (műszak előtti szemrevételezés: olajfolt, tömítések, csatlakozók ellenőrzése) és szelektív gyűjtéssel (fáradt olaj, olajos rongy külön-külön gyűjtése).",
        ],
        sections: [
          {
            heading: "A környezetvédelem fogalma, célja és a fenntartható fejlődés",
            bullets: [
              "Környezetvédelem fogalma: olyan tevékenységek és intézkedések összessége, amelyek célja a környezet veszélyeztetésének, károsításának és szennyezésének megelőzése, a kialakult károk mérséklése vagy megszüntetése, valamint a károsító tevékenységet megelőző állapot helyreállítása.",
              "Célja és feladata: az ember és környezete harmonikus kapcsolatának kialakítása, a környezet egészének, elemeinek és folyamatainak magas szintű, összehangolt védelme, a fenntartható fejlődés biztosítása.",
              "Fenntartható fejlődés: olyan társadalmi-gazdasági viszonyok és tevékenységek rendszere, amely a természeti értékeket megőrzi a jelen és a jövő nemzedékek számára.",
            ],
          },
          {
            heading: "A környezetvédelem területei és a fő szennyezési formák",
            bullets: [
              "A környezetvédelem 7 területe: levegőtisztaság-védelem; vízminőség-védelem (felszín alatti és feletti vizek); talajvédelem; zajártalmak elleni védekezés; hőszennyezés elleni védelem; hulladékgazdálkodás; sugárzások elleni védelem.",
              "Levegővédelem: levegőszennyezés, amikor meghatározott koncentrációt meghaladó anyagok károsítják az élőlényeket. Okai: gázok és gőzök (kén-dioxid, ózon, szén-monoxid, nitrogén-oxidok, benzingőz), finoman diszpergált folyadékok (köd), szilárd részecskék (füst), szálló por és korom, bűzt okozó gázok és gőzök.",
              "Vízszennyezés: a növekvő ipari és lakossági vízigény növeli a szennyvíz mennyiségét; fő szennyezőanyag-csoportok a tápanyagok és a biológiailag aktív anyagok.",
              "Talajszennyezés: a talajtermékenység csökkenése a környezetkárosodás fontos mutatója; külső forrásai az ipar, a hulladéklerakók, a közlekedés és a mezőgazdaság (műtrágyázás, talajjavítás, öntözés).",
              "Szelektív hulladékgyűjtés: a különféle hulladéktípusok anyagfajta szerinti különválogatása (fém, fehér üveg, színes üveg, papír, műanyag), amelyet a következő fázis, az újrahasznosítás követ.",
            ],
          },
          {
            heading: "Mit tehet a gépkezelő a környezet védelméért?",
            bullets: [
              "Levegő védelméért: robbanómotoros munkagépeknél az optimális, megfelelő sebesség megválasztása, és a munkagép fölösleges (üresjárati) járatásának elkerülése.",
              "Talajszennyezés elkerüléséért: műszakkezdés előtti gondos szemrevételezés – látható-e olajfolt a munkagép alatt, a tömítések és hidraulika-/üzemanyag-csatlakozók épek és szivárgásmentesek-e.",
              "Szelektív hulladékgyűjtés: a gépek üzemeltetése és ápolása során keletkező veszélyes és egyéb hulladékok (fáradt olaj, olajos rongy, szűrők stb.) fajtánkénti, külön-külön gyűjtése az előírt edényekbe.",
            ],
          },
        ],
        quiz: [
          {
            id: "A-22-q1",
            question: "Mit jelent a fenntartható fejlődés fogalma a környezetvédelemben?",
            options: [
              "Olyan társadalmi-gazdasági rendszer, amely a természeti értékeket megőrzi a jelen és a jövő nemzedékek számára",
              "A termelés korlátlan növelése környezeti szempontok nélkül",
              "Kizárólag a kommunális hulladék elégetése",
              "A belső égésű gépek teljes betiltása",
            ],
            correctIndex: 0,
            explanation: "A fenntartható fejlődés olyan társadalmi-gazdasági viszonyok és tevékenységek rendszere, amely a természeti értékeket megőrzi a jelen és a jövő nemzedékek számára.",
          },
          {
            id: "A-22-q2",
            question: "Hogyan csökkentheti a gépkezelő a talajszennyezés kockázatát a műszak megkezdése előtt?",
            options: [
              "Ha a motort 30 percig üresjáratban melegíti",
              "Ha az olajos rongyokat a kommunális kukába dobja",
              "Ha csak műszak végén nézi meg a hidraulika szintjét",
              "Szemrevételezéssel ellenőrzi, látható-e olajfolt a gép alatt, valamint ellenőrzi a tömítések és csatlakozók épségét",
            ],
            correctIndex: 3,
            explanation: "A talajszennyezés megelőzésére a gépkezelő műszakkezdés előtt szemrevételezéssel ellenőrzi, van-e olajfolt a munkagép alatt, és szivárgásmentesek-e a tömítések, csatlakozók.",
          },
          {
            id: "A-22-q3",
            question: "Melyik „fázis” követi a szelektív hulladékgyűjtést?",
            options: [
              "A hulladékok újbóli összekeverése",
              "Az újrahasznosítás",
              "A szabadban való tárolás",
              "A talajszennyezés",
            ],
            correctIndex: 1,
            explanation: "A szelektív hulladékgyűjtés (fém, fehér és színes üveg, papír, műanyag különválogatása) után következő fázis az újrahasznosítás.",
          },
        ],
      },
    ],
  });
})();
