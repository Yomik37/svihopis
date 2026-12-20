// TAHÁK – encyklopedie češtiny 9. třídy
// kapitola: {id, t (název), d (popisek), intro, cards: [[nadpis, otázka/podnadpis, [řádky]]]}
// v řádcích: **tučně**, řádek začínající „Př.:“ se ukáže jako příklad
const TAHAK = [
{id:"druhy", t:"Slovní druhy", d:"10 druhů, otázky, příklady",
 intro:"Slovních druhů je deset. Prvních pět je ohebných – mění tvar (skloňují se nebo časují). Zbylých pět je neohebných – tvar nemění nikdy.",
 cards:[
 ["1 Podstatná jména","Kdo? Co?",["Názvy osob, zvířat, věcí, vlastností a dějů.","Př.: kamarád, pes, Brno, radost, běh","Obecná a vlastní; pomnožná (dveře, kalhoty), hromadná (listí), látková (mléko). Mají pád, číslo, rod a vzor."]],
 ["2 Přídavná jména","Jaký? Který? Čí?",["Popisují vlastnost podstatného jména.","Př.: nový, jarní, tátův, mámin","Tvrdá (vzor mladý), měkká (jarní), přivlastňovací (otcův, matčin). Stupňují se: dobrý – lepší – nejlepší."]],
 ["3 Zájmena","",["Zastupují podstatná nebo přídavná jména, nebo na ně ukazují.","Př.: já, můj, ten, kdo, nikdo","Osobní (já, ty, on), přivlastňovací (můj, svůj), ukazovací (ten, takový), tázací (kdo, jaký), vztažná (který, jenž), neurčitá (někdo, něco), záporná (nikdo, nic)."]],
 ["4 Číslovky","Kolik? Kolikátý?",["Vyjadřují počet nebo pořadí.","Př.: tři, třetí, trojí, třikrát, několik","Základní (tři), řadové (třetí), druhové (trojí), násobné (třikrát). Určité (pět) a neurčité (mnoho, několik)."]],
 ["5 Slovesa","Co dělá? Co se s ním děje?",["Vyjadřují činnost nebo stav.","Př.: běžet, spát, píšu, budeme","Mají osobu, číslo, čas, způsob, vid a rod – víc v kapitole Mluvnické kategorie."]],
 ["6 Příslovce","Kde? Kdy? Jak? Proč?",["Blíže určují sloveso, přídavné jméno nebo jiné příslovce.","Př.: doma, zítra, rychle, velmi, proč","Místa, času, způsobu, míry, příčiny. Některá se stupňují: rychle – rychleji – nejrychleji."]],
 ["7 Předložky","",["Stojí před podstatným jménem nebo zájmenem a určují jeho pád.","Př.: do, na, v, z, s, bez, kolem","Vlastní (do, na, v) a nevlastní, které můžou být i jiným slovním druhem (kolem, během)."]],
 ["8 Spojky","",["Spojují slova nebo věty.","Př.: a, ale, nebo, že, protože, aby","Souřadicí (a, ale, nebo, proto) a podřadicí (že, protože, když, aby, jestli)."]],
 ["9 Částice","",["Uvozují větu nebo vyjadřují postoj mluvčího.","Př.: ať, kéž, prý, asi, ano, ne","Často stojí na začátku věty: Ať se ti daří! Kéž by pršelo."]],
 ["10 Citoslovce","",["Vyjadřují pocity, vůli nebo napodobují zvuky.","Př.: au, hurá, pst, haf, bum","Často se oddělují čárkou nebo vykřičníkem: Au, to bolí!"]],
 ["Chytáky","",["• **Že** je vždy spojka.","• **Co** bývá zájmeno (Co děláš? Vím, co chceš), ale může být i spojka (Je to rok, co jsme se viděli).","• **Kolem** je předložka (kolem domu), ale bez podstatného jména příslovce (Šel kolem).","• **Ano** a **ne** jsou částice, ne citoslovce.","• **Se** u slovesa (smát se) je zvratné zájmeno, se před podstatným jménem (se psem) je předložka.","• **Rád** je přídavné jméno."]],
 ["Pomůcka","",["Ohebné jdou za sebou jako v rodině – podstatné jméno, k němu přídavné, místo něj zájmeno, kolik jich je číslovka a co dělají sloveso."]]
 ]},

{id:"kat", t:"Mluvnické kategorie", d:"pád, číslo, rod, osoba, čas…",
 intro:"Mluvnické kategorie říkají, v jakém tvaru slovo je. Jiné kategorie mají jména (podstatná, přídavná, zájmena, číslovky) a jiné slovesa.",
 cards:[
 ["Podstatná jména","pád, číslo, rod, vzor",["**Pád:** 1.–7. (kapitola Pády a vzory).","**Číslo:** jednotné (pes), množné (psi). Zbytky dvojného čísla: oči, uši, ruce, nohy.","**Rod:** mužský životný (pán), mužský neživotný (hrad), ženský (žena), střední (město).","**Vzor:** podle něj se slovo skloňuje.","Př.: „s kamarádkou“ = 7. pád, číslo jednotné, rod ženský, vzor žena"]],
 ["Přídavná jména","pád, číslo, rod, stupeň",["Pád, číslo a rod přebírají od podstatného jména, ke kterému patří (shoda).","**Stupeň:** 1. základní (velký), 2. druhý (větší), 3. třetí (největší).","Př.: „nejrychlejšího auta“ = 2. pád, číslo jednotné, rod střední, 3. stupeň, vzor mladý"]],
 ["Zájmena a číslovky","pád, číslo, rod",["Skloňují se a určuje se u nich pád, číslo a většinou i rod.","Př.: „o tom“ = 6. pád, číslo jednotné, rod mužský nebo střední"]],
 ["Slovesa – osoba a číslo","",["**Osoba:** 1. (já, my), 2. (ty, vy), 3. (on, ona, ono, oni).","**Číslo:** jednotné (píšu), množné (píšeme)."]],
 ["Slovesa – čas","",["**Minulý:** psal jsem.","**Přítomný:** píšu.","**Budoucí:** budu psát, napíšu."]],
 ["Slovesa – způsob","",["**Oznamovací:** píšu, psal, budu psát.","**Rozkazovací:** piš! pišme! pište!","**Podmiňovací přítomný:** psal bych.","**Podmiňovací minulý:** byl bych psal."]],
 ["Slovesa – vid","",["**Nedokonavý:** děj probíhá, není ukončený (psát, dělat).","**Dokonavý:** děj je ukončený (napsat, udělat). Dokonavá slovesa nemají přítomný čas – napíšu je budoucnost."]],
 ["Slovesa – rod","",["**Činný:** podmět dělá činnost (Petr napsal dopis).","**Trpný:** s podmětem se něco děje (Dopis byl napsán)."]],
 ["Neurčité tvary sloves","",["U nich se osoba ani čas neurčují.","**Infinitiv:** psát, dělat.","**Příčestí minulé:** psal, dělal.","**Příčestí trpné:** psán, dělán.","**Přechodník** (knižní, dnes skoro nepoužívaný): dělaje, udělav."]],
 ["Jak určit sloveso","",["Př.: „budeme psát“ = 1. osoba, číslo množné, čas budoucí, způsob oznamovací, vid nedokonavý, rod činný"]]
 ]},

{id:"pady", t:"Pády a vzory", d:"7 pádů, vzory",
 intro:"Pád zjistíš otázkou. Vzor je slovo, podle kterého se skloňují ostatní slova stejného typu.",
 cards:[
 ["7 pádů","",["**1. pád:** kdo? co?","**2. pád:** (bez) koho? čeho?","**3. pád:** (ke) komu? čemu?","**4. pád:** (vidím) koho? co?","**5. pád:** oslovujeme, voláme","**6. pád:** (o) kom? čem?","**7. pád:** (s) kým? čím?"]],
 ["Vzory – mužský rod","",["**Životný:** pán, muž, předseda, soudce.","**Neživotný:** hrad, stroj.","Př.: kluk – pán, učitel – muž, hokejista – předseda, strom – hrad, nůž – stroj"]],
 ["Vzory – ženský rod","",["žena, růže, píseň, kost","Př.: škola – žena, ulice – růže, dlaň – píseň, radost – kost"]],
 ["Vzory – střední rod","",["město, moře, kuře, stavení","Př.: auto – město, letiště – moře, štěně – kuře, náměstí – stavení"]],
 ["Vzory přídavných jmen","",["**Tvrdá:** mladý (mladý, mladá, mladé).","**Měkká:** jarní (stejný tvar pro všechny rody).","**Přivlastňovací:** otcův (od mužů), matčin (od žen)."]],
 ["Pomůcka na rod","",["Před slovo dej ten, ta, to.","Mužský rod: ten. Životný, když jde o osobu nebo zvíře (ten pes), neživotný u věcí (ten stůl)."]]
 ]},

{id:"skladba", t:"Skladba věty", d:"podmět, přísudek, předmět…",
 intro:"Skladba zkoumá, jak slova ve větě spolu souvisí. Rozbor začíná vždy přísudkem, pak podmětem a dál se ptáš od slova ke slovu.",
 cards:[
 ["Jak na rozbor","",["1. Najdi **přísudek** (co se děje?).","2. Najdi **podmět** (kdo, co to dělá?).","3. Ptej se od přísudku a od podmětu dál, dokud nezařadíš všechna slova.","Předložky a spojky samostatné větné členy netvoří."]],
 ["Podmět","Kdo? Co?",["Ten, kdo něco dělá, nebo o kom se mluví. Je v 1. pádě.","**Vyjádřený:** Petr spí. **Nevyjádřený:** Šli jsme ven (podmět my).","**Několikanásobný:** Petr a Jana šli ven.","Některé věty podmět nemají: Prší. Stmívá se."]],
 ["Přísudek","Co dělá? Co se děje?",["**Slovesný:** Pes štěká. Budeme psát.","**Slovesný složený:** Chci spát. Začalo pršet.","**Jmenný se sponou:** Petr je učitel. Den byl krásný. (spona = být)"]],
 ["Předmět","pádové otázky kromě 1. a 5. pádu",["Rozvíjí sloveso, ptáme se: koho? čeho? komu? čemu? koho? co? o kom? o čem? kým? čím?","Př.: Čtu **knihu**. Pomohla jsem **mamce**. Mluvili jsme **o škole**."]],
 ["Příslovečná určení","kde? kdy? jak? proč?",["**Místa:** kde, kam, odkud, kudy – Bydlím **v Brně**.","**Času:** kdy, jak dlouho, jak často – **Ráno** vstávám.","**Způsobu:** jak – Mluvil **potichu**.","**Míry:** jak moc, kolik – Byl **velmi** unavený.","**Příčiny:** proč – Nepřišel **kvůli nemoci**.","**Účelu:** za jakým účelem – Šla **na nákup**.","**Podmínky:** za jaké podmínky – **Za deště** nepůjdeme.","**Přípustky:** navzdory čemu – **Přes zákaz** odešel."]],
 ["Přívlastek","Jaký? Který? Čí?",["Rozvíjí podstatné jméno.","**Shodný:** stojí obvykle před podstatným jménem a shoduje se s ním v pádě, čísle a rodě – **modré** auto.","**Neshodný:** stojí obvykle za ním a neshoduje se – auto **mého táty**, hrnek **s kafem**.","**Několikanásobný** (oddělujeme čárkou): červené, modré a zelené balonky.","**Postupně rozvíjející** (bez čárky): velká bílá loď."]],
 ["Doplněk","",["Vztahuje se zároveň ke slovesu i k podstatnému jménu.","Př.: Vrátil se domů **unavený**. Našli ho **spícího**."]],
 ["Přístavek","",["Jinak pojmenovává podstatné jméno, odděluje se čárkami.","Př.: Karel IV., **český král**, založil univerzitu."]]
 ]},

{id:"souveti", t:"Souvětí", d:"vedlejší věty, čárky",
 intro:"Kolik je v souvětí určitých sloves (přísudků), tolik má vět. Věta jednoduchá má jeden přísudek, souvětí aspoň dva.",
 cards:[
 ["Souřadné a podřadné souvětí","",["**Souřadné:** spojuje věty hlavní, obě dávají smysl samy o sobě – Pršelo, ale šli jsme ven.","**Podřadné:** věta hlavní + věta vedlejší, která na ní závisí – Šli jsme ven, i když pršelo."]],
 ["Druhy vedlejších vět","ptáme se z věty řídící",["**Podmětná:** Kdo lže, ten krade.","**Přísudková:** Byl, jaký byl.","**Předmětná:** Vím, že přijdeš.","**Přívlastková:** Kluk, který sedí vedle mě, je fajn.","**Doplňková:** Viděl ho, jak utíká.","**Místní:** Jdi, kam chceš.","**Časová:** Až přijdeš, zavolej.","**Způsobová:** Udělal to, jak uměl.","**Měrová:** Křičel, až ochraptěl.","**Příčinná:** Nepřišel, protože byl nemocný.","**Účelová:** Učím se, abych prošel.","**Podmínková:** Když bude pršet, zůstaneme doma.","**Přípustková:** Přestože pršelo, šli jsme ven."]],
 ["Poměry mezi větami hlavními","",["**Slučovací:** a, i, ani, také – Prší a fouká vítr.","**Stupňovací:** nejen – ale i – Nejen prší, ale i fouká.","**Odporovací:** ale, však, avšak – Prší, ale je teplo.","**Vylučovací:** nebo, buď – anebo – Buď půjdeme ven, anebo zůstaneme doma.","**Příčinný:** neboť, vždyť – Zůstali jsme doma, neboť pršelo.","**Důsledkový:** proto, a proto, tedy – Pršelo, a proto jsme zůstali doma."]],
 ["Čárky v souvětí","",["Vedlejší věta se odděluje čárkou z obou stran.","Před **ale, však, proto, neboť, nýbrž** píšeme čárku vždy.","Před **a, i, ani, nebo** v poměru slučovacím a vylučovacím čárku nepíšeme.","Před **a** píšeme čárku v jiném poměru: Pršelo, a proto jsme zůstali doma.","Čárkami oddělujeme i oslovení (Petře, pojď sem.) a vsuvky."]]
 ]},

{id:"pravopis", t:"Pravopis", d:"i/y, mě/mně, s/z…",
 intro:"Nejčastější pravopisné jevy 9. třídy. Když si nejsi jistá, hledej i v Internetové jazykové příručce (prirucka.ujc.cas.cz).",
 cards:[
 ["Tvrdé, měkké a obojetné souhlásky","",["**Tvrdé** (h, ch, k, r, d, t, n) → píšeme y: hrad, chyba, kytka, ryba.","**Měkké** (ž, š, č, ř, c, j, ď, ť, ň) → píšeme i: žirafa, čistý, cibule.","**Obojetné** (b, f, l, m, p, s, v, z) → podle vyjmenovaných slov a slov příbuzných.","Výjimky jsou hlavně ve slovech přejatých (gymnázium, chirurg)."]],
 ["Vyjmenovaná slova","",["**B:** být, bydlit, obyvatel, byt, příbytek, nábytek, dobytek, obyčej, bystrý, bylina, kobyla, býk, Přibyslav","**L:** slyšet, mlýn, blýskat se, polykat, plynout, plýtvat, vzlykat, lysý, lýko, lýtko, lyže, pelyněk, plyš","**M:** my, mýt, myslit, mýlit se, hmyz, myš, hlemýžď, mýtit, zamykat, smýkat, dmýchat, chmýří, nachomýtnout se, Litomyšl","**P:** pýcha, pytel, pysk, netopýr, slepýš, pyl, kopyto, klopýtat, třpytit se, zpytovat, pykat, pýřit se, čepýřit se","**S:** syn, sytý, sýr, syrový, sychravý, usychat, sýkora, sýček, sysel, syčet, sypat","**V:** vy, vysoký, výt, výskat, zvykat, žvýkat, vydra, výr, vyžle, povyk, výheň, cavyky, vyza","**Z:** brzy, jazyk, nazývat se","Předpona **vy-/vý-** se píše vždy s y: vyhrát, výlet."]],
 ["Koncovky přídavných jmen","",["**Tvrdá (mladý):** mladý kluk, mladá holka, mladé kuře.","**Měkká (jarní):** jarní den, jarní noc – vždy í.","Množné číslo: mladí kluci (mužský životný -í), mladé stroje, mladé holky, mladá kuřata."]],
 ["Shoda přísudku s podmětem","",["**Mužský životný** → -i: Kluci běhali.","**Mužský neživotný** → -y: Stroje hučely.","**Ženský** → -y: Holky zpívaly.","**Střední** → -a: Kuřata pípala.","Několikanásobný podmět: je-li v něm aspoň jeden mužský životný → -i (Táta a máma byli doma).","**Děti** → -y: Děti si hrály."]],
 ["Mě, nebo mně","",["**Mně** ve 3. a 6. pádě (komu? o kom?): Dej to mně. Mluvili o mně.","**Mě** ve 2. a 4. pádě (koho?): Vedle mě. Vidíš mě? Knižně jde napsat i mne.","**Pomůcka:** zkus místo toho tebe/tobě. Tobě → mně, tebe → mě."]],
 ["Bě, vě, pě, mě ve slovech","",["**bje, vje** jen tam, kde se potká předpona ob-, v- s kořenem na j: objet, objednat, vjezd.","Jinak **bě, vě:** běh, oběd, věc, květina.","**pě** vždy: pěna, pět, opět.","**mně** tam, kde je v příbuzném slově mn: zapomenout → zapomněl, rozumný → rozumně.","Jinak **mě:** město, měsíc, změnit."]],
 ["S, nebo z","",["**Předložka s/se** + 7. pád (s kým, s čím): se psem.","**Předložka z/ze** + 2. pád (odkud): ze školy.","**Předpona s-:** dohromady (sbalit, sejít se), shora dolů (sjet, seskočit), z povrchu pryč (setřít, sloupnout).","**Předpona z-:** změna stavu (zčervenat, zhasnout), dokonavost (zkontrolovat).","Některá slova je třeba si pamatovat: sbírka, zpráva, zpívat."]],
 ["Velká písmena","",["**Velkým:** jména osob a zvířat (Petr, Alík), zeměpisné názvy (Česko, Brno, Vltava), obyvatelé (Čech, Pražan), svátky (Vánoce, Velikonoce), první slovo názvu díla (Malý princ), instituce (Národní divadlo).","**Malým:** jazyky (čeština, anglicky), přídavná jména od zemí (český), školní předměty (matematika, český jazyk), dny a měsíce (pondělí, leden).","Ulice a náměstí: obecné slovo malým – Masarykovo náměstí, náměstí Míru, Národní třída. Po předložce velkým – Na Příkopě, K Rybníčku."]],
 ["Spřežky – dohromady, nebo zvlášť","",["**Dohromady** píšeme příslovce, která vznikla spojením předložky a jiného slova a mají nový význam: nahoře, dokonce, potají, naoko, napřed, nakonec (= nakonec se to povedlo).","**Zvlášť** píšeme předložku s podstatným jménem, které si drží svůj význam: na hoře Sněžce, na konec fronty, na jaře, ze začátku.","Pomůcka: dá se mezi ně vložit jiné slovo? Na (vysoké) hoře – zvlášť. Nahoře – nedá, dohromady.","Pozor: některá spojení jdou napsat oběma způsoby, např. zpočátku i z počátku, k večeru i kvečeru, pokaždé i po každé."]],
 ["Zdvojené souhlásky","",["Vznikají, když se potká stejné písmeno na konci a na začátku části slova.","**nn:** cena + ný → cenný, kamenný.","**jj:** nej + jasnější → nejjasnější.","**dd:** od + dělit → oddělit.","**zz:** bez + zubý → bezzubý, rozzlobit."]]
 ]},

{id:"tvoreni", t:"Tvoření slov", d:"kořen, předpona, přípona",
 intro:"Slova se dají skládat z menších částí. Když je umíš najít, snáz napíšeš správně i/y nebo s/z.",
 cards:[
 ["Stavba slova","",["**Kořen:** společný základ příbuzných slov – les, lesník, lesní, zalesnit.","**Předpona:** před kořenem – **za**lesnit.","**Přípona:** za kořenem – les**ník**.","**Koncovka:** mění se při skloňování a časování – lesník**a**, lesník**ovi**."]],
 ["Slova příbuzná","",["Mají stejný kořen a podobný význam.","Př.: škola, školní, školák, zaškolit"]],
 ["Odvozování","",["Nové slovo vzniká přidáním předpony nebo přípony.","Př.: učit → učitel, psát → napsat, dům → domek"]],
 ["Skládání","",["Nové slovo vzniká spojením dvou slov.","Př.: voda + pád → vodopád, velký + město → velkoměsto"]],
 ["Zkracování","",["**Zkratky:** ČR, atd., např.","**Zkratková slova:** Čedok, ČEZ (čteme je jako slovo)."]],
 ["Další způsoby","",["**Přejímání** z cizích jazyků: víkend, fotbal, džíny.","**Sousloví** (víceslovné pojmenování): česká koruna, Mléčná dráha.","**Přenášení významu:** oko sítě, noha stolu."]],
 ["Slova přejatá","",["**Zdomácnělá:** píšou se česky – fotbal, kino, víkend.","**Cizí:** zachovávají původní pravopis – manažer, design.","I/y ve slovech přejatých se řídí původem slova: gymnázium, systém."]]
 ]},

{id:"zasoba", t:"Slovní zásoba", d:"synonyma, frazémy…",
 intro:"Slovní zásoba jsou všechna slova jazyka. Slova mezi sebou tvoří vztahy podle významu.",
 cards:[
 ["Synonyma","slova souznačná",["Mají stejný nebo podobný význam.","Př.: velký – obrovský, běžet – utíkat"]],
 ["Antonyma","slova protikladná",["Mají opačný význam.","Př.: den – noc, rychlý – pomalý"]],
 ["Homonyma","slova souzvučná",["Stejně znějí, ale mají úplně jiný význam.","Př.: los (zvíře) – los (v loterii), kolej (pro vlak) – kolej (pro studenty)"]],
 ["Jednoznačná a mnohoznačná slova","",["**Jednoznačná:** mají jeden význam, často odborné termíny – kyslík, trojúhelník.","**Mnohoznačná:** mají víc souvisejících významů – koruna (stromu, královská, peníze)."]],
 ["Citově zabarvená slova","",["**Kladně:** sluníčko, maminka (často zdrobněliny).","**Záporně:** babizna, chlapisko."]],
 ["Frazémy a přísloví","",["Ustálená spojení, kterým se nerozumí doslova.","Př.: mít máslo na hlavě = mít něco na svědomí","Př.: chodit kolem horké kaše = vyhýbat se něčemu","**Přísloví** je celá věta s ponaučením: Kdo jinému jámu kopá, sám do ní padá."]],
 ["Stará a nová slova","",["**Archaismy:** zastaralá slova pro věci, které existují dál – lučba (chemie).","**Historismy:** slova pro věci, které zanikly – rytíř, groš.","**Neologismy:** nová slova – selfie, influencer."]]
 ]},

{id:"utvary", t:"Jazyk a jeho útvary", d:"spisovná, nářečí, slang",
 intro:"Češtinou se nemluví všude stejně. Jinak píšeme slohovku, jinak mluvíme s kamarády a jinak mluví babička na vesnici.",
 cards:[
 ["Spisovná čeština","",["Používá se ve škole, v úředním styku, v knihách a ve zprávách.","Řídí se Pravidly českého pravopisu a slovníky (kodifikace). Stará se o ni Ústav pro jazyk český."]],
 ["Obecná čeština","",["Běžná mluva hlavně v Čechách.","Př.: dobrý mlíko, vokno, mladej"]],
 ["Nářečí","",["Mluva určitého kraje: česká, středomoravská (hanácká), východomoravská a slezská nářečí."]],
 ["Slang a argot","",["**Slang:** mluva skupiny lidí se stejným zájmem nebo prací – matika, tělák, šprtat se.","**Argot:** mluva podsvětí – fízl, bachař."]],
 ["Slovanské jazyky","",["Čeština patří mezi slovanské jazyky, ty patří do indoevropské rodiny.","**Západoslovanské:** čeština, slovenština, polština, lužická srbština.","**Východoslovanské:** ruština, ukrajinština, běloruština.","**Jihoslovanské:** slovinština, chorvatština, srbština, bosenština, makedonština, bulharština."]]
 ]},

{id:"sloh", t:"Sloh", d:"úvaha, výklad, životopis…",
 intro:"Sloh je způsob, jak text napsat podle toho, k čemu slouží. Každý delší text má úvod, stať (hlavní část) a závěr.",
 cards:[
 ["Slohové postupy","",["**Informační:** zpráva, oznámení, inzerát.","**Vyprávěcí:** vypravování.","**Popisný:** popis, charakteristika.","**Výkladový:** výklad.","**Úvahový:** úvaha."]],
 ["Úvaha","",["Zamýšlíš se nad tématem (třeba Má smysl učit se?), píšeš svůj názor a podpíráš ho argumenty.","Můžeš klást otázky a hledat odpovědi. Na konci shrneš, k čemu jsi došla."]],
 ["Výklad","",["Vysvětluje jev, jeho příčiny a souvislosti (třeba Jak vzniká duha).","Je věcný, používá odborné termíny, často má odstavce s mezititulky."]],
 ["Charakteristika","",["**Vnější:** jak člověk vypadá.","**Vnitřní:** jaký je – povaha, vlastnosti, zájmy.","**Přímá:** vlastnost rovnou řekneš (Je ochotná).","**Nepřímá:** vlastnost vyplyne z jednání (Vždycky ti půjčí poznámky)."]],
 ["Životopis","",["**Strukturovaný:** přehledně v bodech, třeba pro školu nebo práci – jméno, datum a místo narození, kontakt, vzdělání, dovednosti, zájmy.","**Souvislý (vyprávěný):** totéž v souvislém textu."]],
 ["Žádost","",["Části: odesílatel, adresát, místo a datum, věc, oslovení, text žádosti, pozdrav, podpis.","Př.: Věc: Žádost o uvolnění z vyučování"]],
 ["Proslov","",["Mluvený projev k nějaké příležitosti (přivítání, rozloučení).","Začíná oslovením posluchačů, je krátký a srozumitelný, končí poděkováním."]],
 ["Vypravování","",["Části: úvod, zápletka, vyvrcholení, rozuzlení, závěr.","Oživí ho přímá řeč a dynamická slovesa (vyřítil se místo šel)."]],
 ["Popis","",["**Prostý:** popis věci, osoby nebo místa.","**Odborný:** přesný, s termíny.","**Umělecký (líčení):** s pocity a obraznými výrazy.","**Popis pracovního postupu:** kroky za sebou."]],
 ["Přímá řeč","",["Uvozovací věta před: Petr řekl: „Půjdu domů.“","Uvozovací věta za: „Půjdu domů,“ řekl Petr.","Uvozovací věta uprostřed: „Půjdu,“ řekl Petr, „domů.“"]]
 ]},

{id:"lit", t:"Literatura", d:"druhy, žánry, autoři",
 intro:"Literatura se dělí na druhy a žánry. V 9. třídě se probírá hlavně literatura 20. století.",
 cards:[
 ["Literární druhy","",["**Lyrika:** vyjadřuje pocity a nálady, nemá děj.","**Epika:** vypráví příběh, má děj.","**Drama:** je určené k hraní na divadle, je psané v dialozích.","**Lyricko-epické** útvary mají děj i silné pocity."]],
 ["Žánry","",["**Lyrika:** píseň, óda (oslavná), elegie (smutná), sonet (14 veršů).","**Epika:** pohádka, pověst, bajka, povídka, novela, román, epos.","**Lyricko-epické:** balada (tragický konec), romance (šťastný konec), poema.","**Drama:** tragédie, komedie, činohra."]],
 ["Umělecké prostředky","",["**Metafora:** přenesení podle podobnosti – moře lidí.","**Metonymie:** přenesení podle souvislosti – čtu Máchu.","**Personifikace:** zosobnění – vítr zpívá.","**Přirovnání:** silný jako býk.","**Epiteton:** básnický přívlastek – šedivý den.","**Hyperbola:** nadsázka – čekám tu věčnost.","**Oxymóron:** spojení protikladů – živá mrtvola.","**Apostrofa:** oslovení neživého – Ó lesy!","**Anafora:** stejné slovo na začátku veršů.","**Řečnická otázka:** otázka, na kterou se nečeká odpověď."]],
 ["Verš a rým","",["**Verš** je řádek básně, **sloka** je skupina veršů.","**Rým sdružený:** AABB.","**Střídavý:** ABAB.","**Obkročný:** ABBA.","**Přerývaný:** ABCB."]],
 ["Česká literatura mezi válkami","",["**Karel Čapek:** R.U.R., Bílá nemoc, Válka s mloky.","**Jaroslav Hašek:** Osudy dobrého vojáka Švejka.","**Vladislav Vančura:** Rozmarné léto, Markéta Lazarová.","**Vítězslav Nezval:** poetismus, Abeceda.","**Jaroslav Seifert:** básník, Nobelova cena za literaturu (1984)."]],
 ["Válka v literatuře","",["**Erich Maria Remarque:** Na západní frontě klid (1. světová válka).","**Jan Otčenášek:** Romeo, Julie a tma.","**Arnošt Lustig:** Modlitba pro Kateřinu Horovitzovou.","**Ota Pavel:** Smrt krásných srnců.","**Anne Franková:** Deník."]],
 ["Česká literatura po roce 1945","",["**Bohumil Hrabal:** Ostře sledované vlaky.","**Josef Škvorecký:** Zbabělci.","**Milan Kundera:** Žert.","**Václav Havel:** Audience (drama)."]],
 ["Světová literatura 20. století","",["**Ernest Hemingway:** Stařec a moře.","**Antoine de Saint-Exupéry:** Malý princ.","**George Orwell:** Farma zvířat, 1984.","**J. R. R. Tolkien:** Pán prstenů.","**J. D. Salinger:** Kdo chytá v žitě."]]
 ]}
];
