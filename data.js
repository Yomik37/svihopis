// ===================== PRAVOPIS =====================
// [věta, je dobře? (1/0), slovo (chybné, nebo u správné věty chyták), správně, pravidlo, téma, karta v taháku (volitelně)]
const PRAVOPIS = [
["Ráno jsem si vyčistil zuby a vyrazil do školy.",1,"vyčistil","","**Vy-** je předpona, píše se vždy s y.","iy"],
["Myslím, že zítra bude pršet.",1,"Myslím","","**Myslet** je vyjmenované slovo po m.","iy"],
["Ve sklepě běhala malá miš.",0,"miš","myš","**Myš** je vyjmenované slovo po m.","iy"],
["Na snídani jsem měl chleba se sírem.",0,"sírem","sýrem","**Sýr** je vyjmenované slovo po s.","iy"],
["Sestra si umyla vlasy a šla spát.",1,"umyla","","**Mýt** (umýt) je vyjmenované slovo po m.","iy"],
["V obývacím pokoji visí velký obraz.",1,"visí","","**Viset** není vyjmenované slovo, proto se po v píše i.","iy"],
["Pozdě večer jsme slišeli divné zvuky.",0,"slišeli","slyšeli","**Slyšet** je vyjmenované slovo po l.","iy"],
["Babička bydlí na vesnici u lesa.",1,"bydlí","","**Bydlet** je vyjmenované slovo po b.","iy"],
["Ve třídě bylo strašné ticho.",1,"bylo","","**Být** je vyjmenované slovo po b.","iy"],
["Na rybníku plavaly kachny.",1,"rybníku","","Po **r** (tvrdá souhláska) se píše vždy y.","iy","Tvrdé"],
["Kamarádky se včera smáli celý večer.",0,"smáli","smály","**Kamarádky** jsou ženský rod → -y.","shoda"],
["Rodiče přijeli domů pozdě večer.",1,"přijeli","","**Rodiče** jsou mužský životný rod → -i.","shoda"],
["Nemohla jsem najít klíče, byli pod polštářem.",0,"byli","byly","**Klíče** (ten klíč) jsou mužský neživotný rod → -y.","shoda"],
["Telefony ležely na stole vedle sešitů.",1,"ležely","","**Telefony** jsou mužský neživotný rod → -y.","shoda"],
["Děti si hráli na hřišti až do tmy.",0,"hráli","hrály","S podmětem **děti** se píše -y.","shoda"],
["Psi štěkali celou noc.",1,"štěkali","","**Psi** jsou mužský životný rod → -i.","shoda"],
["Holky ze třídy šli spolu do kina.",0,"šli","šly","**Holky** jsou ženský rod → -y.","shoda"],
["Táta a máma byli na nákupu.",1,"byli","","Je-li v podmětu aspoň jeden **mužský životný** → -i.","shoda"],
["Na stole stáli dvě prázdné sklenice.",0,"stáli","stály","**Sklenice** jsou ženský rod → -y.","shoda"],
["Kluci z vedlejší třídy hrály fotbal.",0,"hrály","hráli","**Kluci** jsou mužský životný rod → -i.","shoda"],
["Zítra si musím vyzvednout balík na poště.",1,"vyzvednout","","**Vy-** je předpona, píše se vždy s y.","iy"],
["Ten film byl tak dlouhí, že jsem usnula.",0,"dlouhí","dlouhý","Jaký film? Vzor **mladý** → -ý.","iy","Koncovky"],
["Mám ráda jarní počasí.",1,"jarní","","Vzor **jarní** → -í.","iy","Koncovky"],
["Bolí mě hlava.",1,"mě","","Koho bolí? → **mě** (4. pád).","me"],
["Mamka mě poslala do obchodu.",1,"mě","","Koho poslala? → **mě** (4. pád).","me"],
["Napiš mě, až dorazíš.",0,"mě","mi","Komu? → **mi** nebo **mně**, nikdy mě.","me"],
["Řekni to mně, ne jemu.",1,"mně","","Komu? → **mně** (3. pád).","me"],
["Na mě nečekej, přijdu pozdě.",1,"mě","","Na koho? → **mě** (4. pád).","me"],
["O mě se nemusíš bát.",0,"mě","mně","O kom? → **mně** (6. pád).","me"],
["Ke mně domů je to deset minut.",1,"mně","","Ke komu? → **mně** (3. pád).","me"],
["Vedle mně sedí nová spolužačka.",0,"mně","mě","Vedle koho? → **mě** (2. pád).","me"],
["Zapoměla jsem si doma klíče.",0,"Zapoměla","Zapomněla","**Zapomenout** má v sobě mn → zapomněla.","me","Bě, vě"],
["Ve městě je dneska plno lidí.",1,"městě","","**Město** se píše s mě.","me","Bě, vě"],
["Na podzim se hodně změnilo počasí.",1,"změnilo","","**Z + měnit** → změnit.","me","Bě, vě"],
["Spadl mi telefon ze stolu.",1,"ze","","Odkud? → **z/ze** (2. pád).","sz"],
["Přišla jsem domů s tréninku pozdě.",0,"s","z","Odkud? → **z/ze** (2. pád).","sz"],
["Šla jsem ven se psem.",1,"se","","S kým? → **s/se** (7. pád).","sz"],
["Musím si sbalit tašku na zítřek.",1,"sbalit","","**S-** = dohromady (věci do tašky).","sz"],
["Na bobech jsme zjeli z kopce.",0,"zjeli","sjeli","**S-** = směr shora dolů.","sz"],
["Zhasni světlo, chci spát.",1,"Zhasni","","**Zhasnout** se píše se z-.","sz"],
["Celá třída se shromáždila v tělocvičně.",1,"shromáždila","","**S-** = dohromady.","sz"],
["Ještě si musím zkontrolovat úkol.",1,"zkontrolovat","","**Z-** dělá z kontrolovat dokonavé sloveso.","sz"],
["Vrátila se z výletu úplně unavená.",1,"z","","Odkud? → **z/ze** (2. pád).","sz"],
["Sešli jsme se před školou.",1,"Sešli","","**S-** = dohromady.","sz"],
["V létě pojedeme k moři do Chorvatska.",1,"Chorvatska","","Názvy **států** velkým písmenem.","velka"],
["Sraz je u kašny na Masarykově Náměstí.",0,"Náměstí","náměstí","V názvu náměstí je **náměstí** malým písmenem.","velka"],
["Na Vánoce jedeme k babičce do Brna.",1,"Vánoce","","**Vánoce** jsou svátek → velkým písmenem.","velka"],
["Doma mluvíme Anglicky i česky.",0,"Anglicky","anglicky","**Jazyky** a slova od názvů zemí malým písmenem.","velka"],
["Přes prázdniny jsme byli u moře v řecku.",0,"řecku","Řecku","Názvy **států** velkým písmenem.","velka"],
["Ve čtvrtek píšeme test z Českého jazyka.",0,"Českého","českého","Školní **předměty** malým písmenem.","velka"]
];
const PRAV_TEMA = {iy:"i/y", shoda:"Shoda přísudku s podmětem", me:"Mě/mně, bě, vě", sz:"S/z", velka:"Velká písmena"};
const PRAV_KARTA = {iy:"Vyjmenovaná", shoda:"Shoda", me:"Mě, nebo mně", sz:"S, nebo z", velka:"Velká písmena"};

