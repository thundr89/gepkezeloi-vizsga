(function () {
  "use strict";

  window.VIZSGA_DATA.registerModule({
    id: "3312",
    shortName: "SZGI3312",
    name: "Gyalogkíséretű targonca",
    topics: [
      {
        id: "3312-01",
        number: 1,
        title: "A targoncák fajtái, csoportosítása és az elvégezhető műveletek",
        subQuestions: [
          "Mutassa be a targoncák fajtáit!",
          "Milyen gépek tartoznak az egyes csoportokba?",
          "Milyen műveletek végezhetők el a különféle gépekkel?",
        ],
        keyPoints: [
          "A targoncák az 1920-as években kifejlesztett, szakaszos működésű, mozgékony, kis helyigényű anyagmozgató gépek, amelyek cserélhető munkaszerelékükkel darab- és ömlesztett áru mozgatására egyaránt alkalmasak.",
          "Fő csoportosítási szempontok: kezelő pozíciója / vezérlés (gyalogkíséretű, vezetőállásos, vezetőüléses, vezető nélküli), meghajtás (kézi, villamos, belső égésű, kombinált), rendeltetés / műveletek, emelési magasság és szerkezeti kialakítás.",
          "Rendeltetés szerint megkülönböztetünk szállító (500–3000 kg), vontató (500–5000 kg, nincs rakfelület és emelőszerkezet) és emelő targoncákat (1500–5000 kg, speciális esetben 30–50 t).",
          "Szerkezeti kialakítás szerinti fő típusok: villás (normál emelő), terpeszemelő, oldalemelésű, tolóoszlopos, állványkiszolgáló (10–15 m), konténerrakodó (30–50 t) és személyemelő targonca.",
          "A villamos motoros targoncák csendesek és füstmentesek (beltérre ideálisak), de hosszú a töltésük (6–8 óra) és töltéskor robbanásveszélyes hidrogén keletkezik; a belső égésű gépek robusztusak és gyorsan tankolhatók.",
          "Az 54/2021. (XI. 5.) ITM rendelet 1. melléklete szerint a 33-as Targoncák főcsoportba tartozik a 3312 gyalogkíséretű, 3313 vezetőállásos, 3324 vezetőüléses, 3327 vontató és 3336 autonóm komissiózó targonca.",
        ],
        sections: [
          {
            heading: "A targoncák általános jellemzői",
            paragraphs: [
              "A targoncákat az 1920-as években fejlesztették ki speciális anyagmozgatási feladatokra. Szerkezeti kialakításuktól függően kézi vagy gépi meghajtású járművek, amelyek áruk és – megfelelő kialakítással – személyek szállítására és emelésére alkalmasak.",
              "Szakaszos működtetésűek, könnyen átcsoportosíthatók, rendkívül mozgékonyak, és kis alapterületen is hatékonyan dolgoznak. A felszerelt munkaszereléktől függően darabáru és ömlesztett áru mozgatására is képesek, a szerelék cseréjével pedig többcélú munkavégzésre használhatók.",
            ],
          },
          {
            heading: "A targoncák csoportosítása különböző szempontok szerint",
            bullets: [
              "Kezelő pozíciója és vezérlés (irányítás) szerint: gyalogkíséretű (sebessége az emberi járás sebessége, irányítása és vezérlése a kormányrúdon lévő kezelőszervekkel történik), vezetőállásos (állva vezethető a vezetőállásból), vezetőüléses (ülve irányítható, az ülés menetiránnyal megegyező vagy arra merőleges elrendezésű), valamint vezető nélküli (távvezérlésű vagy programvezérlésű, automata).",
              "Meghajtás módja szerint: kézi erővel működtetett (vízszintes mozgatás emberi erővel, emelés jellemzően hidraulikus rendszerrel), villamos motoros (egyenáramú villamos motor nagy teljesítményű akkumulátorral), belső égésű motoros (benzines, dízel, gázüzemű, hibrid), illetve kombinált hajtású.",
              "Elvégezhető műveletek szerint: szállító targoncák (rögzített vagy billenthető saját rakfelülettel), vontató targoncák (pótkocsik, utánfutók vontatására), emelő targoncák és emelőkocsik, valamint különleges rendeltetésű és kialakítású (pl. komissiózó) targoncák.",
              "Emelési magasság szerint: kis magasságig emelő, közepes magasságig emelő és nagy magasságig emelő targoncák.",
            ],
          },
          {
            heading: "Rendeltetés szerinti csoportok és elvégezhető műveletek",
            table: {
              headers: [
                "Targonca csoport",
                "Főbb jellemzők",
                "Elvégezhető műveletek",
                "Jellemző teherbírás",
              ],
              rows: [
                [
                  "Szállító targoncák",
                  "Saját (rögzített vagy billenthető) rakfelülettel rendelkeznek, emelőszerkezetük nincs; hátsó kerék hajtott, első kerék kormányzott.",
                  "Vízszintes irányú anyagmozgatás, szállítás, komissiózás.",
                  "500–3000 kg",
                ],
                [
                  "Vontató targoncák",
                  "Nincs saját rakfelületük és nincs emelőszerkezetük. Speciális fajtájuk a tolólappal ellátott tolató targonca.",
                  "Pótkocsira vagy utánfutóra helyezett rakomány vízszintes továbbítása, vontatása (tolatása).",
                  "500–5000 kg vontatható teher",
                ],
                [
                  "Emelő targoncák",
                  "Emelőművel és cserélhető megfogószerkezettel rendelkeznek, saját rakodófelületük nincs.",
                  "Áruk felvétele, emelése, halmozása, rakodása és rövid távú szállítása.",
                  "1500–5000 kg (speciális esetben 30–50 t)",
                ],
              ],
            },
          },
          {
            heading: "Szerkezeti kialakítás szerinti típusok és előnyök",
            bullets: [
              "Villástargonca (normál emelőtargonca): a legelterjedtebb típus; hátsó kerék kormányozott, előre-hátra billenthető emelőoszloppal, kis fordulókörrel. A teher tömegközéppontja a kerekek által határolt területen kívül esik, ezért a stabilitásra fokozottan ügyelni kell.",
              "Terpeszemelő targonca: támasztókarjai a teher oldalai mellett helyezkednek el, így a teher súlypontja az alátámasztási pontokon belül marad; stabil és nagy teher emelésére képes, hátránya a nagyobb helyigény.",
              "Oldalemelésű targonca: hosszú áruk (rudak, csövek) mozgatására szolgál; oldalirányban kitolható emelőoszloppal és a szállításhoz kialakított alátámasztó felülettel rendelkezik.",
              "Tolóoszlopos targonca: billenthető emelőoszlopa az elülső támasztókerekekig előretolható, majd visszahúzható, így szállítás közben a súlypont az alátámasztáson belül van; általában villamos hajtású, szinte kizárólag emelővillával szerelt.",
              "Állványkiszolgáló targonca: nagy emelési magasságú (10–15 m), általában emelővillás gép; kamerával felszerelt vagy a kezelőfülke együtt emelkedik a magasba.",
              "Konténerrakodó targonca: nagyméretű, speciális megfogószerkezettel ellátott gép, 30–50 tonna teherbírással.",
              "Személyemelő targonca: személyemelő kosárral felszerelt különleges targonca.",
            ],
            paragraphs: [
              "A hátsó kerék kormányzása kiemelkedően fordulékonnyá teszi a targoncákat – egyes típusok akár helyben is meg tudnak fordulni. Mivel a teher nem a kormányzott kerékre nehezedik, a kormányzás is könnyebb, a megfogószerkezetek pedig az áru jellegéhez igazítva cserélhetők.",
            ],
          },
          {
            heading: "Villamos motoros és belső égésű targoncák összehasonlítása",
            bullets: [
              "Villamos motoros targoncák előnyei: csendes üzem, nulla helyi légszennyezés, nincs üresjárat, jó gyorsulás és gyors műveletváltás – zárt raktárakban, beltéren ideálisak.",
              "Villamos motoros targoncák hátrányai: hosszú akkumulátortöltési idő (6–8 óra), külön töltőberendezés és jól szellőző töltőhelyiség szükséges, töltés közben robbanásveszélyes hidrogéngáz keletkezik, merüléssel csökken a sebesség, nagy igénybevételnél csereakkumulátor kell a 8 órás műszakhoz, és nagy a telepek tömege.",
              "Belső égésű motoros targoncák előnyei: robusztusak, kevésbé érzékenyek az üzemi és szabadtéri körülményekre, az üzemanyag pedig gyorsan pótolható.",
            ],
          },
          {
            heading: "Hatósági gépcsoport-besorolás (54/2021. (XI. 5.) ITM rendelet 1. melléklet)",
            table: {
              headers: ["Kódszám", "Gépkategória", "Gépfőcsoport", "Gépcsoport"],
              rows: [
                ["3", "Targoncák és szállítógépek", "–", "–"],
                ["33", "Targoncák és szállítógépek", "Targoncák", "–"],
                ["3312", "Targoncák és szállítógépek", "Targoncák", "Gyalogkíséretű targoncák"],
                ["3313", "Targoncák és szállítógépek", "Targoncák", "Vezetőállásos targoncák"],
                ["3324", "Targoncák és szállítógépek", "Targoncák", "Vezetőüléses targoncák"],
                ["3327", "Targoncák és szállítógépek", "Targoncák", "Vontató targoncák"],
                ["3336", "Targoncák és szállítógépek", "Targoncák", "Autonóm komissiózó targoncák"],
              ],
            },
          },
        ],
        quiz: [
          {
            id: "3312-01-q1",
            question: "Melyik állítás igaz a vontató targoncákra?",
            options: [
              "Saját billenthető rakfelülettel és 500–3000 kg teherbírással rendelkeznek.",
              "Nincs saját rakfelületük és nincs emelőszerkezetük, pótkocsik vízszintes továbbítására szolgálnak.",
              "10–15 m magasságig képesek állványrendszereket kiszolgálni.",
              "Kizárólag akkumulátoros hajtással és emelővillával készülnek.",
            ],
            correctIndex: 1,
            explanation:
              "A vontató targoncáknak nincs saját rakfelületük és nincs emelőszerkezetük; pótkocsik és utánfutók vízszintes vontatására alkalmasak (általában 500–5000 kg vontatható teherrel).",
          },
          {
            id: "3312-01-q2",
            question:
              "Melyik targoncatípusnál esik a teher tömegközéppontja szállítás közben is a kerekek által határolt területen kívül?",
            options: [
              "Terpeszemelő targonca",
              "Tolóoszlopos targonca (visszahúzott oszloppal)",
              "Normál villástargonca (ellensúlyos emelőtargonca)",
              "Oldalemelésű targonca (alátámasztott teherrel)",
            ],
            correctIndex: 2,
            explanation:
              "A normál villástargonca esetében a teher tömegközéppontja mindvégig a kerekek által határolt területen kívül esik, ezért a stabilitására fokozottan figyelni kell.",
          },
          {
            id: "3312-01-q3",
            question:
              "Milyen robbanásveszélyes gáz keletkezik a villamos motoros targoncák akkumulátorainak töltése során, és mennyi a jellemző töltési idő?",
            options: [
              "Hidrogén, 6–8 óra",
              "Metán, 2–3 óra",
              "Szén-monoxid, 4–5 óra",
              "Propán-bután, 1–2 óra",
            ],
            correctIndex: 0,
            explanation:
              "Az akkumulátorok feltöltése 6–8 órát vesz igénybe, és a töltés során robbanásveszélyes hidrogéngáz keletkezik, ezért jól szellőző töltőhelyiség szükséges.",
          },
          {
            id: "3312-01-q4",
            question:
              "Az 54/2021. (XI. 5.) ITM rendelet 1. melléklete szerint melyik kódszám jelöli a gyalogkíséretű targoncákat?",
            options: ["3313", "3324", "3336", "3312"],
            correctIndex: 3,
            explanation:
              "A 3312-es kódszám a gyalogkíséretű targoncákat jelöli (3313: vezetőállásos, 3324: vezetőüléses, 3327: vontató, 3336: autonóm komissiózó).",
          },
        ],
      },
      {
        id: "3312-02",
        number: 2,
        title: "Az egységrakomány-képző eszköz fogalma és fő típusai",
        subQuestions: [
          "Határozza meg az egységrakomány-képző eszköz fogalmát!",
          "Mutasson be legalább három egységrakomány-képző eszközt!",
        ],
        keyPoints: [
          "Egységrakomány: több azonos vagy eltérő termékféleség szabványos méretek szerinti területen vagy térfogatban való összefogása (csoportosítása: homogén, modulrendszerű, kevert).",
          "Egységrakomány-képző eszköz (ERKE): az áruk szállításra és gépi anyagmozgatásra alkalmas egységbe fogását biztosító szabványos eszköz (pl. raklap, konténer, big-bag, láda, rekesz).",
          "Sík EUR raklap: 150×800×1200 mm méretű, 1500 kg teherbírású, nyár- vagy fenyőfából és préselt tuskóból készülő alapeszköz.",
          "Konténer: tartós, legalább 1 m³ belső térfogatú szabványos szállítótartály (kis 1–3 m³, közepes 3–10 m³, nagy >10 m³); a transzkonténerek 8' szélesek, 8'6\" magasak, leggyakrabban 20' vagy 40' hosszúak.",
          "Big-bag: flexibilis polipropilén szövetkonténer 1; 1,5 vagy 2 tonna teherbírással, általában 4 pontos felfüggesztéssel (25–30 cm fül), 1:5 (egyutas) vagy 1:6 (többutas) biztonsági tényezővel.",
          "Rögzítési módok: zsugorfóliázás, nyújtható (stretch) fóliázás, csúszásgátló lap, ragasztás és élvédő; biztonsági alapelv a nehezebb áru alulra helyezése és a veszélyes áruk összecsomagolásának tilalma.",
        ],
        sections: [
          {
            heading: "Az egységrakomány és az egységrakomány-képző eszköz fogalma",
            paragraphs: [
              "Egységrakomány alatt több azonos – esetleg eltérő – termékféleség (doboz, zsák stb.) meghatározott, szabványos méretek szerinti területen vagy térfogatban való összefogását értjük. Más megfogalmazásban: raklapon vagy egyéb szabványos méretű csomagolóeszközben szállításra előkészített áruk összessége.",
              "Egységrakomány-képző eszköz (ERKE) minden olyan szabványos alátét, tartály vagy tárolóeszköz, amely lehetővé teszi az egyes árudarabok egyetlen, géppel biztonságosan és gyorsan mozgatható egységrakománnyá alakítását.",
            ],
            bullets: [
              "Egységrakományok csoportosítása: 1. homogén (azonos fajta és méret), 2. modulrendszerű (azonos fajta, változó méret), 3. kevert (méret és fajta is változik).",
              "Előnyei: a szállítási folyamatok gépesíthetők, a termékek kevésbé sérülnek, a rakomány előre összekészíthető (nincs jármű-várakozás), az ERKE eszközök újra felhasználhatók.",
              "Hátrányai: a gépesítés járulékos költségei és környezeti terhelése, a rakományképzés/bontás hulladékai, az összeállítás viszonylag nagy élőmunka-igénye, valamint hogy egyes áruk (pl. törékeny áruk, vegyszerek) nem csomagolhatók össze más termékekkel.",
            ],
          },
          {
            heading: "Egységrakomány-képző eszközök (ERKE) csoportosítása",
            bullets: [
              "Szabványos sík rakodólapok: 800×1200 mm (EUR raklap: 150×800×1200 mm), 800×1000 mm, 1000×1000 mm, 600×800 mm.",
              "Speciális rakodólapok: oszlopos, keretes, oldalfalas (fa, fém, drótháló), görgős, légpárnás, eldobható (egyutas) rakodólapok.",
              "Rakodóládák, ládák és rekeszek.",
              "Konténerek: kis (1–3 m³), közepes (3–10 m³) és nagy (>10 m³) szállítótartályok.",
              "Big-bag (flexibilis szövetkonténer).",
            ],
          },
          {
            heading: "Három kiemelt egységrakomány-képző eszköz részletes bemutatása",
            bullets: [
              "1. Rakodólap (EUR raklap): az egységrakomány-képzés alapeszköze. Szabványos mérete 800×1200 mm (magassággal együtt 150×800×1200 mm), teherbírása 1500 kg, alapanyaga nyár- vagy fenyőfa és préselt tuskó. Emelővillás targoncával négy oldalról megközelíthető.",
              "2. Konténer: legalább 1 m³ belső térfogatú, tartós, ismételten felhasználható szabványos szállítótartály (kis: 1–3 m³, közepes: 3–10 m³, nagy: >10 m³). Sarokelemei lehetővé teszik a biztonságos rögzítést, halmozást és darus vagy mobilgépes átrakást. Célja az áruk közbenső átrakás nélküli továbbítása több közlekedési ágon (közút, vasút, hajó), csökkentve az átrakási időt és kockázatot. A tengerentúli transzkonténerek méreteit lábban (foot) adják meg: szélességük 8', magasságuk 8'6\", hosszúságuk leggyakrabban 20', 40' vagy 45' (speciális esetben 30' és 50').",
              "3. Big-bag (flexibilis szövetkonténer): hasáb alakú, hevederfüles zsákos tárolóeszköz polipropilén szövetből, amely lehet lélegző (rétegzetlen) vagy vízzáró (rétegzett), igény szerint polietilén fóliabetéttel. Felfüggesztése 1, 2 vagy általában 4 pontos, a fülek hossza jellemzően 25–30 cm. Finom porokhoz porzáró, porzáró-tömítő varrással készül. Teherbírása 1; 1,5 vagy 2 tonna; biztonsági tényezője egyutasnál 1:5, többutasnál 1:6 (az 1 tonnás zsáknak bevizsgáláskor 5, illetve 6 tonna terhelést kell kibírnia).",
            ],
          },
          {
            heading: "Rakatok képzése és rögzítésének módjai",
            paragraphs: [
              "A rakat szétrázódása és felborulása ellen a két legelterjedtebb módszer a zsugorfóliázás és a nyújtható fóliázás (stretchfóliázás). Mindkettőnél a műanyag fóliában fellépő feszültség adja a rögzítőerőt: zsugorfóliánál a gyártáskor orientációval létrehozott és lehűtéssel „befagyasztott” feszültség a felmelegítéskor szabadul fel (a zsugorsapka nem lehet túl bő, mert nagyobb zsugorodáskor csökken a feszültség), míg nyújtható fóliánál a felhelyezéskori nyújtás hozza létre a tartóerőt.",
              "A rakodólapon való elcsúszás megakadályozására a rakományt a rakodólapra rányúlva kell fóliázni, a nyújtható fóliát pedig a raklap övezetében több réteggel kell megerősíteni. Érzékeny árudarabok éleinek védelmére papír élvédő alkalmazható.",
            ],
            bullets: [
              "Darabáruk egymáshoz rögzítése (súrlódási tényező növelése): közbülső csúszásgátló lap (papírhordozóra felvitt tapadásnövelő anyag, amely bontáskor nyom nélkül eltávolítható) vagy az árurétegek közvetlen ragasztása (ennek maradéka a felületen marad).",
            ],
          },
          {
            heading: "Rakatok meghatározó tárolási méretei és biztonsági követelményei",
            table: {
              headers: ["Áruféleség", "Megengedett tárolási magasság / előírás"],
              rows: [
                ["Tégla, cserép", "Legfeljebb 1,8 m"],
                ["Zsákos áruk", "Legfeljebb 1,6 m"],
                ["Kocka-, szegély- és egyéb idomkövek", "Legfeljebb 1,5 m"],
                ["Betoncsövek", "Palástjukon legfeljebb 1,5 m magasságig halmozva és rögzítve"],
                ["Burkolólap", "Legfeljebb 1,2 m"],
                ["Vasgerendák", "Legfeljebb 1,0 m, soronként megfelelő méretű és teherbírású alátétekkel"],
                ["Táblaüvegek", "Keskeny rekeszes állványon élre állítva vagy szállítható rekeszekben"],
                ["Előre gyártott vasbeton elemek", "A gyártóüzem által meghatározott és rendelkezésre bocsátott tárolási mód szerint"],
              ],
            },
            bullets: [
              "Biztonsági követelmények (7 alapelv): 1. az áru ne sérüljön; 2. a különböző áruk ne keveredjenek össze; 3. a rakat feleljen meg az ERKE teherbírásának és méretének; 4. biztonságos rögzítés; 5. megfelelő, biztonságos csomagolóeszköz; 6. a nagyobb tömegű áru kerüljön alulra, a könnyebb felülre; 7. veszélyes árukat sem egymással, sem más áruval nem szabad összecsomagolni.",
            ],
          },
        ],
        quiz: [
          {
            id: "3312-02-q1",
            question:
              "Mekkora a biztonsági tényezője egy egyutas, illetve egy többutas Big-bag szövetkonténernek?",
            options: [
              "Egyutas: 1:5, többutas: 1:6",
              "Egyutas: 1:2, többutas: 1:3",
              "Egyutas: 1:4, többutas: 1:8",
              "Egyutas: 1:6, többutas: 1:10",
            ],
            correctIndex: 0,
            explanation:
              "Az egyutas Big-bag biztonsági tényezője 1:5, a többutasé 1:6, azaz egy 1 tonnás zsáknak bevizsgáláskor 5, illetve 6 tonna terhelést kell elviselnie.",
          },
          {
            id: "3312-02-q2",
            question:
              "Mekkora a szabványos konténerek minimális belső térfogata, és milyen tartományba esik a közepes szállítótartály?",
            options: [
              "Legalább 0,5 m³; közepes: 1–5 m³",
              "Legalább 3 m³; közepes: 5–15 m³",
              "Legalább 2 m³; közepes: 2–8 m³",
              "Legalább 1 m³; közepes: 3–10 m³",
            ],
            correctIndex: 3,
            explanation:
              "A konténerek legalább 1 m³ belső térfogatúak; csoportosításuk: kis (1–3 m³), közepes (3–10 m³) és nagy (>10 m³) szállítótartály.",
          },
          {
            id: "3312-02-q3",
            question:
              "Legfeljebb milyen magasan szabad tárolni a zsákos árukat és a vasgerendákat?",
            options: [
              "Zsákok: 1,8 m; vasgerendák: 1,5 m",
              "Zsákok: 1,6 m; vasgerendák: 1,0 m",
              "Zsákok: 1,2 m; vasgerendák: 1,2 m",
              "Zsákok: 2,0 m; vasgerendák: 1,5 m",
            ],
            correctIndex: 1,
            explanation:
              "A tananyag előírása szerint a zsákok tárolási magassága legfeljebb 1,6 m, a vasgerendáké legfeljebb 1,0 m (soronként alátétekkel).",
          },
          {
            id: "3312-02-q4",
            question:
              "Melyik egységrakomány-képzési biztonsági szabály HELYES?",
            options: [
              "A könnyebb árut kell alulra helyezni, hogy ne nyomja össze a csomagolást.",
              "A veszélyes árukat egymással össze szabad csomagolni, ha azonos a méretük.",
              "A nagyobb tömegű árut kell alulra helyezni, a könnyebbet fölé, és veszélyes áru nem csomagolható össze más áruval.",
              "Zsugorfóliázásnál minél nagyobb zsugorsapkát kell választani a nagyobb szorítóerő érdekében.",
            ],
            correctIndex: 2,
            explanation:
              "A stabilitás érdekében a nehezebb áru kerül alulra, a könnyebb felülre, veszélyes árut pedig sem egymással, sem más áruval nem szabad összecsomagolni.",
          },
        ],
      },
      {
        id: "3312-03",
        number: 3,
        title: "A gépkönyv és a gépnapló (emelőgépnapló) funkciója",
        subQuestions: [
          "Mutassa be a gépkönyv és a gépnapló funkcióját!",
        ],
        keyPoints: [
          "A gépkönyvet a gép kezelőjének át kell adni, mindig a targonca mellett kell tartani, és a kezelő köteles az előírásait elsajátítani és betartani.",
          "A gépkönyv tartalmazza a műszaki adatokat, a kezelési útmutatót, a kezelőszervek és műszerek leírását, a napi ápolást, a karbantartási ütemtervet, a javítási tudnivalókat, az ajánlott folyadékokat, a különleges üzemeltetési feltételeket és az óvintézkedéseket.",
          "Az emelőgépnaplót naprakészen kell vezetni és a berendezésnél (gépnél) kell tartani; célja a gép műszaki állapotának és minden biztonságot érintő beavatkozásnak a dokumentálása.",
          "Bejegyzésre jogosultak: vizsgázott és megbízott gépkezelő, ellenőrzésre jogosult személyek (emelőgép-ügyintéző, gépvizsgáló), valamint szakszerviz / karbantartó.",
          "A műszak megkezdése előtti bejegyzés jognyilatkozat („műszakos vizsgálatot elvégeztem, a berendezés üzemképes”); biztonsági berendezés hibája esetén „berendezés üzemképtelen” minősítést kell beírni.",
          "Hibás biztonsági berendezéssel a targoncát üzemeltetni TILOS; csak szakszerelői javítás és a javítás naplóba történő rögzítése után szabad újra üzembe helyezni.",
        ],
        sections: [
          {
            heading: "A gépkönyv funkciója, követelményei és tartalma",
            paragraphs: [
              "A gépkönyv a targonca szakszerű és biztonságos üzemeltetésének alapdokumentuma. A gépkönyvet át kell adni a gép kezelőjének, akinek kötelessége elsajátítani a szakszerű használathoz szükséges tudnivalókat és betartani a leírt előírásokat. A gépkönyvet mindig a targonca mellett kell tartani, hogy bármikor elérhető legyen.",
            ],
            bullets: [
              "A targonca műszaki adatai.",
              "A kezelési útmutató, valamint a kezelőszervek, műszerek és visszajelzők használata.",
              "A napi szintű ápolás és ellenőrzés feladatai.",
              "A javítással és karbantartással kapcsolatos tudnivalók, valamint a karbantartás ütemterve.",
              "Az ajánlott üzemanyagok és egyéb üzemi folyadékok típusa, tulajdonságai és csereperiódusa.",
              "A különleges üzemeltetés feltételei és a biztonsági óvintézkedések.",
            ],
          },
          {
            heading: "Az emelőgépnapló (gépnapló) funkciója és szerkezete",
            paragraphs: [
              "Az emelőgépnaplót a gépkezelőnek naprakészen kell vezetnie, és a berendezésnél (gépnél) kell elhelyeznie. Funkciója, hogy szakszerű vezetés mellett pontos tájékoztatást adjon az emelőgép aktuális állapotáról és minden biztonságot érintő beavatkozásról.",
            ],
            bullets: [
              "Kötelező tartalmi elemei: a gép azonosító adatai (üzemeltető, típus, gyári szám stb.), a műszakos vizsgálatok (műszakkezdés, átadás-átvétel, műszak vége), a javítások és az egyéb ellenőrző felülvizsgálatok adatai (vizsgáló, vezető, ellenőrző, javító személy).",
              "Az emelőgépnapló tipikus táblázatos oszlopai: Dátum és műszak | Esemény | Az emelőgép-vezető aláírása | A bejegyzést tudomásul vette (kelt, aláírás).",
            ],
          },
          {
            heading: "Bejegyzések rendje és a jogosultak köre",
            bullets: [
              "Dátum szerint minden olyan információt rögzíteni kell, amely a gép működése szempontjából fontos.",
              "Minden munka megkezdése előtt (helyi előírás alapján a műszak végén is) a gépkezelő köteles bejegyezni az üzemeltetés előtti műszakos vizsgálat tényét, valamint az ellenőrzéskor észlelt rendellenességeket és hibákat; ezt a felelős vezető aláírásával tudomásul veszi.",
              "Hiba kijavítását követően az üzemeltetőnek vagy a karbantartónak be kell jegyeznie, hogy a targonca üzemképes és további munkavégzésre alkalmas.",
              "Bejegyzésre jogosultak köre: 1. vizsgázott, a gép kezelésével megbízott gépkezelő; 2. ellenőrzésre jogosult személyek, emelőgép-ügyintéző, gépvizsgálatot végző személy; 3. szakszerviz, karbantartó.",
            ],
          },
          {
            heading: "Műszakos vizsgálat és hibák dokumentálása",
            paragraphs: [
              "A gépnaplót mindig a műszak megkezdése előtt kell kitölteni. Rögzíteni kell a dátumot (esetleg a műszakot), az üzemóra-állást, a műszakos vizsgálat eredményét (műszakkezdés, átadás-átvétel, műszak vége), az esetleges hibákat és az ellenőrző személy aláírását. A bejegyzés a gépkezelő részéről jognyilatkozatnak minősül.",
            ],
            bullets: [
              "Hibátlan gép esetén a beírás: „műszakos vizsgálatot elvégeztem, a berendezés üzemképes.”",
              "Ha a műszakos vizsgálat során biztonsági berendezésben hibát észlel a kezelő, bejegyzi a hibát, és a gép minősítése: „berendezés üzemképtelen”.",
              "Hibás biztonsági berendezésekkel a targoncát üzemeltetni TILOS! A gépet szakszerelővel meg kell javíttatni, a javítás tényét pedig rögzíteni kell az emelőgépnaplóban – a berendezést csak ezután szabad újra üzemeltetni.",
            ],
          },
        ],
        quiz: [
          {
            id: "3312-03-q1",
            question: "Hol kell tartani a gépkönyvet és az emelőgépnaplót?",
            options: [
              "Mindkettőt a központi irattárban, elzárva.",
              "A gépkönyvet a műhelyfőnöknél, a gépnaplót a portán.",
              "A gépkönyvet a targonca mellett, az emelőgépnaplót pedig a berendezésnél (gépnél) kell tartani.",
              "Csak a gépnaplót kell a gépnél tartani, a gépkönyvet a beszerzési osztály őrzi.",
            ],
            correctIndex: 2,
            explanation:
              "A gépkönyvet mindig a targonca mellett, az emelőgépnaplót pedig naprakészen vezetve a berendezésnél (gépnél) kell elhelyezni.",
          },
          {
            id: "3312-03-q2",
            question:
              "Mit kell beírnia a gépkezelőnek az emelőgépnaplóba, ha a műszakos vizsgálat során valamely biztonsági berendezésben hibát észlel?",
            options: [
              "Bejegyzi a hibát, a minősítés „berendezés üzemképtelen”, és a gépet üzemeltetni tilos.",
              "Csak szóban jelenti a műszakvezetőnek, és csökkentett sebességgel folytatja a munkát.",
              "Beírja, hogy „feltételesen üzemképes”, és a műszak végén jelzi a karbantartónak.",
              "Nem tehet bejegyzést, mert hibát kizárólag a szakszerviz írhat a naplóba.",
            ],
            correctIndex: 0,
            explanation:
              "Biztonsági berendezés hibája esetén a hibát be kell jegyezni „berendezés üzemképtelen” minősítéssel; a gépet üzemeltetni tilos a szakszerelői javítás és annak naplózása előtt.",
          },
          {
            id: "3312-03-q3",
            question: "Ki NEM tartozik az emelőgépnaplóba bejegyzésre jogosultak körébe?",
            options: [
              "A vizsgázott, a gép kezelésével megbízott gépkezelő",
              "Az emelőgép-ügyintéző és a gépvizsgálatot végző személy",
              "A szakszerviz, illetve a karbantartó",
              "A raktárban árut átvevő, gépkezelői vizsgával nem rendelkező fuvarozó",
            ],
            correctIndex: 3,
            explanation:
              "Bejegyzésre csak a vizsgázott és megbízott gépkezelő, az ellenőrzésre jogosult személyek (emelőgép-ügyintéző, gépvizsgáló), valamint a szakszerviz/karbantartó jogosult.",
          },
          {
            id: "3312-03-q4",
            question: "Melyik adatot tartalmazza a gépkönyv?",
            options: [
              "A napi műszakos vizsgálatok aláírt bejegyzéseit.",
              "A targonca műszaki adatait, kezelési útmutatóját, karbantartási ütemtervét és az ajánlott folyadékokat.",
              "A gépkezelők bér- és jelenléti ívét.",
              "Kizárólag a targonca beszerzési számláját és jótállási jegyét.",
            ],
            correctIndex: 1,
            explanation:
              "A gépkönyv a targonca műszaki adatait, kezelési útmutatóját, kezelőszerveit, napi ápolását, karbantartási ütemtervét, ajánlott folyadékait és óvintézkedéseit tartalmazza.",
          },
        ],
      },
      {
        id: "3312-04",
        number: 4,
        title: "A gyalogkíséretű targonca kezelőszervei, felépítésük és működésük",
        subQuestions: [
          "Mutassa be a gyalogkíséretű targonca kezelőszerveit!",
          "Beszéljen a felépítésükről, működésükről!",
        ],
        keyPoints: [
          "A gyalogkíséretű targonca kis területen jól manőverezhető, emelési magassága jellemzően 3–5,5 m; minden használat előtt ellenőrizni kell a fékeket, futóművet, villát, vezérlést, hidraulikát és biztonsági berendezéseket.",
          "A vezetőegység 9 fő eleme: fogantyú, rakodókarok leengedése, rakodókarok felemelése, kürt, menetkapcsoló, ütközésvédelmi biztonsági berendezés, kijelző, vészleállító kapcsoló és kulcsos kapcsoló vagy digikód.",
          "Haladáshoz az indítókulcs elfordítása után a kormánykart a középső (3-as) vezetési zónába kell dönteni; a kétoldali menetkapcsoló felső részével előre-, alsó részével hátramenet vezérelhető, felengedéskor elektromosan fékez.",
          "Három hajtásprogram választható: Nyúl (100% max. teljesítmény), Blue-Q (70% haladás, 90% emelés/leengedés – akkumulátorkímélő) és Teknős (max. 6 km/h és jelentősen csökkentett emelési sebesség).",
          "Az akkumulátortöltöttség-kijelző 10 sávos; 0%-nál (valójában max. 80%-os kisütésnél, akkuvédelemből) az utolsó sáv villog és az emelőfunkció le van tiltva; fékhiba, STOP és T° túlhevülés riasztásnál meg kell állni.",
          "A digikód opcióval PIN-kóddal (alapértelmezett *12345#) kapcsolható be, a # gomb 3 másodperces nyomásával kapcsolható ki, és alapértelmezett 600 mp (10–3000 mp között állítható) automatikus kikapcsolás is programozható.",
        ],
        sections: [
          {
            heading: "A gyalogkíséretű targonca jellemzői és használat előtti ellenőrzése",
            paragraphs: [
              "A gyalogkíséretű targonca legnagyobb előnye a fordulékonyság és a jó kezelhetőség, ezért különösen alkalmas nyitott paletták és speciális konténerek kis alapterületű mozgatására, áruházi árufeltöltésre. Emelési magassága általában 3 métertől 5,5 méterig terjed. Típusát jellemzően a haladómű motorja, az emelési magasság, a kormányzás típusa, a vezérlőkar típusa, a műszak-üzemidő és a pedálelrendezés határozza meg.",
              "A rendszeres időszakos felülvizsgálat mellett minden használat előtt ellenőrizni kell a fékeket, a futóművet, a villaszerkezetet, a vezérlőelemeket, a hidraulikát, a figyelmeztető és egyéb biztonsági berendezéseket. Csak stabil vagy megfelelően rögzített terhet szabad emelni, ügyelve a súlymegoszlásra és a környezetre: a targonca közelében idegenek nem tartózkodhatnak, és embereket tilos a villán megemelni.",
            ],
            bullets: [
              "Átállítás gyalogkíséretű üzemmódra (pl. STILL EXH-SF 20: 2000 kg, EXH-SF 25: 2500 kg akkumulátoros gépnél): 1. emelje fel a platót; 2. a kioldófül megnyomásával oldja ki az oldalvédőket; 3. hajtsa le az oldalvédőket; 4. döntse a kormánykart vezetési tartományba.",
            ],
          },
          {
            heading: "A vezetőegység és a kezelőszervek felépítése",
            bullets: [
              "1. Fogantyú – a kormánykar biztonságos megfogására és irányítására.",
              "2. Rakodókarok leengedése gomb – a villák / rakodókarok süllyesztéséhez.",
              "3. Rakodókarok felemelése gomb – a villák / rakodókarok emeléséhez.",
              "4. Kürt – hangjelzés adása veszélyhelyzetben és beláthatatlan szakaszokon.",
              "5. Menetkapcsoló – kétoldalt, hüvelykujjal működtethető pillangókapcsoló a haladási irány és a sebesség fokozatmentes szabályozására.",
              "6. Ütközésvédelmi biztonsági berendezés (hasvédelmi kapcsoló) – a kormánykar végén, a kezelő beszorulásának megakadályozására.",
              "7. Kijelző – üzemállapot, töltöttség, üzemóra, menetprogram és hibakódok megjelenítésére.",
              "8. Vészleállító kapcsoló – veszély esetén a targonca áramellátásának azonnali megszakítására.",
              "9. Kulcsos kapcsoló vagy digikód – a targonca jogosulatlan használat elleni védelmére és be-/kikapcsolására.",
            ],
          },
          {
            heading: "Vezetés, menetirányváltás, fékezés és rakodókar-vezérlés",
            bullets: [
              "Elindulás és előremenet: fordítsa el az indítókulcsot (vagy üsse be a PIN-kódot), engedje le a kormánykart a középső (3-as) vezetési zónába (a felső 1-es és az alsó 2-es tartomány fékzóna), majd hüvelykujjal nyomja meg a menetkapcsoló felső részét. A sebesség a kapcsoló elmozdításával arányosan nő.",
              "Hátramenet: hüvelykujjal nyomja meg a menetkapcsoló alsó részét; a sebesség a benyomás mértékével növekszik.",
              "Elektromos fékezés: a menetkapcsoló felengedésekor a targonca elektromosan lefékez.",
              "Menetirányváltás: engedje fel a menetirány-kapcsolót, majd a kívánt sebesség eléréséig folyamatosan működtesse a kart az ellenkező irányba.",
              "Rakodókarok vezérlése: a külön emelő szabályozógombbal felemelhetők, a leengedő szabályozógombbal lesüllyeszthetők a rakodókarok.",
            ],
          },
          {
            heading: "Vezetési (hajtás) programok",
            table: {
              headers: ["Hajtásprogram", "Haladási sebesség", "Emelési / leengedési sebesség", "Alkalmazási cél"],
              rows: [
                [
                  "Nyúl mód",
                  "100% (maximális)",
                  "100% (maximális)",
                  "Legnagyobb teljesítmény igénye esetén.",
                ],
                [
                  "Blue-Q mód",
                  "Max. sebesség 70%-a",
                  "Max. sebesség 90%-a",
                  "Energiatakarékos üzem, az akkumulátor kímélése.",
                ],
                [
                  "Teknős mód",
                  "6 km/h-ra csökkentve",
                  "Jelentősen csökkentve",
                  "Szűk helyen történő, precíz és óvatos manőverezéshez.",
                ],
              ],
            },
          },
          {
            heading: "Kijelző- és kezelőegység, akkumulátortöltöttség és riasztások",
            paragraphs: [
              "A multifunkciós kijelző 13 eleme: 1. gépkezelői jelenlét jelzőlámpa, 2. akkumulátor jelzőfény, 3. hőmérséklet jelzőfény, 4. beállítások jelzőfénye, 5. figyelmeztető jelzőfény, 6. menetprogram jelzőfénye, 7. aktivitást jelző fény, 8. hibakód menü, 9. beállítások menü, 10. targoncaállapot menü, 11. üzemidő-kijelző, 12. akkumulátortöltöttség-kijelző, 13. dátum- és időkijelző.",
            ],
            table: {
              headers: ["Jelzés / elem", "Jelentése és működése", "Teendő / megjegyzés"],
              rows: [
                [
                  "Akkumulátortöltöttség (10 sáv)",
                  "91–100%: 10 sáv; 1–10%: 1 sáv; 0%: 1 villogó sáv.",
                  "0%-nál az emelőfunkció letiltott; akkuvédelemből a 0% max. 80%-os kisütést jelez.",
                ],
                [
                  "Szervizriasztás (piros)",
                  "Villogás: <50 üzemóra a szervizig; folyamatos: lejárt a szervizdátum.",
                  "Szervizelés ütemezése / elvégzése szükséges.",
                ],
                [
                  "Piros és zöld jelzőfény",
                  "Piros: alapállapot vagy riasztás. Zöld: kikapcsolva leállítva, bekapcsolva jár a targonca.",
                  "Üzemállapot gyors ellenőrzése.",
                ],
                [
                  "Hibakód (pl. E3 294)",
                  "Konkrét hibakód kijelzése.",
                  "A szerviz munkatársait segíti a hibaelhárításban.",
                ],
                [
                  "Fékhiba / légrés és STOP riasztás (piros)",
                  "Fék kopása (légrés) vagy egyéb súlyos hiba.",
                  "A targoncát NE működtesse / NE használja!",
                ],
                [
                  "Óraszámláló",
                  "A gép üzemóráit és tizedóráit méri (szabályozó használatakor indul, tizedesjel villog).",
                  "Tápellátás megszűnésekor a memória megőrzi az értéket.",
                ],
                [
                  "T° riasztás (piros) és Teknős szimbólum",
                  "T° folyamatos világítás: vezérlőmodul túlhevült, gép leállt. Teknős: alacsony sebesség.",
                  "Túlhevülésnél várjon néhány percet a folytatás előtt.",
                ],
              ],
            },
          },
          {
            heading: "Digikód (opció) működése és LED-jelzései",
            bullets: [
              "Öt állapotjelzés: 1. bekapcsolás (működési mód – zöld folyamatos), 2. kikapcsolás és várakozás (zöld villog), 3. programozási mód aktív (piros és zöld folyamatos), 4. kulcshiba vagy hibás kód (piros villog), 5. automatikus kikapcsolás késleltetése (5 mp-cel kikapcsolás előtt piros és zöld is villog).",
              "Használat: bekapcsolás az alapértelmezett * 1 2 3 4 5 # PIN-kóddal; kikapcsolás a # gomb 3 másodpercig tartó nyomva tartásával.",
              "Programozás (csak kikapcsolt állapotban, az alapértelmezett 00000000 adminisztrátorkóddal): 10 gépkezelői kód (0–9) hozzárendelése/törlése, adminkód módosítása, valamint az automatikus kikapcsolás aktiválása/inaktiválása (alapértelmezett késleltetés 600 mp / 10 perc; beállítható 10 és 3000 mp között).",
            ],
          },
        ],
        quiz: [
          {
            id: "3312-04-q1",
            question:
              "Hogyan csökkenti a targonca teljesítményét a Blue-Q vezetési program?",
            options: [
              "A haladási sebességet 6 km/h-ra, az emelést pedig leállítja.",
              "A haladási sebességet 50%-ra, az emelési sebességet 50%-ra korlátozza.",
              "Nem változtat a sebességen, csak kikapcsolja a kürtöt és a kijelzőt.",
              "A haladási sebességet a maximum 70%-ára, a villák emelési és leengedési sebességét a maximum 90%-ára csökkenti.",
            ],
            correctIndex: 3,
            explanation:
              "A Blue-Q mód az akkumulátor kímélése érdekében a haladási sebességet a max. 70%-ára, a villák emelési/leengedési sebességét pedig a max. 90%-ára csökkenti.",
          },
          {
            id: "3312-04-q2",
            question:
              "Mi történik, amikor az akkumulátortöltöttség-kijelző 0%-ot (1 villogó sávot) mutat?",
            options: [
              "A targonca azonnal leblokkolja a kormányzást, de tovább emelhet.",
              "Az emelőfunkció nem engedélyezett, és a 0% jelzés az akkumulátor védelme érdekében max. 80%-os kisütésre utal.",
              "A targonca automatikusan Nyúl módba vált, hogy mielőbb a töltőhöz érjen.",
              "Csak a piros szervizriasztás kapcsol be, minden funkció változatlanul használható.",
            ],
            correctIndex: 1,
            explanation:
              "0%-nál 1 sáv villog, az emelőfunkció letiltásra kerül, és az akkumulátor védelme érdekében ez legfeljebb 80%-os valós kisütést jelent.",
          },
          {
            id: "3312-04-q3",
            question:
              "Mi történik haladás közben, ha a gépkezelő felengedi a menetkapcsolót?",
            options: [
              "A targonca elektromosan lefékez.",
              "A targonca szabadon gurul tovább, amíg meg nem nyomják a vészleállítót.",
              "A targonca azonnal hátramenetbe kapcsol.",
              "A rakodókarok automatikusan lesüllyednek.",
            ],
            correctIndex: 0,
            explanation:
              "A menetkapcsoló felengedésekor mind előre-, mind hátramenetben a targonca elektromosan lefékez.",
          },
          {
            id: "3312-04-q4",
            question:
              "Mit jelez a piros szervizriasztás villogása, illetve folyamatos világítása?",
            options: [
              "Villogás: túlhevült a motor; folyamatos: lemerült az akkumulátor.",
              "Villogás: Teknős mód aktív; folyamatos: Nyúl mód aktív.",
              "Villogás: kevesebb mint 50 üzemóra van hátra a következő szervizig; folyamatos: lejárt a szervizelés dátuma.",
              "Villogás: hibás PIN-kód; folyamatos: programozási mód.",
            ],
            correctIndex: 2,
            explanation:
              "A piros szervizriasztás villogása azt jelzi, hogy 50 üzemóránál kevesebb van a következő szervizig, folyamatos világítása pedig a szervizelés esedékességének lejártát mutatja.",
          },
        ],
      },
      {
        id: "3312-05",
        number: 5,
        title: "A gyalogkíséretű targonca szerkezeti elemei",
        subQuestions: [
          "Mutassa be a gyalogkíséretű targonca szerkezeti elemeit!",
        ],
        keyPoints: [
          "A gép 9 fő külső része: vészleállító kapcsoló, kulcsos kapcsoló/digikód, kijelző, stabilizátorok, hajtókerék, platform, stabilizáló kerék, rakodókarok (teheremeléshez) és teherkerekek/futókerekek.",
          "A műszaki munkatér 7 fő egysége: szivattyúegység, hajtómotor, szivattyúegység-tartály, szervostabilizátorok tartálya, stabilizátorok, kürt és ES30-24 kormányegység.",
          "Különleges szerkezeti megoldások: kombinált kormány (lehajtva növeli a biztonsági távolságot a gép és a kezelő között) és beépített kompresszoros rezgéscsillapító plató (+ / – gombokkal a kezelő súlyához állítható gumiharangokkal).",
          "Négy emelőoszlop-típus: egyirányú, teleszkópos (a villa emelési sebessége 2× a belső oszlopé), magas-alacsony (központi henger h2' szabad emelés, majd oldalsó hengerek h3-ig) és három részre csukható / háromirányú.",
          "A hidraulikus emelőberendezés 8 elvi eleme: 1. szivattyú, 2. nyomócső, 3. kapcsolószelep, 4. munkahenger, 5. visszafolyócső, 6. olajszűrő, 7. olajtartály, 8. légszűrő.",
          "További fontos szerkezeti elemek: fék, szivattyúmotor, hajtómotor, vezérlőbiztosíték, akkumulátor és elektromos/hidraulikus csatlakozások.",
        ],
        sections: [
          {
            heading: "A targonca külső felépítése és fő részei",
            paragraphs: [
              "A korszerű akkumulátoros gyalogkíséretű (és gyalogkíséretű üzemmódban is használható platformos, pl. STILL EXH-SF 20/25) targoncák kompakt szerkezetűek, 3–5,5 m-es emelési tartománnyal (oszlopos kivitelben) és akkumulátoros meghajtással rendelkeznek.",
            ],
            bullets: [
              "1. Vészleállító kapcsoló – az áramellátás azonnali megszakításához.",
              "2. Kulcsos kapcsoló vagy digikód – az indítás engedélyezéséhez.",
              "3. Kijelző – a gép állapotának és töltöttségének nyomon követésére.",
              "4. Stabilizátorok – a gép oldalirányú stabilitásának növelésére.",
              "5. Hajtókerék – a hajtómotor nyomatékának átadására és a kormányzásra.",
              "6. Platform (plató) – lehajtható kivitelben a kezelő szállítására, felhajtva gyalogkíséretű üzemhez.",
              "7. Stabilizáló kerék – alátámasztás és stabil haladás biztosítása.",
              "8. Rakodókarok (villák) – a teher (pl. raklap, raklapok) felvételére és felemelésére.",
              "9. Teherkerekek vagy futókerekek – a rakodókarok végén a teher súlyának viselésére.",
            ],
          },
          {
            heading: "A műszaki munkatér és a további szerkezeti elemek",
            bullets: [
              "Műszaki munkatér fő elemei: 1. szivattyúegység, 2. hajtómotor, 3. szivattyúegység-tartály, 4. szervostabilizátorok tartálya, 5. stabilizátorok, 6. kürt, 7. ES30-24 kormányegység.",
              "További alapvető szerkezeti elemek: fék, szivattyúmotor, hajtómotor, vezérlőbiztosíték, akkumulátor és a csatlakozások.",
            ],
          },
          {
            heading: "Kombinált kormány és beépített kompresszoros rezgéscsillapító plató",
            bullets: [
              "Kombinált kormány: biztonsági célja, hogy növelje a targonca és a kezelő közötti távolságot. Lehajtásához meg kell húzni a kormányon lévő zárat, majd maga felé húzni a kormánykart – a kezelőszervek ugyanúgy működnek, mint standard állásban. Felhajtásához egyszerűen felfelé kell tolni a kormánykart (standard beállítás).",
              "Beépített kompresszor opció: automatikusan nyomás alá helyezi a rezgéscsillapító plató gumiharangjait, csökkentve a vezetés közben fellépő vibrációt. A csillapítás a gépkezelő testsúlyához igazítható a műszerfalon lévő + (növelés) és – (csökkentés) gombokkal.",
            ],
          },
          {
            heading: "Az emelőoszlopok típusai és működésük",
            table: {
              headers: ["Emelőoszlop típusa", "Működési elv", "Fő jellemző"],
              rows: [
                [
                  "Egyirányú",
                  "Az „emelés” gomb megnyomásakor a központi henger egy lánc segítségével h3 magasságba emeli az emelővillát.",
                  "Egyszerű felépítés, alacsonyabb emelési tartomány.",
                ],
                [
                  "Teleszkópos",
                  "Az oldalirányú hengerek megemelik a belső oszlopot, amely láncokkal vezérli az emelővillát h3 magasságig.",
                  "A villa emelési sebessége kétszer akkora, mint a belső oszlopé.",
                ],
                [
                  "Magas-alacsony",
                  "Előbb a központi henger emeli a villát a belső oszlop tetejére (h2'), majd az oldalirányú hengerek a belső oszlopot is felemelik h3-ig.",
                  "Kétlépcsős emelés, kedvező szabad emelési tartománnyal.",
                ],
                [
                  "Három részre csukható (háromirányú)",
                  "Működése megegyezik a magas-alacsony oszlopéval, három egymásba csúszó taggal.",
                  "Ugyanakkora építési oszlopmagasságnál nagyobb emelési magasságot ad.",
                ],
              ],
            },
          },
          {
            heading: "A hidraulikarendszer felépítése és elvi vázlata",
            paragraphs: [
              "A hidraulikarendszer fő részei a szivattyúegység, a hengereket összekötő csövek, tömlők és csatlakozások, maguk a munkahengerek, a tömlők rögzítői, valamint a műszaki munkatéren lévő külső tömlők és csövek.",
            ],
            bullets: [
              "A hidraulikus emelőberendezés működésének 8 elvi eleme: 1. szivattyú; 2. nyomócső; 3. kapcsolószelep; 4. munkahenger; 5. visszafolyócső; 6. olajszűrő; 7. olajtartály; 8. légszűrő.",
            ],
          },
        ],
        quiz: [
          {
            id: "3312-05-q1",
            question: "Mi a kombinált kormány elsődleges rendeltetése?",
            options: [
              "Lehajtva növeli a targonca és a kezelő közötti biztonsági távolságot.",
              "Megduplázza a targonca maximális haladási sebességét.",
              "Lehetővé teszi a hidraulikaolaj leeresztését.",
              "Kikapcsolja az ütközésvédelmi biztonsági berendezést.",
            ],
            correctIndex: 0,
            explanation:
              "A kombinált kormány lehajtásával (a zár meghúzása és a kar lehúzása után) a kezelő nagyobb biztonsági távolságból, a standardhoz hasonlóan irányíthatja a targoncát.",
          },
          {
            id: "3312-05-q2",
            question:
              "Melyik emelőoszlop-típusra jellemző, hogy a villa emelési sebessége kétszer akkora, mint a belső oszlopé?",
            options: [
              "Egyirányú emelőoszlop",
              "Csak a magas-alacsony oszlop első lépcsője",
              "Teleszkópos emelőoszlop",
              "Egyikre sem, a sebességek mindig azonosak",
            ],
            correctIndex: 2,
            explanation:
              "A teleszkópos emelőoszlopnál az oldalirányú hengerek a belső oszlopot emelik, amely láncok révén mozgatja a villát, így a villa emelési sebessége kétszerese a belső oszlopénak.",
          },
          {
            id: "3312-05-q3",
            question:
              "Melyik sor tartalmazza HELYESEN a hidraulikus emelőberendezés elvi vázlatának elemeit?",
            options: [
              "Karburátor, gyújtógyertya, nyomócső, kipufogódob, munkahenger",
              "Szivattyú, nyomócső, kapcsolószelep, munkahenger, visszafolyócső, olajszűrő, olajtartály, légszűrő",
              "Akkumulátor, légszűrő, sebességváltó, differenciálmű, olajszűrő",
              "Szivattyú, vezérlőbiztosíték, kürt, gumiharang, nyomócső",
            ],
            correctIndex: 1,
            explanation:
              "A hidraulikus emelőberendezés 8 elvi eleme: 1. szivattyú, 2. nyomócső, 3. kapcsolószelep, 4. munkahenger, 5. visszafolyócső, 6. olajszűrő, 7. olajtartály, 8. légszűrő.",
          },
          {
            id: "3312-05-q4",
            question:
              "Mire szolgál a beépített kompresszor opció a platformos/gyalogkíséretű targoncán?",
            options: [
              "A tömör teherkerekek felfújására.",
              "A raklapok légpárnás megemelésére.",
              "Az akkumulátor hűtésére töltés közben.",
              "A rezgéscsillapító plató gumiharangjainak nyomás alá helyezésére, a kezelő súlyához állítva (+ / – gombokkal).",
            ],
            correctIndex: 3,
            explanation:
              "A beépített kompresszor a rezgéscsillapító plató gumiharangjait helyezi nyomás alá, és a + / – gombokkal a kezelő testsúlyához állítható a vibráció csökkentésére.",
          },
        ],
      },
      {
        id: "3312-06",
        number: 6,
        title: "A munkagépek javításának és karbantartásának szabályai",
        subQuestions: [
          "Beszéljen a munkagépek javításának és karbantartásának szabályairól!",
        ],
        keyPoints: [
          "A karbantartás célja a munkagép fő funkciójának megtartása; részei a kezelés/gondozás, a vizsgálat és a helyreállítás/javítás (ideértve a tervszerű megelőző karbantartást és a nagyjavítást is).",
          "A tervszerű megelőző karbantartás (TMK) csökkenti az üzemzavarokat és tervezhetővé teszi az erőforrásokat, viszont magasabb költséggel, nagy raktárkészlettel és alkatrészek korai cseréjével jár.",
          "Ha a munkagépet 1 hónapnál hosszabb időre állítják le: teljes nagynyomású mosás, napi kenés + fémfelületek olajozása, akkumulátor-leválasztó KI állásba, fagyálló 90 naponkénti hidrométeres ellenőrzése, és a motor havi egyszeri beindítása.",
          "Az általános karbantartási ciklusok (1000 üzemóra/év, 3000 üzemóra/2 év) mellett szigorú biztonsági szabályok vonatkoznak a hidraulikus, elektromos és biztonsági rendszerekre, valamint az emelésre és felbakolásra.",
          "A karbantartónak 6 fő kötelezettsége van: eredeti/egyenértékű biztonsági állapot fenntartása (vitában emelőgép-szakértő dönt), rejtett hibák azonnali írásbeli jelzése, biztonságos munkahely, naplóbejegyzés/tanúsítás, műbizonylatok átadása és 5 kötelező adat bizonylatolása.",
          "Javítást csak szakszerviz vagy hatósági engedéllyel rendelkező műhely, előírt szakképzettségű szakember végezhet, a 6 lépéses munkamenet betartásával (hibamegállapítástól a próbaüzemeltetésig).",
        ],
        sections: [
          {
            heading: "A karbantartás fogalma és a tervszerű megelőző karbantartás",
            paragraphs: [
              "A karbantartás célja a munkagép fő funkciójának megtartása, a zavartalan és biztonságos üzemeltetés biztosítása, valamint a folyamatos elhasználódás rendszeres helyreállítása. Részei: 1. kezelés, gondozás; 2. vizsgálat; 3. helyreállítás, javítás. Ide tartozik a tervszerű megelőző karbantartás (TMK) és a hosszabb időszakonként visszatérő nagyjavítás is.",
            ],
            bullets: [
              "A tervszerű megelőző karbantartás előnyei: a javítások könnyen tervezhetők és ütemezhetők (bár nem számol a gép termelésen kívüli idejével), egyenletes a karbantartás terheltsége, jól tervezhető az emberi és anyagi erőforrás, csökkennek az üzemzavarok és állásidők, nő a rendelkezésre állás.",
              "A tervszerű megelőző karbantartás hátrányai: magas karbantartási költségek (sokszor még működőképes alkatrészeket is cserélnek, rossz az elhasználódás-kihasználtság), nagy alkatrész-raktárkészlet és nagyobb karbantartói létszám szükséges, továbbá a nagyjavítások gyakran újabb meghibásodásokhoz vezetnek.",
            ],
          },
          {
            heading: "Állapotmegóvás és a munkagép 1 hónapnál hosszabb tárolása",
            table: {
              headers: ["Terület", "Előírt állapotmegóvási feladat (1 hónapnál hosszabb leállításkor)"],
              rows: [
                [
                  "Tisztítás",
                  "Az egész gépet nagy nyomású vízzel le kell mosni; ellenőrizni kell, nincsenek-e sérült, laza vagy hiányzó alkatrészek.",
                ],
                [
                  "Kenés",
                  "Összes napi kenési művelet elvégzése; az időjárásnak kitett fémfelületek (pl. hidraulikus dugattyúrudak), a vezérlőrudazat és a vezérlőhengerek (szabályozószelepek orsói) bevonása vékony könnyűolaj-réteggel.",
                ],
                [
                  "Akkumulátor",
                  "Az akkumulátor-leválasztó kapcsolót „KI” helyzetbe kell fordítani.",
                ],
                [
                  "Hűtőrendszer",
                  "A fagyálló szintjének ellenőrzése a gyűjtőtartályban; 90 naponként hidrométerrel ellenőrizni kell a fagyálló védőképességét, szükség szerint utántölteni.",
                ],
                [
                  "Hidraulikarendszer",
                  "Havonta egyszer be kell indítani a motort.",
                ],
              ],
            },
          },
          {
            heading: "Karbantartási előírások, ciklusok és ellenőrzési pontok",
            bullets: [
              "Biztonsági előírások karbantartáskor: hidraulikus és elektromos berendezésen végzett munkák, biztonsági berendezések ellenőrzése, értékek beállítása, szakszerű emelés és felbakolás, munkavégzés a targonca elejében.",
              "Általános karbantartási rendszer: megfelelő szakképzettség, kenési terv, karbantartási adattáblázat, üzemeltetési anyagok minősége és mennyisége, kopóalkatrészek rendelése; fő ciklusok: 1000 üzemóránként / évente, illetve 3000 üzemóra után / kétévente.",
              "A működőképesség megőrzése: csatlakozók, vezérlők, oszlopkar és görgősor kenése; akkumulátor, akkumulátorzár, biztosítékok, biztonsági öv, vezetőülés, kerekek és abroncsok, hajtótengely olajszintje, fékfolyadékszint és -érzékelő, hidraulikaolaj-szint és szivárgás, utánfutó-csatolás, illetve hűtőházi targonca speciális karbantartása.",
              "1000 órás / éves karbantartás kiemelt pontjai: kábelcsatlakozások, gáz- és fékpedál, fékfunkció és szivárgás, emelőhengerek és csatlakozók szivárgása, emelővillák (és fordított emelővilla), kétpedálos mechanizmus ellenőrzése.",
            ],
          },
          {
            heading: "Az emelőgép-karbantartó kötelezettségei",
            bullets: [
              "1. Eredeti (dokumentáció szerinti) vagy azzal egyenértékű biztonsági állapot fenntartása; vita esetén az egyenértékű biztonságot emelőgép-szakértő jogosult megítélni.",
              "2. A karbantartás, javítás vagy megbontás során felfedezett, biztonságos működést veszélyeztető rejtett hibákról az üzemeltető haladéktalan, írásbeli tájékoztatása.",
              "3. A munka biztonságos végzésére alkalmas karbantartási/javítási hely kijelölése vagy kijelöltetése.",
              "4. Az emelőgép dokumentációjába (emelőgépnapló, darukönyv) bejegyezni és tanúsítani a karbantartás, javítás, javítás utáni vizsgálat tényét, illetve szükség esetén a további működés letiltását vagy korlátozó feltételeit.",
              "5. Az üzemeltető részére átadni a folyamatosan felhasználható anyagok és részegységek (sodronykötél, acélszerkezeti anyagok, teherviselő kötőelemek) műbizonylatainak hiteles másolatait, valamint a karbantartási dokumentumokat.",
              "6. A karbantartás bizonylatolása az alábbi 5 adattal: elvégzett munkák, időpont, felhasznált anyagok, munkát végző(k) neve, ellenőrzést végző(k) neve.",
            ],
          },
          {
            heading: "A munkagépek javításának szabályai és menete",
            paragraphs: [
              "A munkagépek gépegységekre és alkatrészekre bonthatók. A gépelemek olyan szerkezeti egységek, amelyek különböző gépekben azok rendeltetésétől függetlenül azonos feladatot látnak el; a gépegységek pedig gépelemek nagyobb csoportjai (pl. motor, sebességváltó, szelep, tolózár), a határ a kettő között nem éles.",
            ],
            bullets: [
              "Személyi és tárgyi feltételek: javítás csak szakszervizben vagy hatósági engedéllyel rendelkező műhelyben történhet, és kizárólag az előírt szakképzettséggel rendelkező szakember végezheti.",
              "A javítás munkamenete (6 lépés): 1. a munkagép hibájának megállapítása; 2. a gépegység alkatrészekre bontása; 3. az alkatrész hibájának megállapítása; 4. a hibás alkatrész cseréje vagy felújítása; 5. a gépegység összeszerelése; 6. a munkagép próbaüzemeltetése.",
            ],
          },
        ],
        quiz: [
          {
            id: "3312-06-q1",
            question:
              "Milyen rendszerességgel kell ellenőrizni a hűtőfolyadék fagyálló képességét és beindítani a motort, ha a munkagépet 1 hónapnál hosszabb időre állítják le?",
            options: [
              "Fagyálló: 30 naponként; motorindítás: félévente.",
              "Fagyálló: évente egyszer; motorindítás: hetente kétszer.",
              "Leállított gépnél sem a fagyállót, sem a motort nem szabad érinteni.",
              "Fagyálló: 90 naponként hidrométerrel; motorindítás: havonta egyszer.",
            ],
            correctIndex: 3,
            explanation:
              "Egy hónapnál hosszabb tároláskor 90 naponként hidrométerrel kell ellenőrizni a hűtőfolyadék fagyálló védőképességét, a hidraulikarendszer miatt pedig havonta egyszer be kell indítani a motort.",
          },
          {
            id: "3312-06-q2",
            question:
              "Ki jogosult megítélni az egyenértékű biztonsági állapotot, ha vita merül fel az emelőgép karbantartása során?",
            options: [
              "A targonca gépkezelője",
              "A raktárvezető",
              "Emelőgép-szakértő",
              "A beszerzési ügyintéző",
            ],
            correctIndex: 2,
            explanation:
              "Az emelőgép karbantartója köteles fenntartani az eredeti vagy azzal egyenértékű biztonsági állapotot; vita esetén az egyenértékű biztonság megítélésére emelőgép-szakértő jogosult.",
          },
          {
            id: "3312-06-q3",
            question: "Hol és ki végezheti a munkagépek javítását?",
            options: [
              "Kizárólag szakszervizben vagy erre hatósági engedéllyel rendelkező műhelyben, az előírt szakképzettségű szakember.",
              "Bárhol a telephelyen, a gépkezelő önállóan.",
              "Bármelyik autószerelő műhelyben, képesítés nélkül is.",
              "Csak a gép gyártójának külföldi gyárában.",
            ],
            correctIndex: 0,
            explanation:
              "A javítás kizárólag szakszervizben vagy hatósági engedéllyel rendelkező műhelyben, az előírt szakképzettséggel rendelkező szakember által történhet.",
          },
          {
            id: "3312-06-q4",
            question:
              "Melyik állítás a tervszerű megelőző karbantartás (TMK) HÁTRÁNYA?",
            options: [
              "Csökkennek az üzemzavarok és az állásidők.",
              "Magasak a költségek, mert gyakran még jól működő alkatrészeket is cserélnek, és nagy raktárkészlet kell.",
              "Jól tervezhető az emberi és anyagi erőforrás.",
              "Egyenletesen terhelhető a karbantartó részleg.",
            ],
            correctIndex: 1,
            explanation:
              "A TMK hátrányai közé tartoznak a magas költségek (nem megfelelő elhasználódás-kihasználtság), a nagy raktárkészlet- és létszámigény, valamint hogy a nagyjavítások újabb hibákhoz vezethetnek.",
          },
        ],
      },
      {
        id: "3312-07",
        number: 7,
        title: "Egyéni és csoportos védőeszközök a targoncás munkavégzés során",
        subQuestions: [
          "Beszéljen a targoncával végzett munkavégzés során használt egyéni és csoportos védőeszközökről!",
          "Mit kell tennie ezekkel kapcsolatban?",
        ],
        keyPoints: [
          "Az egyéni védőeszköz (EVE) – ahol szükséges – a munkavégzés feltétele; hiányában a munka nem kezdhető meg, illetve a védőeszköz nélküli munkavégzést le kell állítani.",
          "A dolgozók ellátása, valamint a védőeszköz karbantartása és tisztítása a munkáltató kötelezettsége (nem hárítható át); a munkavállaló köteles azt rendeltetésszerűen használni és tisztán tartani.",
          "Az egyéni védőfelszerelésnek kihordási ideje nincs – amint elveszíti védőképességét vagy elhasználódik, cserélni kell.",
          "Az egyéni védőeszközök 8 fő csoportja: fej-, arc-, szem-, légzés-, hallásvédők, védőruházat, lábvédők és kézvédők (kesztyűk).",
          "A csoportos védőeszközök a hatósugarukon belül tartózkodó összes személy védelmét szolgálják (pl. korlátok, védőfalak, burkolatok).",
          "A targoncás munkakör veszélyes kategóriába tartozik: fő veszélyek az összeütközés, felborulás, műszaki hiba, emelés-süllyesztés, éles tárgyak, zaj/rezgés, fáradtság, sérült csomagolás, tankolás és rendhagyó működés.",
        ],
        sections: [
          {
            heading: "Az egyéni védőeszközök használatának szabályai és teendők",
            paragraphs: [
              "Az egyéni védőfelszerelés – ahol előírt – a munkavégzés elengedhetetlen feltétele. Ennek hiányában a munkát nem szabad megkezdeni, a védőeszköz nélkül folyó munkavégzést pedig haladéktalanul le kell állítani.",
            ],
            bullets: [
              "Munkáltatói kötelezettségek: a dolgozók egyéni védőfelszereléssel való ellátása a munkáltató feladata, ez nem hárítható át a munkavállalóra; a munkaadónak kell gondoskodnia a védőeszközök karbantartásáról és tisztításáról is.",
              "Munkavállalói (gépkezelői) kötelezettségek: a rendelkezésére bocsátott egyéni védőeszközt köteles rendeltetésszerűen használni, állapotára vigyázni és tisztításáról (tisztán tartásáról) gondoskodni.",
              "Kihordási idő: az egyéni védőfelszerelésnek nincs kihordási ideje (nem meghatározott hónapokra adják, hanem a védőképesség fennállásáig használható; elhasználódás, sérülés esetén azonnal cserélni kell).",
            ],
          },
          {
            heading: "Egyéni védőeszközök fajtái és védendő ártalmak",
            table: {
              headers: ["Védőeszköz csoport", "Jellemző eszközök", "Mi ellen nyújt védelmet?"],
              rows: [
                [
                  "Fejvédő eszközök",
                  "Munkavédelmi sisak, védősapka, kendő",
                  "Sisak: mechanikai sérülések ellen; sapka/kendő: szennyeződés, kisebb ütődések ellen, illetve kötelező forgó-mozgó alkatrészeknél a haj eltakarására.",
                ],
                [
                  "Arcvédő eszközök",
                  "Fejpántra vagy sisakra szerelt védőlemez",
                  "Mechanikai hatások, hő- és egyéb sugárzás, vegyi ártalmak ellen.",
                ],
                [
                  "Szemvédő eszközök",
                  "Védőszemüveg",
                  "Por, szemcsék, forgácsok okozta szemsérülések megelőzésére.",
                ],
                [
                  "Légzésvédő eszközök",
                  "Félálarc, kombinált félálarc, teljes álarc, friss és sűrített levegős készülék",
                  "Egészségre ártalmas részecskék (por, füst, köd), gázok és gőzök belégzése ellen, illetve friss levegő/oxigén biztosítására.",
                ],
                [
                  "Hallásvédő eszközök",
                  "Védősisak, védő fültok, zajvédő füldugó, zajvédő vatta",
                  "A gép és a munkakörnyezet káros zajterhelése ellen.",
                ],
                [
                  "Védőruházat",
                  "Speciális munkaruha / védőöltözet",
                  "Mechanikai hatások, megégés, hideg/meleg, nedvesség/átázás, maró anyagok (sav, lúg, olaj), elektrosztatikus feltöltődés, biológiai (fertőző) ártalmak ellen.",
                ],
                [
                  "Lábvédő eszközök",
                  "Szandál, félcipő, bakancs, csizma (orrmerevítős, csúszásgátlós, szigetelő gumitalpú)",
                  "Leeső tárgyak, rágördülés, megcsúszás és áramütés ellen.",
                ],
                [
                  "Kézvédelem",
                  "Különféle védőkesztyűk",
                  "Mechanikai sérülések, éles élek, szennyeződések, vegyi vagy hőhatások ellen.",
                ],
              ],
            },
          },
          {
            heading: "Csoportos védőeszközök",
            paragraphs: [
              "A csoportos védőeszközök nem csupán egyetlen dolgozót, hanem a védőeszköz vagy berendezés hatósugarán belül tartózkodó összes személyt védik. Ilyenek a védőkorlátok, a védőfalak és a mozgó részeket takaró burkolatok. Használatuknál ellenőrizni kell épségüket, és tilos azokat eltávolítani vagy hatástalanítani.",
            ],
          },
          {
            heading: "A targoncás munkakör veszélyei",
            paragraphs: [
              "A targoncavezetői munkakör a fokozott baleseti kockázat miatt veszélyes kategóriába tartozik. A védőeszközök kiválasztása és alkalmazása az alábbi jellemző veszélyek elhárítását szolgálja:",
            ],
            bullets: [
              "A targoncával történő közlekedésből adódó összeütközés veszélye.",
              "A gép nem megfelelő műszaki állapota, illetve stabilitásvesztés (felborulás).",
              "Mechanikai veszélyek (éles sarkok, élek, kiálló tárgyak) és a teher emelése, süllyesztése.",
              "A gépből eredő fizikai ártalmak (rezgés, zaj).",
              "A munkavállaló felkészületlensége, fáradékonysága.",
              "Az áru csomagolásának megsérülése.",
              "A targonca üzemanyaggal való feltöltése, illetve a gép rendhagyó működése (elektromos zárlat, gázszivárgás).",
            ],
          },
        ],
        quiz: [
          {
            id: "3312-07-q1",
            question: "Melyik állítás igaz az egyéni védőfelszerelés kihordási idejére és biztosítására?",
            options: [
              "Kihordási ideje kötelezően 12 hónap, és a dolgozó maga vásárolja meg.",
              "Kihordási ideje 24 hónap, amelyet a gépnaplóban kell vezetni.",
              "Az egyéni védőfelszerelésnek kihordási ideje nincs, és biztosítása a munkáltató kötelezettsége.",
              "Csak a csoportos védőeszközöket adja a munkáltató, az egyénit a munkavállaló szerzi be.",
            ],
            correctIndex: 2,
            explanation:
              "Az egyéni védőfelszerelésnek kihordási ideje nincs, és az ellátás a munkáltató át nem hárítható kötelezettsége.",
          },
          {
            id: "3312-07-q2",
            question: "Mi a különbség az egyéni és a csoportos védőeszköz között?",
            options: [
              "Az egyéni védőeszköz drágább, a csoportos olcsóbb.",
              "A csoportos védőeszközt csak kültéren, az egyénit csak beltéren használják.",
              "Csoportos védőeszköz a védőbakancs és a védőkesztyű.",
              "A csoportos védőeszköz a hatósugarán belül tartózkodó összes személyt védi (pl. korlát, védőfal, burkolat), az egyéni pedig az adott dolgozót.",
            ],
            correctIndex: 3,
            explanation:
              "A csoportos védőeszközök (korlátok, védőfalak, burkolatok) a hatósugarukon belül lévő valamennyi személy védelmét szolgálják.",
          },
          {
            id: "3312-07-q3",
            question: "Mit kell tenni, ha az előírt egyéni védőeszköz nem áll rendelkezésre?",
            options: [
              "Saját felelősségre megkezdhető a munka alacsony sebességgel.",
              "A munka nem kezdhető meg, illetve a védőeszköz nélküli munkavégzést le kell állítani.",
              "Elég a műszak végén pótolni a hiányzó felszerelést.",
              "Csak akkor kell megállni, ha a raktárvezető jelen van.",
            ],
            correctIndex: 1,
            explanation:
              "Az egyéni védőfelszerelés – ahol szükséges – a munkavégzés feltétele; hiányában a munka nem kezdhető meg, és a folyamatban lévő munkát le kell állítani.",
          },
          {
            id: "3312-07-q4",
            question:
              "Melyik védőeszköz kötelező ott, ahol forgó, mozgó alkatrészek miatt a hajat takarni kell?",
            options: [
              "Sapka vagy kendő",
              "Zajvédő füldugó",
              "Gumitalpú szandál",
              "Félálarc",
            ],
            correctIndex: 0,
            explanation:
              "A fejvédő eszközök szabálya szerint sapka vagy kendő viselése kötelező minden olyan helyen, ahol a forgó, mozgó alkatrészek miatt a hajat el kell takarni.",
          },
        ],
      },
      {
        id: "3312-08",
        number: 8,
        title: "A rakodólapok felhasználási lehetőségei és típusai",
        subQuestions: [
          "Mutassa be a rakodólapok felhasználásának lehetőségeit!",
          "Milyen rakodólapokat ismer?",
        ],
        keyPoints: [
          "A rakodólap terhelésre alkalmas rakfelületű, távtartókkal összekötött kétsíkfelületű vagy lábakon álló egysíkfelületű árualátét, amely rakodógépekkel könnyen mozgatható.",
          "Az emelővillás targoncával való kezelés miatt alakult ki a négy oldalról megközelíthető forma; a targoncák vízszintes és függőleges síkban egyaránt mozgatják.",
          "A legtöbb rakodólap EURO szabvány szerint készül: a sík EUR raklap mérete 800×1200 mm (magassággal 150×800×1200 mm), teherbírása 1500 kg, alapanyaga nyár, fenyő és préselt tuskó.",
          "Szabványos sík rakodólap-méretek: 800×1200 mm, 800×1000 mm, 1000×1000 mm és 600×800 mm; sík rakodólapon a ráhelyezett árut külön rögzíteni kell.",
          "Típusok felépítés szerint: sík rakodólap (leszerelhető tartozékokkal), oldalfalas (merev vagy összecsukható, fa/fém/drótháló), oszlopos, keretes, görgős, légpárnás, eldobható/egyutas, rakodóládák és különleges rakodólapok; anyag szerint: fa/préselt falemez, műanyag/préselt papír, vegyes.",
          "Leggyakoribb raklaptartozékok: támasztókar, támasztókeret, rakoncakészlet, sima keret. A rakodólapok kézi és gépi úton is megrakhatók, a szabályos rakodást a fuvarozó ellenőrzi, és a rakodás előtt rakomány-elhelyezési tervet kell készíteni.",
        ],
        sections: [
          {
            heading: "A rakodólap fogalma és felhasználási lehetőségei",
            paragraphs: [
              "A rakodólap terhelésre alkalmas rakfelületű, távtartókkal összekötött kétsíkfelületű vagy lábakon álló, egysíkfelületű árualátét, amely rakodógépekkel könnyen mozgatható. A legtöbb rakodólap EURO szabvány szerint készül.",
              "Legegyszerűbb kivitele a sík rakodólap, amelyen a ráhelyezett áruféleségeket külön rögzíteni kell (pl. fóliázással). Mivel a rakodólapokat jellemzően emelővillás targoncával mozgatják, kialakult a négy oldalról megközelíthető forma, amellyel vízszintes és függőleges síkban egyaránt gyorsan és biztonságosan végezhető az anyagmozgatás és a halmozás.",
            ],
          },
          {
            heading: "Az EUR rakodólap jellemzői és a szabványos sík méretek",
            table: {
              headers: ["Jellemző / szabványos sík méret", "Adat / megjegyzés"],
              rows: [
                ["EUR raklap mérete", "800×1200 mm (teljes méret: 150×800×1200 mm)"],
                ["EUR raklap teherbírása", "1500 kg"],
                ["EUR raklap anyaga (fafaj)", "Nyár, fenyő, préselt tuskó"],
                ["További szabványos sík rakodólap-méretek", "800×1000 mm, 1000×1000 mm, 600×800 mm"],
                ["Megközelíthetőség", "4 oldalról (emelővillás targoncához)"],
              ],
            },
          },
          {
            heading: "A rakodólapok típusai felépítés, kialakítás és anyag szerint",
            bullets: [
              "Felépítés szerint (fő kategóriák): 1. sík rakodólap (leszerelhető tartozékokkal); 2. oldalfalas rakodólap (merev vagy összecsukható kivitelben); 3. különleges rakodólap.",
              "Részletes kialakítás szerinti fajták: szabványos sík rakodólap, oszlopos rakodólap, keretes rakodólap, oldalfalas rakodólap (fa, fém, drótháló), görgős rakodólap, légpárnás rakodólap, eldobható (egyutas) rakodólap, rakodóládák.",
              "Anyaguk szerint: fa vagy préselt falemez; műanyag vagy préselt papír; vegyes anyagból készült rakodólapok.",
            ],
          },
          {
            heading: "Raklaptartozékok és a rakodás szabályai",
            bullets: [
              "Leggyakrabban használt raklaptartozékok: támasztókar, támasztókeret, rakoncakészlet és sima keret.",
              "Megrakás és ellenőrzés: a rakodólapok kézi és gépi úton is megrakhatók; a szabályos rakodást a fuvarozó ellenőrzi.",
              "Járműre rakodás: az egységrakományokat a gépjárművek rakfelületére rakodógépekkel, a rakodási szabályok betartásával kell elhelyezni; a rakodás megkezdése előtt rakomány-elhelyezési tervet kell készíteni.",
            ],
          },
        ],
        quiz: [
          {
            id: "3312-08-q1",
            question: "Melyek a szabványos EUR rakodólap fő műszaki adatai?",
            options: [
              "Méret: 800×1000 mm, teherbírás: 1000 kg, anyag: kizárólag acél",
              "Méret: 800×1200 mm (magassággal 150×800×1200 mm), teherbírás: 1500 kg, anyag: nyár, fenyő, préselt tuskó",
              "Méret: 1000×1000 mm, teherbírás: 2500 kg, anyag: tölgyfa",
              "Méret: 600×800 mm, teherbírás: 500 kg, anyag: préselt papír",
            ],
            correctIndex: 1,
            explanation:
              "A szabványos EUR sík rakodólap mérete 800×1200 mm (magassággal 150×800×1200 mm), teherbírása 1500 kg, alapanyaga nyár, fenyő és préselt tuskó.",
          },
          {
            id: "3312-08-q2",
            question: "Miért alakult ki a rakodólapok négy oldalról megközelíthető formája?",
            options: [
              "Mert emelővillás targoncával mozgatják őket.",
              "A kézi cipelés megkönnyítése miatt.",
              "Kizárólag a szellőzés biztosítása érdekében.",
              "Hogy bármelyik irányból összecsukhatók legyenek.",
            ],
            correctIndex: 0,
            explanation:
              "A rakodólapokat emelővillás targoncával mozgatják vízszintes és függőleges síkban egyaránt, ezért alakult ki a négy oldalról megközelíthető kialakítás.",
          },
          {
            id: "3312-08-q3",
            question: "Melyik NEM tartozik a leggyakrabban használt raklaptartozékok közé?",
            options: [
              "Támasztókar",
              "Támasztókeret",
              "Rakoncakészlet",
              "Hidraulikus munkahenger",
            ],
            correctIndex: 3,
            explanation:
              "A leggyakrabban használt raklaptartozékok: támasztókar, támasztókeret, rakoncakészlet és sima keret.",
          },
          {
            id: "3312-08-q4",
            question:
              "Mit kell elkészíteni a gépjárműre történő rakodás megkezdése előtt, és ki ellenőrzi a szabályos rakodást?",
            options: [
              "Elég szóban megállapodni a raktárossal, tervre nincs szükség.",
              "Karbantartási adattáblázatot kell készíteni, és az emelőgép-szakértő ellenőrzi.",
              "Rakomány-elhelyezési tervet kell készíteni, a szabályos rakodást pedig a fuvarozó ellenőrzi.",
              "Csak túlméretes konténernél kell terv, rakodólapnál nem.",
            ],
            correctIndex: 2,
            explanation:
              "A rakodás megkezdése előtt rakomány-elhelyezési tervet kell készíteni, a rakodólapok szabályos megrakását pedig a fuvarozó ellenőrzi.",
          },
        ],
      },
    ],
  });
})();