// ===================== VĚTNÝ ROZBOR =====================
// [věta s **zvýrazněním**, otázka, odpověď ano? (1/0), vysvětlení, co to doopravdy je, téma]
const ROZBOR = [
["Moje **sestra** miluje čokoládu.","Je to podmět?",1,"Kdo miluje čokoládu? Sestra.","podmět","podmet"],
["Moje sestra miluje **čokoládu**.","Je to podmět?",0,"Co sestra miluje? Čokoládu. Podmět je sestra.","předmět","predmet"],
["Ráno **jsme jeli** autobusem do školy.","Je to přísudek?",1,"Co jsme dělali? Jeli jsme – přísudek slovesný.","přísudek","prisudek"],
["Ráno jsme jeli autobusem **do školy**.","Je to příslovečné určení místa?",1,"Kam jsme jeli? Do školy.","příslovečné určení místa","pu"],
["**Ráno** jsme jeli autobusem do školy.","Je to podmět?",0,"Kdy jsme jeli? Ráno. Podmět my tu není vyslovený.","příslovečné určení času","pu"],
["Náš pes **je** strašně **líný**.","Je to přísudek?",1,"Je líný – přísudek jmenný se sponou.","přísudek","prisudek"],
["**Náš** pes je strašně líný.","Je to přívlastek?",1,"Čí pes? Náš – přívlastek shodný.","přívlastek","privlastek"],
["Kamarád **mi** půjčil nabíječku.","Je to předmět?",1,"Komu půjčil? Mi.","předmět","predmet"],
["Kamarád mi půjčil **nabíječku**.","Je to podmět?",0,"Co půjčil? Nabíječku. Podmět je kamarád.","předmět","predmet"],
["Na hřišti hrají **kluci** fotbal.","Je to podmět?",1,"Kdo hraje fotbal? Kluci. Podmět může stát i za přísudkem.","podmět","podmet"],
["**Na hřišti** hrají kluci fotbal.","Je to předmět?",0,"Kde hrají? Na hřišti.","příslovečné určení místa","pu"],
["Babička peče **výborné** buchty.","Je to přívlastek?",1,"Jaké buchty? Výborné – přívlastek shodný.","přívlastek","privlastek"],
["Babička **peče** výborné buchty.","Je to podmět?",0,"Co babička dělá? Peče.","přísudek","prisudek"],
["Učitelka nám rozdala **opravené** testy.","Je to přívlastek?",1,"Jaké testy? Opravené.","přívlastek","privlastek"],
["Učitelka **nám** rozdala opravené testy.","Je to podmět?",0,"Komu rozdala testy? Nám. Podmět je učitelka.","předmět","predmet"],
["Večer jsme se dívali **na film**.","Je to předmět?",1,"Na co jsme se dívali? Na film.","předmět","predmet"],
["Sestra mluvila do telefonu **potichu**.","Je to příslovečné určení způsobu?",1,"Jak mluvila? Potichu.","příslovečné určení způsobu","pu"],
["Hrnek **s kafem** stojí na stole.","Je to přívlastek?",1,"Jaký hrnek? S kafem – přívlastek neshodný.","přívlastek","privlastek"],
["Hrnek s kafem stojí **na stole**.","Je to přívlastek?",0,"Kde stojí? Na stole.","příslovečné určení místa","pu"],
["**Zítra** půjdeme do kina.","Je to příslovečné určení času?",1,"Kdy půjdeme? Zítra.","příslovečné určení času","pu"],
["Petr **je** můj nejlepší **kamarád**.","Je to přísudek?",1,"Je kamarád – přísudek jmenný se sponou.","přísudek","prisudek"],
["**Petr** je můj nejlepší kamarád.","Je to předmět?",0,"Kdo je můj kamarád? Petr.","podmět","podmet"],
["Mamka koupila **nový** telefon.","Je to podmět?",0,"Jaký telefon? Nový – přívlastek shodný.","přívlastek","privlastek"],
["**Mamka** koupila nový telefon.","Je to podmět?",1,"Kdo koupil telefon? Mamka.","podmět","podmet"],
["**Pršelo** celý den.","Je to přísudek?",1,"Věta nemá podmět, přísudek je pršelo.","přísudek","prisudek"],
["Pršelo **celý den**.","Je to předmět?",0,"Jak dlouho pršelo? Celý den.","příslovečné určení času","pu"],
["**Kočka** spí na gauči.","Je to podmět?",1,"Kdo spí? Kočka.","podmět","podmet"],
["Kočka **spí** na gauči.","Je to přívlastek?",0,"Co kočka dělá? Spí.","přísudek","prisudek"],
["Pomohla jsem **mamce** s nákupem.","Je to předmět?",1,"Komu jsem pomohla? Mamce.","předmět","predmet"],
["Kluci se smáli **nahlas**.","Je to příslovečné určení způsobu?",1,"Jak se smáli? Nahlas.","příslovečné určení způsobu","pu"]
];
const ROZ_TEMA = {podmet:"Podmět", prisudek:"Přísudek", predmet:"Předmět", privlastek:"Přívlastek", pu:"Příslovečné určení"};
const ROZ_KARTA = {podmet:"Podmět", prisudek:"Přísudek", predmet:"Předmět", privlastek:"Přívlastek", pu:"Příslovečná určení"};

// ===================== SLOVNÍ DRUHY =====================
const DRUHY = [
["Moje sestra ráda čte dlouhé knihy.",[3,1,2,5,2,1]],
["Včera jsme byli v kině.",[6,5,5,7,1]],
["Pes a kočka spí na gauči.",[1,8,1,5,7,1]],
["Ten nový telefon byl velmi drahý.",[3,2,1,5,6,2]],
["Au, spadla jsem z kola!",[10,5,5,7,1]],
["Ať se ti zítra daří.",[9,3,3,6,5]],
["Petr říkal, že přijde později.",[1,5,8,5,6]],
["Děti si hrály na zahradě.",[1,3,5,7,1]],
["Druhý den jsme vstávali brzy.",[4,1,5,5,6]],
["Hurá, máme prázdniny!",[10,5,1]],
["Babička upekla výborný koláč.",[1,5,2,1]],
["Nikdo neví, kde jsou klíče.",[3,5,6,5,1]],
["Sešli jsme se před školou.",[5,5,3,7,1]],
["Prý budeme psát test.",[9,5,5,1]],
["Tři kluci běželi rychle domů.",[4,1,5,6,6]]
];
const DN = ["","podstatné jméno","přídavné jméno","zájmeno","číslovka","sloveso","příslovce","předložka","spojka","částice","citoslovce"];
const DNV = ["","Podstatná jména","Přídavná jména","Zájmena","Číslovky","Slovesa","Příslovce","Předložky","Spojky","Částice","Citoslovce"];
const DS = ["","podst.","příd.","zájm.","čísl.","slov.","přísl.","předl.","spoj.","část.","cit."];
