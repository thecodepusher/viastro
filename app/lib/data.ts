export const locations = [
  { id: 1, name: "Novi Beograd" },
  {
    id: 2,
    name: "Belgrade Airport",
  },
];

export enum GasType {
  diesel,
  gasoline,
  electric,
  hybrid,
}

export enum TransmissionType {
  automatic,
  manual,
}

export enum CarType {
  sedan,
  suv,
  compactSuv,
  hatchback,
}

export type LocaleTypes = "en" | "ru" | "sr";

export const postsSr = [
  {
    id: 7,
    title:
      "Novogodišnja tura iz Beograda: Sarajevo - Konjic - Mostar Škodom Octavia",
    href: "/vesti/novogodisnja-tura-sarajevo-konjic-mostar",
    slug: "novogodisnja-tura-sarajevo-konjic-mostar",
    description:
      "Obiđite Sarajevo, Konjic, Mostar i Blagaj za 2 ili 3 dana, sa svojim društvom i bez žurbe. Plan puta iz Beograda za Novu godinu i Božić, troškovi po osobi i saveti za granicu, uz Škodu Octavia iz Viastro ponude.",
    keywords:
      "novogodišnja putovanja iz Beograda, ture iz Beograda, izlet u Sarajevo i Mostar, Sarajevo i Mostar za 2 dana, Nova godina 2027, Beograd Sarajevo automobilom, Beograd Mostar automobilom, Škoda Octavia rent a car Beograd",
    content: `
      <h2>Sarajevo, Konjic i Mostar za praznike, po vašem rasporedu</h2>
      <p>Posle novogodišnje noći mnogi iz Beograda kreću na kratke organizovane ture. Sarajevo i Mostar su među najlepšim izborima: dovoljno blizu za produženi vikend, a dovoljno drugačiji da se osećate kao na pravom putovanju. Organizovana tura ima svoj sat polaska, svoju listu stajanja i mesto u kombiju sa ljudima koje ne poznajete.</p>
      <p>Istu rutu možete da prođete i sami. Okupite društvo ili porodicu, uzmete <strong><a href="/sr/vozila#vozilo-14">Škodu Octavia</a></strong> i stajete gde vi želite: na još jednu kafu na Baščaršiji, na vidikovac iznad Neretve ili na ručak koji nije ograničen na 40 minuta. U nastavku je gotov plan, sa kilometrima, troškovima i stvarima koje treba srediti pre granice.</p>

      <h3>Ruta ukratko</h3>
      <ul>
        <li><strong>Beograd - Sarajevo:</strong> oko 300 km, 5 do 6 sati sa pauzom i granicom, zavisno od prelaza i gužve.</li>
        <li><strong>Sarajevo - Konjic - Mostar:</strong> oko 130 km, nešto više od 2 sata čiste vožnje kroz dolinu Neretve.</li>
        <li><strong>Mostar - Blagaj:</strong> dvadesetak minuta vožnje.</li>
        <li><strong>Povratak u Beograd:</strong> najduža deonica, za koju treba odvojiti 7 do 8 sati.</li>
      </ul>

      <h3>Dan 1: Sarajevo</h3>
      <p>Krenite oko 7 ujutru i u Sarajevu ste za ručak. Ostavite auto na parkingu i nastavite peške, jer je stari grad najlepši tako. Baščaršija, Sebilj, Gazi Husrev-begova džamija i Latinska ćuprija su na nekoliko minuta jedno od drugog. Probajte ćevape u somunu, a zatim domaću kafu iz džezve.</p>
      <p>Pred zalazak sunca popnite se do Žute tabije. Odatle se vidi ceo grad u kotlini, a zimi se prva svetla pale već oko pola pet.</p>

      <h3>Dan 2: Konjic, Neretva i Mostar</h3>
      <p>Put od Sarajeva ka jugu je razlog da se ide automobilom, a ne autobusom. Prvo stajanje je Konjic, sa kamenim mostom iz osmanskog doba preko Neretve. Zatim ide Jablaničko jezero, pa kanjon kroz koji put prati reku skoro do Mostara. Jablanica je poznata po jagnjetini sa ražnja, pa je prirodno mesto za ručak.</p>
      <p>U Mostaru prošetajte Kujundžilukom i pređite Stari most, obnovljen 2004. godine i upisan na UNESCO listu. Najbolja fotografija mosta je sa obale, ispod njega. U januaru nema letnje gužve i grad je mnogo prijatniji za šetnju.</p>

      <h3>Blagaj i povratak: 2 ili 3 dana?</h3>
      <p>Blagaj je kratko skretanje od Mostara: derviška tekija stoji tik uz stenu, na izvoru reke Bune. Ako imate samo dva dana, krenite iz Sarajeva rano, obiđite Mostar do ranog popodneva i računajte na dolazak u Beograd kasno uveče.</p>
      <p><strong>Naš savet su tri dana.</strong> Prespavajte u Mostaru, Blagaj obiđite ujutru i vratite se bez žurbe, većim delom po danu. Još bolje ako se za volanom smenjuju dva vozača, oba upisana u ugovor o najmu.</p>

      <h3>Zašto baš Škoda Octavia</h3>
      <p>Za ovakav put treba vam auto koji je udoban na otvorenom putu, lako se parkira u gradu i ima mesta za stvari cele ekipe. Octavia je tu najbolji odnos prostora i cene u našoj ponudi.</p>
      <ul>
        <li><strong>Prtljažnik od 600 litara:</strong> koferi, zimske jakne i suveniri za četvoro staju bez slaganja po krilu.</li>
        <li><strong>Automatski menjač:</strong> velika razlika u koloni na granici i na usponima oko Sarajeva.</li>
        <li><strong>Pravi prostor pozadi:</strong> pet sedišta, a četvoro odraslih putuje zaista udobno.</li>
        <li><strong>Neograničeni kilometri:</strong> skrenite do vidikovca ili Počitelja bez računanja.</li>
      </ul>

      <h3>Koliko košta po osobi</h3>
      <p>Po cenovniku u trenutku objave, Octavia je 65 € dnevno za najam od 1 do 2 dana i 60 € dnevno za 3 do 7 dana. Dozvola za prelazak granice je 48 € po najmu.</p>
      <ul>
        <li><strong>2 dana:</strong> 130 € + 48 € = 178 €, odnosno 44,50 € po osobi kada vas je četvoro.</li>
        <li><strong>3 dana:</strong> 180 € + 48 € = 228 €, odnosno 57 € po osobi kada vas je četvoro.</li>
      </ul>
      <p>Na to dodajte gorivo, putarine, smeštaj i hranu. Za vozilo se na kartici rezerviše i depozit, koji se oslobađa po završetku najma. Tačnu cenu za vaše datume vidite odmah u <a href="/sr/rezervacija">online rezervaciji</a>.</p>

      <h3>Pre polaska: granica i zimski uslovi</h3>
      <ol>
        <li><strong>Dozvola za izlazak iz Srbije:</strong> za vožnju do Sarajeva i Mostara potrebna je naša pisana saglasnost. Dodajte dozvolu za prelazak granice među dodacima pri rezervaciji.</li>
        <li><strong>Dokumenta:</strong> proverite rok važenja lične karte ili pasoša, a strani državljani i vizni režim za ovu rutu. Ponesite vozačku dozvolu i papire vozila.</li>
        <li><strong>Zimska oprema:</strong> pri preuzimanju proverite sa nama gume i lance. Pre polaska pogledajte stanje na putevima i vremensku prognozu, naročito za prevoje.</li>
        <li><strong>Novac:</strong> valuta je konvertibilna marka. Kartice uglavnom prolaze, ali gotovina je korisna za parking i male radnje.</li>
        <li><strong>Preuzimanje vozila:</strong> za rani polazak uzmite auto dan ranije. Poslovnica radi od ponedeljka do subote, 8 do 17 časova, a termin u dane praznika dogovorite unapred.</li>
      </ol>

      <h3>Imate samo dan ili vikend? Još dve ideje</h3>
      <ul>
        <li><strong>Mokra Gora i Šargan:</strong> zimska razglednica bez prelaska granice. Pročitajte <a href="/sr/vesti/mokra-gora-i-sarganska-osmica-putovanje-kroz-vreme-i-prirodu">naš vodič za Mokru Goru</a>.</li>
        <li><strong>Sneg i skijanje:</strong> Kopaonik, Zlatibor i Stara planina su u <a href="/sr/vesti/novogodisnji-i-bozicni-odmor-na-planinama-srbije">vodiču za praznike na planinama Srbije</a>.</li>
      </ul>

      <h3>Česta pitanja</h3>
      <p><strong>Da li iznajmljenim autom smem do Sarajeva i Mostara?</strong> Da, uz dozvolu za prelazak granice koju izdajemo pre polaska.</p>
      <p><strong>Da li su dva dana dovoljna za Sarajevo i Mostar?</strong> Jesu za glavne znamenitosti, ali je drugi dan dug. Ako možete, uzmite tri.</p>
      <p><strong>Kada da rezervišem za Novu godinu i Božić?</strong> Čim znate datume. Praznični termini se prvi popune.</p>

      <p><strong>Društvo je tu, ruta je spremna.</strong> <a href="/sr/rezervacija">Rezervišite Škodu Octavia</a> za svoje datume ili pogledajte <a href="/sr/vozila">sva Viastro vozila</a>. Za pitanja o granici i preuzimanju <a href="/sr/kontakt">javite nam se</a>.</p>
    `,
    imageUrl: "/novogodisnja-tura-sarajevo-mostar-skoda-octavia.webp",
    date: "20. decembar 2026.",
    datetime: "2026-12-20",
    tags: [
      "Ture iz Beograda",
      "Nova godina 2027",
      "Sarajevo i Mostar",
      "Škoda Octavia",
      "Rent a car Beograd",
    ],
  },
  {
    id: 6,
    title:
      "Dugoročni najam Škoda Superb 2026 - poslovni najam i dugoročni zakup vozila",
    href: "/vesti/dugorocni-najam-skoda-superb",
    slug: "dugorocni-najam-skoda-superb",
    description:
      "Crna Škoda Superb 2026 za dugoročni najam, poslovni najam vozila i dugoročni zakup vozila u Beogradu. Limuzina za firme i preduzetnike, uz registraciju, kasko, održavanje i zamensko vozilo u mesečnoj rati.",
    keywords:
      "dugoročni najam, poslovni najam vozila, dugoročni zakup vozila, dugoročni najam Škoda Superb, Škoda Superb 2026, poslovni najam automobila Beograd, dugoročni rent a car Beograd, limuzina na dugoročni najam",
    content: `
      <h2>Dugoročni najam Škoda Superb: reprezentativna limuzina bez kupovine vozila</h2>
      <p>Kada je automobil deo posla, izgled i pouzdanost se vide na svakom sastanku. Crna Škoda Superb 2026 spaja prostor limuzine, udoban automatski menjač i dizel motor spreman za gradske i međugradske relacije. Dugoročni najam ovog modela daje firmi vozilo koje ostavlja ozbiljan utisak, bez početnog ulaganja u kupovinu i bez brige o registraciji, osiguranju i servisima.</p>
      <p>Viastro dugoročni najam namenjen je firmama, preduzetnicima i pojedincima kojima je Superb potreban mesecima, a ne samo za vikend. Vi vozite, a registracija, kasko, redovno održavanje, pomoć na putu 24/7 i zamensko vozilo ostaju na nama.</p>

      <h3>Zašto je Superb dobar izbor za poslovni najam vozila</h3>
      <p>Poslovni najam vozila ima smisla kada automobil mora da prati ritam sastanaka, putovanja i dolazaka kod klijenata. Škoda Superb 2026 u crnoj boji pokriva baš tu ulogu: dovoljno je prostrana za putnike i prtljag, dovoljno udobna za duže relacije i dovoljno ozbiljna za prvi utisak ispred kancelarije ili hotela.</p>
      <ul>
        <li><strong>Reprezentativan nastup:</strong> crna limuzina novijeg godišta deluje uredno na sastanku, aerodromu i kod klijenta.</li>
        <li><strong>Komfor na dužim relacijama:</strong> automatski menjač i dizel motor olakšavaju svakodnevne i međugradske vožnje.</li>
        <li><strong>Prostor za posao:</strong> mesta ima i za putnike i za opremu, uzorke ili kofere.</li>
        <li><strong>Jedno vozilo, jasan trošak:</strong> umesto kupovine i neplaniranih računa, dogovarate mesečnu ratu prema trajanju i načinu korišćenja.</li>
      </ul>

      <h3>Šta ulazi u dugoročni zakup vozila</h3>
      <p>Dugoročni zakup vozila kod Viastro nije samo ključ u ruke na mesec dana. To je paket u kome predvidivi mesečni trošak zamenjuje niz zasebnih obaveza. Za Škodu Superb to znači da firma koristi limuzinu, a o vozilu brine naš tim.</p>
      <ul>
        <li><strong>Registracija i osiguranje:</strong> uključeni su u dogovor, zajedno sa kasko zaštitom.</li>
        <li><strong>Redovno održavanje:</strong> servisi ostaju na nama, pa vozilo ne staje zbog administracije.</li>
        <li><strong>Pomoć na putu 24/7:</strong> asistencija je deo paketa, u gradu i na dužim relacijama.</li>
        <li><strong>Zamensko vozilo:</strong> ako Superb privremeno nije dostupan zbog kvara, obezbeđujemo zamenu kako posao ne bi stao.</li>
        <li><strong>Bez kupovine i amortizacije:</strong> kapital ostaje u firmi, a vozilo se koristi dok traje potreba.</li>
      </ul>

      <h3>Kome odgovara dugoročni najam Škode Superb</h3>
      <p>Ovaj model najčešće biraju direktori i vlasnici firmi, komercijalisti koji provode dan na sastancima, kao i timovi kojima je potreban jedan reprezentativan automobil za klijente. Dugoročni najam je praktičan i za preduzetnike koji žele premium limuzinu bez kredita, lizinga i brige o servisu.</p>
      <p>Ako vam treba više vozila, Superb može da bude deo šireg voznog parka. Kompaktniji modeli pokrivaju gradske obilaske, a limuzina ostaje za duže putove i poslovne posete.</p>

      <h3>Kako da dobijete ponudu</h3>
      <p>Napišite nam koliko dugo vam treba vozilo, ko će ga voziti i da li su u pitanju gradske vožnje, međugradski sastanci ili kombinacija. Na osnovu toga pripremamo ponudu za dugoročni najam Škode Superb.</p>
      <p><strong>Spremni za sledeći korak?</strong> Pogledajte <a href="/sr/vozila">Viastro vozila</a> ili <a href="/sr/dugorocni-najam">pošaljite upit za dugoročni najam</a>. Poslovni najam vozila i dugoročni zakup vozila dogovaramo prema ritmu vašeg tima.</p>
    `,
    imageUrl: "/dugorocni-najam-skoda-superb.webp",
    date: "9. novembar 2026.",
    datetime: "2026-11-09",
    tags: [
      "Dugoročni najam vozila",
      "Poslovni najam vozila",
      "Dugoročni zakup vozila",
      "Škoda Superb",
      "Rent a car Beograd",
    ],
  },
  {
    id: 0,
    title:
      "Dugoročni najam vozila za firme - kako da vozni park radi za vaš biznis",
    href: "/vesti/dugorocni-najam-vozila-za-firme",
    slug: "dugorocni-najam-vozila-za-firme",
    description:
      "Dugoročni najam vozila za firme i pravna lica: saznajte kako jedna mesečna rata može da obuhvati registraciju, osiguranje, redovno održavanje, asistenciju i zamensko vozilo - bez kupovine automobila i neplaniranih troškova.",
    keywords:
      "dugoročni najam vozila, dugoročni najam automobila, dugoročni najam za firme, renta vozila za firme, renta vozila za pravna lica, najam vozila za pravna lica, poslovni najam vozila, operativni rent, operativni lizing vozila, dugoročni rent a car Beograd, vozni park za firme, iznajmljivanje automobila na duži period",
    content: `
      <h2>Dugoročni najam vozila za firme: manje administracije, više vremena za posao</h2>
      <p>Automobil u firmi retko je samo automobil. Za komercijalistu je kancelarija na točkovima, za servisni tim je dolazak kod klijenta, a za preduzetnika sigurnost da plan ne staje kada vozilo ode na servis. Ipak, kupovina vozila često otvara niz novih obaveza: početno ulaganje, registracija, osiguranje, redovno održavanje, gume, nepredviđeni kvarovi i pad vrednosti automobila. Dugoročni najam vozila pretvara taj niz obaveza u jednostavniji, pregledniji dogovor.</p>
      <p>Uz Viastro dugoročni najam za firme, preduzetnike i fizička lica, koristite vozilo koje odgovara vašem poslu, dok o registraciji, osiguranju, redovnom održavanju, asistenciji na putu i zamenskom vozilu brine naš tim. Vaša firma dobija mobilnost, a vi jasniju sliku mesečnih troškova.</p>

      <h3>Šta je dugoročni najam automobila?</h3>
      <p>Dugoročni najam automobila, poznat i kao operativni rent, namenjen je svima kojima je vozilo potrebno kontinuirano, a ne žele da ga kupuju i samostalno upravljaju svakim troškom. Umesto većeg početnog ulaganja, dogovarate mesečnu ratu i paket prema realnim potrebama vašeg posla. Tako vozni park postaje usluga koja podržava poslovanje, a ne dodatni projekat kojim morate da se bavite.</p>

      <h3>Zašto firme i pravna lica biraju rentu vozila na duži period?</h3>
      <ul>
        <li><strong>Kapital ostaje u poslu:</strong> bez kupovine vozila i vezivanja sredstava u imovinu, budžet može da ostane usmeren na rast, zaposlene i projekte.</li>
        <li><strong>Jedna mesečna cena:</strong> registracija, kasko osiguranje, redovni servisi, održavanje i pomoć na putu 24/7 deo su paketa, pa je planiranje troškova jednostavnije.</li>
        <li><strong>Manje zastoja:</strong> kada je vozilo van upotrebe zbog kvara, obezbeđujemo zamensko vozilo u najkraćem roku kako bi tim ostao pokretan.</li>
        <li><strong>Flota po meri:</strong> broj i tip vozila mogu da prate promene u vašem poslovanju - bilo da širite tim, uvodite novu terensku ekipu ili vam je potreban drugačiji model.</li>
        <li><strong>Pouzdan utisak:</strong> nova i uredno održavana vozila zaposlenima daju sigurnost, a vašim klijentima profesionalan prvi utisak.</li>
      </ul>

      <h3>Ko najviše koristi dugoročni najam za firme?</h3>
      <p>Renta vozila za pravna lica posebno ima smisla za komercijaliste i terenske timove, IT kompanije i startapove, građevinske i logističke firme, agencije i servisne timove. Zajedničko im je da automobil mora da bude spreman onda kada je potreban. Dugoročni najam je jednako praktičan i za preduzetnike, freelancere i pojedince koji žele pouzdano vozilo bez brige o registraciji i servisima.</p>

      <h3>Kako odabrati vozilo za dugoročni najam?</h3>
      <p>Najbolji izbor ne mora da bude najveći automobil - već onaj koji prati vaš svakodnevni ritam. Za gradsku vožnju i česte sastanke praktičan je kompaktan model. Za više kilometara, putovanja i reprezentativne posete klijentima, limuzina ili veći SUV mogu pružiti dodatni komfor i prostor. Ako prevozite opremu ili često idete na teren, važni su kapacitet prtljažnika, preglednost i sigurnost u vožnji.</p>
      <p>Pogledajte <a href="/sr/vozila">naša vozila za najam</a>, uporedite modele koji su dostupni u Viastro ponudi i pošaljite nam šta vam je potrebno. Na osnovu broja vozila, načina korišćenja i trajanja najma pripremamo ponudu prilagođenu vašoj firmi.</p>

      <h3>Tri pitanja pre nego što zatražite ponudu</h3>
      <ol>
        <li><strong>Koliko vozila i za kakve relacije vam treba?</strong> Navedite da li su u pitanju gradske vožnje, međugradski sastanci, teren ili kombinacija.</li>
        <li><strong>Ko će koristiti vozila?</strong> Potrebe jednog direktora, prodajnog tima i servisne ekipe nisu iste - zato je važno da se model prilagodi vozaču i poslu.</li>
        <li><strong>Šta želite da prepustite partneru?</strong> Kod Viastro dugoročnog najma, briga o registraciji, osiguranju, servisima i asistenciji ostaje na nama, dok vi zadržavate fokus na poslovanju.</li>
      </ol>

      <h3>Vaš vozni park bez nepotrebnog opterećenja</h3>
      <p>Dugoročni najam nije samo način da dođete do automobila. To je način da poslovna mobilnost bude predvidiva, pouzdana i jednostavnija za upravljanje. Ako razmišljate o dugoročnom najmu vozila u Beogradu ili širom Srbije, Viastro je tu da pripremi fleksibilnu ponudu prema potrebama vašeg tima.</p>
      <p><strong>Spremni za sledeći korak?</strong> Pogledajte <a href="/sr/vozila">izbor Viastro vozila</a> ili <a href="/sr/dugorocni-najam">pošaljite upit za dugoročni najam</a>. Vi vozite, mi brinemo o svemu ostalom.</p>
    `,
    imageUrl: "/dugorocni-najam-viastro.webp",
    date: "15. avgust 2026.",
    datetime: "2026-08-15",
    tags: [
      "Dugoročni najam vozila",
      "Dugoročni najam za firme",
      "Renta vozila za pravna lica",
      "Operativni rent",
      "Poslovni najam vozila",
      "Vozni park za firme",
      "Rent a car Beograd",
    ],
  },
  {
    id: 1,
    title:
      "Letovanje na moru 2026 - Put na Jadran sa Viastro rent a car",
    href: "/vesti/letovanje-na-moru-sa-viastro-rent-a-car",
    slug: "letovanje-na-moru-sa-viastro-rent-a-car",
    description:
      "Planirate letovanje na moru? Crna Gora, Hrvatska i Grčka su na dohvat ruke automobilom. Uz Viastro rent a car stižete fleksibilno i bezbrižno - klimatizovana vozila, neograničeni kilometri, full kasko i 24/7 asistencija.",
    content: `
      <h2>Letovanje na moru sa Viastro rent a car</h2>
      <p>Leto je vreme za more, sunce i slobodu kretanja. Umesto čekanja autobusa i fiksnih termina, sopstvenim automobilom birate rutu, pauze i destinacije - od Budve i Kotora do Halkidikija i Makarske. Sa Viastro rent a car putovanje počinje u Beogradu ili na aerodromu, a vi uživate od prvog kilometra.</p>

      <h3>Gde na more ovog leta?</h3>
      <ul>
        <li><strong>Crna Gora (Budva, Herceg Novi, Kotor):</strong> Najbliže more za vožnju iz Beograda - oko 6-7 sati. Idealno za porodično letovanje i kratke pauze na putu.</li>
        <li><strong>Hrvatska (Makarska, Split, Dubrovnik):</strong> Jadranska rivijera, kristalno more i bogat gastronomski doživljaj. Automobil vam daje slobodu da menjate plaže svaki dan.</li>
        <li><strong>Grčka (Halkidiki, Tasos):</strong> Duža vožnja, ali nagrada je duga sezona, lepe plaže i odličan odnos cene i kvaliteta smeštaja.</li>
        <li><strong>Albanija (Drač, Vlora):</strong> Rastuća destinacija sa pristupačnim cenama i manje gužve van vrhunca sezone.</li>
      </ul>

      <h3>Zašto rent a car za letovanje?</h3>
      <ul>
        <li><strong>Fleksibilnost:</strong> Polazak kada vama odgovara, bez zavisnosti od linija i prenosa.</li>
        <li><strong>Komfor na putu:</strong> Klima, prostor za kofere i dodatnu opremu, neograničeni kilometri.</li>
        <li><strong>Sigurnost:</strong> Full kasko osiguranje i 24/7 asistencija tokom celog putovanja.</li>
        <li><strong>Istraživanje:</strong> Lako stižete do manjih plaža, nacionalnih parkova i noćnih izleta.</li>
      </ul>

      <h3>Brzi plan za letovanje</h3>
      <ol>
        <li><strong>Dan 1:</strong> Preuzmite vozilo u Beogradu ili na aerodromu, krenite ranije i planirajte pauze na putu.</li>
        <li><strong>Dan 2-6:</strong> Plaže ujutru, lokalna kuhinja i izleti duž obale - Kotor, Sveti Stefan, nacionalni parkovi ili ostrvske ture.</li>
        <li><strong>Poslednji dan:</strong> Opustite se uz more, krenite popodne i vratite vozilo bez stresa.</li>
      </ol>

      <p><strong>Rezervišite na vreme:</strong> Letnja sezona brzo popunjava vozni park. Obezbedite automobil ranije. Kontakt: <a href="https://viastro.rs" target="_blank">www.viastro.rs</a> ili <a href="tel:+38169656555">069/656-555</a>.</p>
    `,
    imageUrl: "/sea-summer.webp",
    date: "Avgust 6, 2026",
    datetime: "2026-08-06",
    tags: [
      "Letovanje na moru",
      "Putovanje na more",
      "Crna Gora",
      "Budva",
      "Hrvatska",
      "Grčka",
      "Rent a car Beograd",
      "Jadran",
    ],
  },
  {
    id: 2,
    title:
      "Novogodišnji i božićni odmor na planinama Srbije - Ski sezona sa Viastro rent a car",
    href: "/vesti/novogodisnji-i-bozicni-odmor-na-planinama-srbije",
    slug: "novogodisnji-i-bozicni-odmor-na-planinama-srbije",
    description:
      "Želite praznični odmor na planini za Novu godinu ili Božić? Kopaonik, Zlatibor i Stara planina su u punoj ski sezoni, a uz Viastro rent a car stižete brže i sigurnije - sa opremom za sneg, punim kasko osiguranjem i 24/7 asistencijom.",
    content: `
      <h2>Novogodišnji i božićni odmor na planinama Srbije</h2>
      <p>Praznici su idealno vreme da se sklonite iz gužve i provedete nekoliko dana na snegu. Ski centri su u punom pogonu, hoteli i apartmani nude praznične pakete, a uz dobar automobil stižete bez stresa - čak i kada padne novi sneg.</p>

      <h3>Gde da idete za praznike?</h3>
      <ul>
        <li><strong>Kopaonik:</strong> Najveći broj staza, noćno skijanje i bogat apres-ski program.</li>
        <li><strong>Zlatibor:</strong> Porodična atmosfera, novo gondola iskustvo i obilje šetnji.</li>
        <li><strong>Stara planina:</strong> Šire staze, manje gužve i autentična priroda istočne Srbije.</li>
        <li><strong>Tara i Divčibare:</strong> Za mirniji odmor, šetnje i sanjkanje sa decom.</li>
      </ul>

      <h3>Šta čini razliku?</h3>
      <ul>
        <li><strong>Sigurnost na putu:</strong> Zimske gume, lanci i kasko osiguranje uključeni.</li>
        <li><strong>Fleksibilnost:</strong> Preuzimanje u Beogradu ili na aerodromu, povratak gde vama odgovara.</li>
        <li><strong>Prostor za opremu:</strong> SUV i karavani sa dovoljno mesta za ski opremu i kofere.</li>
      </ul>

      <h3>Brzi plan za praznične dane</h3>
      <ol>
        <li><strong>Dan 1:</strong> Preuzmite vozilo, krenite ranije da izbegnete gužve na magistralama.</li>
        <li><strong>Dan 2-3:</strong> Ski dan + wellness/SPA uveče, lokalna kuhinja i praznična atmosfera.</li>
        <li><strong>Dan 4:</strong> Kratka šetnja ili sankanje, povratak popodne.</li>
      </ol>

      <p><strong>Rezervišite na vreme:</strong> Praznici brzo pune kapacitete, zato obezbedite vozilo ranije. Kontakt: <a href="https://viastro.rs" target="_blank">www.viastro.rs</a> ili <a href="tel:+38169656555">069/656-555</a>.</p>
    `,
    imageUrl: "/mount.webp",
    date: "Decembar 15, 2025",
    datetime: "2025-12-15",
    tags: [
      "Nova godina planine",
      "Božić putovanje",
      "Ski sezona Srbija",
      "Kopaonik",
      "Zlatibor",
      "Stara planina",
      "Rent a car Beograd",
      "Zimske gume",
    ],
  },
  {
    id: 3,
    slug: "vikend-na-kopaoniku-planinska-avantura-uz-viastro-rent-a-car",
    title: "Vikend na Kopaoniku - Planinska avantura uz Viastro rent a car",
    href: "/vesti/vikend-na-kopaoniku-planinska-avantura-uz-viastro-rent-a-car",
    description:
      "Otkrijte čari najpoznatijeg srpskog planinskog centra. Ako tražite beg od gradske gužve i svakodnevnog tempa, Kopaonik je savršena vikend destinacija - tokom cele godine. Od zimskih sportova do letnjih šetnji kroz borove šume, ovaj planinski biser nudi iskustva koja oduševljavaju i domaće i strane goste. A uz Viastro rent a car, vaše putovanje počinje bez stresa - udobno, sigurno i uz potpunu slobodu kretanja.",
    content: `
      <h2>Vikend na Kopaoniku - Planinska avantura uz Viastro rent a car</h2>
      <p>Ako tražite beg od gradske gužve i svakodnevnog tempa, Kopaonik je savršena vikend destinacija - bilo da idete na skijanje, planinarenje ili samo uživanje u prirodi i SPA centrima. A da bi put bio podjednako prijatan kao i boravak, pravo rešenje je iznajmljivanje vozila koje odgovara vašim potrebama. Viastro rent a car vam nudi vozila koja su idealna za put do planine - udobna, pouzdana i sa punim kasko osiguranjem.</p>

      <h3>Zašto Kopaonik za vikend?</h3>
      <ol>
        <li><strong>Brza dostupnost:</strong><br>
          Smešten na oko 280 km od Beograda, Kopaonik je idealan za trodnevni odmor. Uz automatski menjač i tempomat, putovanje postaje pravo uživanje.
        </li>
        <li><strong>Aktivnosti tokom cele godine:</strong>
          <ul>
            <li><strong>Zimi:</strong> više od 55 km ski staza, noćno skijanje, adrenalinski sadržaji</li>
            <li><strong>Leti:</strong> pešačke ture, bajs po planinskim stazama, zip line, bazeni na otvorenom</li>
            <li><strong>Tokom cele godine:</strong> luksuzni SPA centri, etno restorani, panoramski pogledi</li>
          </ul>
        </li>
        <li><strong>Širok izbor smeštaja:</strong><br>
          Od hotela sa 5 zvezdica do pristupačnih apartmana - Kopaonik ima opcije za svaki budžet.
        </li>
      </ol>

      <h3>Zašto iznajmiti vozilo kod Viastro?</h3>
      <ul>
        <li><strong>Komfor i sigurnost:</strong> Svi naši automobili su redovno servisirani, klimatizovani i potpuno opremljeni za duža putovanja.</li>
        <li><strong>Fleksibilni paketi:</strong> Najam već od 3 dana sa neograničenim kilometrima - savršeno za vikend planine.</li>
        <li><strong>Puna pokrivenost:</strong> Full kasko osiguranje, 24h asistencija, i mogućnost dodatne opreme (nosač za ski, lanaca, dečje sedište).</li>
        <li><strong>Brza i jednostavna rezervacija:</strong> Kontaktirajte nas putem sajta <a href="https://viastro.rs" target="_blank">www.viastro.rs</a> ili direktno na broj <a href="tel:+38169656555">069/656-555</a>.</li>
      </ul>

      <h3>Plan puta - predlog:</h3>
      <ul>
        <li><strong>Petak (polazak):</strong> Preuzmite vozilo i uputite se ka Kopaoniku. Preporučena ruta: Beograd - Kruševac - Brus - Kopaonik.</li>
        <li><strong>Subota:</strong> Uživajte u sportskim aktivnostima, prirodi i domaćoj kuhinji.</li>
        <li><strong>Nedelja:</strong> Opuštanje u SPA centru i povratak uveče.</li>
      </ul>

      <p><strong>Viastro - Your Journey Starts Here.</strong><br>
      Za sve vas koji želite slobodu da istražujete Srbiju sopstvenim tempom, Viastro rent a car nudi pouzdana vozila i maksimalnu fleksibilnost.</p>
    `,
    imageUrl: "/kop.webp",
    date: "Maj 5, 2025",
    datetime: "2020-03-16",
    tags: [
      "Kopaonik",
      "Rent a car Beograd",
      "Iznajmljivanje automobila",
      "Skijanje Srbija",
      "Planinska turistika",
      "Vikend izleti",
      "Car rental Beograd",
      "Auto najam",
    ],
  },
  {
    id: 4,
    title: "Đerdap Nacionalni Park - Gvozdena kapija prirode i istorije",
    href: "/vesti/djerdap-nacionalni-park-gvozdena-kapija-prirode-i-istorije",
    slug: "djerdap-nacionalni-park-gvozdena-kapija-prirode-i-istorije",
    description:
      "Ako tražite vikend avanturu koja spaja prirodne lepote, arheološka čuda i panoramske vožnje, Đerdap Nacionalni Park je pravi izbor. Smešten duž desne obale Dunava, od Golubačke tvrđave do Donjeg Milanovca, ovaj park nudi spektakularne pejzaže, uključujući najdublji deo reke (82 m) i najuzaniji prolaz (150 m) u Evropi.",
    content: `
      <h2>Đerdap Nacionalni Park - Gvozdena kapija prirode i istorije</h2>
      <p>Ako tražite vikend avanturu koja spaja prirodne lepote, arheološka čuda i panoramske vožnje, Đerdap Nacionalni Park je pravi izbor. Smešten duž desne obale Dunava, od Golubačke tvrđave do Donjeg Milanovca, ovaj park nudi spektakularne pejzaže, uključujući najdublji deo reke (82 m) i najuzaniji prolaz (150 m) u Evropi.</p>

      <h3>Šta videti i doživeti:</h3>
      <ul>
        <li><strong>Golubačka tvrđava:</strong> Impozantna srednjovekovna tvrđava na ulazu u Đerdapsku klisuru.</li>
        <li><strong>Lepenski Vir:</strong> Arheološko nalazište staro preko 11.000 godina.</li>
        <li><strong>Vidikovci Veliki i Mali Štrbac:</strong> Pružaju nezaboravne poglede na Dunav.</li>
        <li><strong>Tabula Traiana:</strong> Rimski natpis uklesan u stenu.</li>
      </ul>

      <h3>Kako doći:</h3>
      <p>Iz Beograda, putovanje traje oko 3,5 sata. Preporučuje se ruta preko Požarevca i Velikog Gradišta, sa pauzom kod Golubačke tvrđave.</p>

      <h3>Zašto izabrati Viastro rent a car:</h3>
      <p>Naši SUV modeli, poput <strong>Peugeot 3008 GT Line</strong>, idealni su za vožnju kroz klisure. Uz <strong>full kasko osiguranje</strong> i <strong>neograničene kilometre</strong>, možete bezbrižno istraživati sve što Đerdap nudi.</p>
    `,
    imageUrl: "/sargan.webp",
    date: "3 Maj, 2025",
    datetime: "2020-03-16",
    tags: [
      "Đerdap",
      "Rent a car Beograd",
      "Nacionalni park Srbija",
      "Putovanja Srbijom",
      "Iznajmljivanje automobila",
      "Turističke destinacije",
      "Dunav",
      "Car rental",
    ],
  },
  {
    id: 5,
    title: "Mokra Gora i Šarganska osmica - Putovanje kroz vreme i prirodu",
    href: "/vesti/mokra-gora-i-sarganska-osmica-putovanje-kroz-vreme-i-prirodu",
    slug: "mokra-gora-i-sarganska-osmica-putovanje-kroz-vreme-i-prirodu",
    content: `
      <h2>Mokra Gora i Šarganska osmica - Putovanje kroz vreme i prirodu</h2>
      <p>Mokra Gora je destinacija koja spaja prirodne lepote, kulturnu baštinu i jedinstvene turističke atrakcije. Vožnja Šarganskom osmicom, uskom prugom koja vijuga kroz planinske predele, pruža nezaboravan doživljaj.</p>

      <h3>Šta ne propustiti:</h3>
      <ul>
        <li><strong>Šarganska osmica:</strong> Vožnja istorijskom prugom koja pravi oblik broja osam.</li>
        <li><strong>Drvengrad:</strong> Etno-selo koje je izgradio Emir Kusturica.</li>
        <li><strong>Priroda Mokre Gore:</strong> Idealna za planinarenje i uživanje u netaknutoj prirodi.</li>
      </ul>

      <h3>Kako doći:</h3>
      <p>Mokra Gora se nalazi oko 200 km jugozapadno od Beograda. Putovanje traje oko 3,5 sata, a preporučena ruta vodi preko Užica.</p>

      <h3>Viastro rent a car - Vaš partner za putovanja:</h3>
      <p>Naša vozila su savršena za planinske puteve i duže vožnje. Uz <strong>automatski menjač</strong>, <strong>klimatizaciju</strong> i <strong>dodatnu opremu</strong>, vaše putovanje će biti udobno i sigurno.</p>
    `,
    description:
      "Mokra Gora je destinacija koja spaja prirodne lepote, kulturnu baštinu i jedinstvene turističke atrakcije. Vožnja Šarganskom osmicom, uskom prugom koja vijuga kroz planinske predele, pruža nezaboravan doživljaj.",
    imageUrl: "/djerdap.webp",
    date: "1 Maj, 2025",
    datetime: "2020-03-16",
    tags: [
      "Mokra Gora",
      "Rent a car Beograd",
      "Šarganska osmica",
      "Zlatibor",
      "Iznajmljivanje automobila",
      "Kultura Srbije",
      "Turizam",
      "Auto najam",
    ],
  },
];

export const postsEn = [
  {
    id: 7,
    title:
      "New Year Road Trip from Belgrade: Sarajevo - Konjic - Mostar by Skoda Octavia",
    href: "/vesti/novogodisnja-tura-sarajevo-konjic-mostar",
    slug: "novogodisnja-tura-sarajevo-konjic-mostar",
    description:
      "See Sarajevo, Konjic, Mostar, and Blagaj in 2 or 3 days, with your own group and without the rush. A New Year and Christmas route from Belgrade with costs per person and border tips, driving a Skoda Octavia from Viastro.",
    keywords:
      "New Year trips from Belgrade, tours from Belgrade, Sarajevo Mostar road trip, Sarajevo and Mostar in 2 days, New Year 2027, Belgrade to Sarajevo by car, Belgrade to Mostar by car, Skoda Octavia rental Belgrade",
    content: `
      <h2>Sarajevo, Konjic, and Mostar for the holidays, on your own schedule</h2>
      <p>Once New Year's Eve is over, many people in Belgrade join short organized tours. Sarajevo and Mostar are among the best choices: close enough for a long weekend, different enough to feel like a real journey. An organized tour comes with a fixed departure time, a fixed list of stops, and a van seat next to people you have never met.</p>
      <p>You can drive the same route yourself. Gather friends or family, pick up a <strong><a href="/en/vozila#vozilo-14">Skoda Octavia</a></strong>, and stop where you like: another coffee in Baščaršija, a viewpoint above the Neretva, or a lunch that is not limited to 40 minutes. Below is a ready-made plan with distances, costs, and what to arrange before the border.</p>

      <h3>The route at a glance</h3>
      <ul>
        <li><strong>Belgrade - Sarajevo:</strong> around 300 km, 5 to 6 hours with a break and the border, depending on the crossing and traffic.</li>
        <li><strong>Sarajevo - Konjic - Mostar:</strong> around 130 km, a little over 2 hours of driving through the Neretva valley.</li>
        <li><strong>Mostar - Blagaj:</strong> about twenty minutes by car.</li>
        <li><strong>Back to Belgrade:</strong> the longest leg, so allow 7 to 8 hours.</li>
      </ul>

      <h3>Day 1: Sarajevo</h3>
      <p>Leave around 7 am and you are in Sarajevo for lunch. Park the car and continue on foot, because that is the best way to see the old town. Baščaršija, the Sebilj fountain, the Gazi Husrev-beg Mosque, and the Latin Bridge are minutes apart. Try ćevapi in fresh somun bread, then traditional coffee served in a džezva.</p>
      <p>Before sunset, walk up to the Yellow Fortress. The whole city lies in the valley below, and in winter the first lights come on at around half past four.</p>

      <h3>Day 2: Konjic, the Neretva, and Mostar</h3>
      <p>The road south from Sarajevo is the reason to go by car rather than by bus. The first stop is Konjic, with its Ottoman-era stone bridge over the Neretva. Next comes Lake Jablanica, then a canyon where the road follows the river almost all the way to Mostar. Jablanica is known for spit-roasted lamb, which makes it a natural lunch stop.</p>
      <p>In Mostar, stroll through the Kujundžiluk bazaar and cross the Old Bridge, rebuilt in 2004 and listed by UNESCO. The best photo of the bridge is from the riverbank below it. January has none of the summer crowds, so the town is far more pleasant to walk around.</p>

      <h3>Blagaj and the drive home: 2 or 3 days?</h3>
      <p>Blagaj is a short detour from Mostar: a dervish house set right against the cliff, at the spring of the Buna river. If you only have two days, leave Sarajevo early, see Mostar by early afternoon, and expect to reach Belgrade late in the evening.</p>
      <p><strong>We recommend three days.</strong> Stay the night in Mostar, visit Blagaj in the morning, and drive back without rushing, mostly in daylight. Better still, share the driving between two people, both named in the rental agreement.</p>

      <h3>Why the Skoda Octavia</h3>
      <p>A trip like this calls for a car that is comfortable on the open road, easy to park in town, and roomy enough for everyone's bags. In our fleet, the Octavia offers the best balance of space and price for it.</p>
      <ul>
        <li><strong>A 600-litre boot:</strong> suitcases, winter coats, and souvenirs for four fit without anything on your lap.</li>
        <li><strong>Automatic gearbox:</strong> a real difference in a border queue and on the hills around Sarajevo.</li>
        <li><strong>Proper rear space:</strong> five seats, and four adults travel in genuine comfort.</li>
        <li><strong>Unlimited mileage:</strong> take the detour to a viewpoint or to Počitelj without counting kilometers.</li>
      </ul>

      <h3>What it costs per person</h3>
      <p>At the prices valid on the day of publishing, the Octavia is €65 per day for 1 to 2 days and €60 per day for 3 to 7 days. The cross-border permission is €48 per rental.</p>
      <ul>
        <li><strong>2 days:</strong> €130 + €48 = €178, or €44.50 per person for a group of four.</li>
        <li><strong>3 days:</strong> €180 + €48 = €228, or €57 per person for a group of four.</li>
      </ul>
      <p>Add fuel, tolls, accommodation, and food. A deposit for the car is also held on your card and released after the rental ends. You can see the exact price for your dates right away in the <a href="/en/rezervacija">online booking</a>.</p>

      <h3>Before you go: the border and winter conditions</h3>
      <ol>
        <li><strong>Permission to leave Serbia:</strong> driving to Sarajevo and Mostar requires our written consent. Add the Cross Border Permission to your extras when you book.</li>
        <li><strong>Documents:</strong> check that your passport or ID card is valid and whether you need a visa for this route. Bring your driving licence and the car's papers.</li>
        <li><strong>Winter equipment:</strong> check the tyres and snow chains with us at pickup. Look at road conditions and the forecast before you leave, especially for the mountain passes.</li>
        <li><strong>Money:</strong> the currency is the convertible mark. Cards are widely accepted, but cash helps for parking and small shops.</li>
        <li><strong>Picking up the car:</strong> for an early start, collect it the day before. Our office is open Monday to Saturday, 8 am to 5 pm; please arrange holiday pickups in advance.</li>
      </ol>

      <h3>Only have a day or a weekend? Two more ideas</h3>
      <ul>
        <li><strong>Mokra Gora and Šargan:</strong> a winter postcard without crossing a border. Read <a href="/en/vesti/mokra-gora-i-sarganska-osmica-putovanje-kroz-vreme-i-prirodu">our Mokra Gora guide</a>.</li>
        <li><strong>Snow and skiing:</strong> Kopaonik, Zlatibor, and Stara Planina are in our <a href="/en/vesti/novogodisnji-i-bozicni-odmor-na-planinama-srbije">guide to holidays in Serbia's mountains</a>.</li>
      </ul>

      <h3>Frequently asked questions</h3>
      <p><strong>Can I take a rental car to Sarajevo and Mostar?</strong> Yes, with the Cross Border Permission we issue before you leave.</p>
      <p><strong>Are two days enough for Sarajevo and Mostar?</strong> Yes for the main sights, but the second day is long. Take three if you can.</p>
      <p><strong>When should I book for New Year and Christmas?</strong> As soon as you know your dates. Holiday slots fill up first.</p>

      <p><strong>Your group is ready and so is the route.</strong> <a href="/en/rezervacija">Book the Skoda Octavia</a> for your dates or browse <a href="/en/vozila">all Viastro vehicles</a>. For questions about the border or pickup, <a href="/en/kontakt">get in touch</a>.</p>
    `,
    imageUrl: "/novogodisnja-tura-sarajevo-mostar-skoda-octavia.webp",
    date: "December 20, 2026",
    datetime: "2026-12-20",
    tags: [
      "Tours from Belgrade",
      "New Year 2027",
      "Sarajevo and Mostar",
      "Skoda Octavia",
      "Rent a car Belgrade",
    ],
  },
  {
    id: 6,
    title:
      "Long-Term Rental of the Skoda Superb 2026 - Business Car Hire",
    href: "/vesti/dugorocni-najam-skoda-superb",
    slug: "dugorocni-najam-skoda-superb",
    description:
      "Black Skoda Superb 2026 for long-term rental and business vehicle hire in Belgrade. A sedan for companies and entrepreneurs, with registration, insurance, maintenance, and a replacement car in one monthly fee.",
    keywords:
      "long-term car rental, business vehicle rental, long-term vehicle lease, Skoda Superb long-term rental, Skoda Superb 2026, corporate car rental Belgrade, executive sedan rental",
    content: `
      <h2>Long-term rental of the Skoda Superb: an executive sedan without buying a car</h2>
      <p>When a car is part of the job, comfort and first impressions show up at every meeting. The black Skoda Superb 2026 combines sedan space, an automatic gearbox, and a diesel engine suited to city days and longer trips. Long-term rental gives a company that car without an upfront purchase and without managing registration, insurance, and servicing on its own.</p>
      <p>Viastro long-term rental is for companies, entrepreneurs, and individuals who need a Superb for months, not just a weekend. You drive. Registration, comprehensive insurance, routine maintenance, 24/7 roadside assistance, and a replacement vehicle stay with us.</p>

      <h3>Why the Superb fits business vehicle rental</h3>
      <p>Business vehicle rental makes sense when the car has to keep up with meetings, client visits, and travel between cities. The black Skoda Superb 2026 is built for that role: room for passengers and luggage, comfort on longer drives, and a composed look outside an office or hotel.</p>
      <ul>
        <li><strong>A professional presence:</strong> a current black sedan looks right for a meeting, an airport pickup, or a client visit.</li>
        <li><strong>Comfort on longer routes:</strong> the automatic gearbox and diesel engine suit both daily driving and intercity trips.</li>
        <li><strong>Room for work:</strong> space for passengers, samples, equipment, or luggage.</li>
        <li><strong>One car, a clear cost:</strong> instead of buying and covering surprise bills, you agree a monthly fee around how long and how you use the car.</li>
      </ul>

      <h3>What a long-term vehicle lease includes</h3>
      <p>A Viastro long-term vehicle lease is more than handing over the keys for a month. The monthly cost replaces a list of separate obligations. With the Skoda Superb, the company uses the sedan and our team looks after the car.</p>
      <ul>
        <li><strong>Registration and insurance:</strong> both are part of the agreement, including comprehensive cover.</li>
        <li><strong>Routine maintenance:</strong> servicing stays with us, so the car is not waiting on paperwork.</li>
        <li><strong>24/7 roadside assistance:</strong> support is included in the city and on longer routes.</li>
        <li><strong>A replacement vehicle:</strong> if the Superb is briefly unavailable, we arrange a substitute so work can continue.</li>
        <li><strong>No purchase and no depreciation:</strong> capital stays in the business, and the car is used for as long as it is needed.</li>
      </ul>

      <h3>Who the Superb long-term rental is for</h3>
      <p>Directors and owners, sales teams that spend the day in meetings, and companies that need one representative car for clients use this model most often. It is equally practical for an entrepreneur who wants a premium sedan without a loan, a lease, or service admin.</p>
      <p>If you need more than one vehicle, the Superb can sit alongside a wider fleet. Smaller cars cover city rounds, and the sedan stays for longer trips and client visits.</p>

      <h3>How to request an offer</h3>
      <p>Tell us how long you need the car, who will drive it, and whether the use is city driving, intercity meetings, or both. We prepare a Skoda Superb long-term rental offer from that.</p>
      <p><strong>Ready for the next step?</strong> Browse <a href="/en/vozila">Viastro vehicles</a> or <a href="/en/dugorocni-najam">send a long-term rental inquiry</a>. We tailor business vehicle rental to the rhythm of your team.</p>
    `,
    imageUrl: "/dugorocni-najam-skoda-superb.webp",
    date: "November 9, 2026",
    datetime: "2026-11-09",
    tags: [
      "Long-term car rental",
      "Business vehicle rental",
      "Skoda Superb",
      "Rent a car Belgrade",
    ],
  },
  {
    id: 0,
    title:
      "Long-Term Car Rental for Businesses - Make Your Fleet Work for You",
    href: "/vesti/dugorocni-najam-vozila-za-firme",
    slug: "dugorocni-najam-vozila-za-firme",
    description:
      "Learn how long-term vehicle rental gives businesses a predictable monthly cost that can include registration, insurance, routine maintenance, roadside assistance, and a replacement vehicle.",
    keywords:
      "long term car rental Serbia, business car rental Belgrade, company vehicle rental, corporate fleet rental, operational car rental, long term rent a car Belgrade",
    content: `
      <h2>Long-Term Car Rental for Businesses: less administration, more time for work</h2>
      <p>A business vehicle is rarely just a vehicle. For a sales representative it is an office on wheels, for a service team it is how they reach clients, and for an entrepreneur it is the confidence that work will not stop when a car needs attention. Buying a vehicle, however, creates a chain of obligations: upfront investment, registration, insurance, routine maintenance, tyres, unexpected repairs, and depreciation. Long-term car rental turns that chain into a clearer, simpler arrangement.</p>
      <p>With Viastro long-term rental for companies, entrepreneurs, and individuals, you use a vehicle suited to your needs while our team takes care of registration, insurance, routine maintenance, roadside assistance, and a replacement vehicle. Your business stays mobile and your monthly costs are easier to plan.</p>

      <h3>What is long-term car rental?</h3>
      <p>Long-term car rental, also known as operational rental, is for anyone who needs a vehicle continuously but does not want to buy one and manage every related cost. Rather than a large upfront investment, you arrange a monthly fee and package around real business needs. Your fleet becomes a service that supports the business instead of another project to manage.</p>

      <h3>Why do companies choose long-term vehicle rental?</h3>
      <ul>
        <li><strong>Capital stays in the business:</strong> without buying vehicles and tying up funds in assets, the budget can remain focused on growth, people, and projects.</li>
        <li><strong>One predictable monthly cost:</strong> registration, comprehensive insurance, regular servicing, maintenance, and 24/7 roadside assistance are included in the package.</li>
        <li><strong>Less downtime:</strong> if a vehicle is unavailable due to a breakdown, we provide a replacement vehicle as quickly as possible.</li>
        <li><strong>A fleet tailored to you:</strong> the number and type of vehicles can follow changes in your business.</li>
      </ul>

      <h3>Choose a vehicle that matches your workday</h3>
      <p>The best choice is not necessarily the largest car, but the one that suits your daily routine. A compact model is practical for city driving and frequent meetings. For longer trips and client visits, a sedan or SUV can offer extra comfort and space. Browse <a href="/en/vozila">our available vehicles</a> and tell us how your team uses them so we can prepare a tailored proposal.</p>

      <h3>A fleet without unnecessary burden</h3>
      <p>Long-term rental is more than a way to get a car. It is a way to keep business mobility predictable, reliable, and easier to manage. Explore <a href="/en/vozila">Viastro vehicles</a> or <a href="/en/dugorocni-najam">send a long-term rental inquiry</a> and let us create a flexible offer for your team.</p>
    `,
    imageUrl: "/dugorocni-najam-viastro.webp",
    date: "August 15, 2026",
    datetime: "2026-08-15",
    tags: [
      "Long-term car rental",
      "Business car rental",
      "Corporate fleet rental",
      "Operational rental",
      "Rent a car Belgrade",
    ],
  },
  {
    id: 1,
    title:
      "Summer Holiday by the Sea 2026 - Adriatic Road Trip with Viastro",
    href: "/vesti/letovanje-na-moru-sa-viastro-rent-a-car",
    slug: "letovanje-na-moru-sa-viastro-rent-a-car",
    description:
      "Planning a summer holiday by the sea? Montenegro, Croatia, and Greece are within easy driving distance. With Viastro rent a car you travel freely and stress-free - air-conditioned cars, unlimited mileage, full casco, and 24/7 assistance.",
    content: `
      <h2>Summer Holiday by the Sea with Viastro Rent a Car</h2>
      <p>Summer is for the sea, sun, and freedom to move. Instead of waiting for buses and fixed schedules, your own car lets you choose the route, stops, and destinations - from Budva and Kotor to Halkidiki and Makarska. With Viastro rent a car, the trip starts in Belgrade or at the airport, and you enjoy every kilometer.</p>

      <h3>Where to go this summer?</h3>
      <ul>
        <li><strong>Montenegro (Budva, Herceg Novi, Kotor):</strong> The closest sea drive from Belgrade - about 6-7 hours. Ideal for family holidays and short stops along the way.</li>
        <li><strong>Croatia (Makarska, Split, Dubrovnik):</strong> Adriatic riviera, crystal-clear water, and great food. A car gives you the freedom to change beaches every day.</li>
        <li><strong>Greece (Halkidiki, Thassos):</strong> A longer drive, but you get a long season, beautiful beaches, and excellent value for accommodation.</li>
        <li><strong>Albania (Durrës, Vlora):</strong> A growing destination with affordable prices and fewer crowds outside peak weeks.</li>
      </ul>

      <h3>Why rent a car for your summer trip?</h3>
      <ul>
        <li><strong>Flexibility:</strong> Leave when it suits you - no dependence on bus lines or transfers.</li>
        <li><strong>Comfort on the road:</strong> A/C, space for luggage and extras, unlimited mileage.</li>
        <li><strong>Safety:</strong> Full casco insurance and 24/7 assistance throughout the trip.</li>
        <li><strong>Exploration:</strong> Easy access to quieter beaches, national parks, and evening outings.</li>
      </ul>

      <h3>Quick summer itinerary</h3>
      <ol>
        <li><strong>Day 1:</strong> Pick up the car in Belgrade or at the airport, leave early, and plan rest stops.</li>
        <li><strong>Days 2-6:</strong> Beaches in the morning, local food, and coastal day trips - Kotor, Sveti Stefan, national parks, or island tours.</li>
        <li><strong>Last day:</strong> Relax by the sea, head back in the afternoon, and return the car without stress.</li>
      </ol>

      <p><strong>Book early:</strong> Peak summer fills the fleet fast. Secure your car in advance. Contact: <a href="https://viastro.rs" target="_blank">www.viastro.rs</a> or <a href="tel:+38169656555">069/656-555</a>.</p>
    `,
    imageUrl: "/sea-summer.webp",
    date: "August 6, 2026",
    datetime: "2026-08-06",
    tags: [
      "Summer holiday",
      "Sea vacation",
      "Montenegro",
      "Budva",
      "Croatia",
      "Greece",
      "Car rental Belgrade",
      "Adriatic",
    ],
  },
  {
    id: 2,
    title:
      "New Year & Christmas on Serbia’s Mountains - Ski Season with Viastro",
    href: "/vesti/novogodisnji-i-bozicni-odmor-na-planinama-srbije",
    slug: "novogodisnji-i-bozicni-odmor-na-planinama-srbije",
    description:
      "Planning a cozy mountain holiday for New Year’s or Christmas? Kopaonik, Zlatibor, and Stara Planina are in full ski season. With Viastro rent a car you arrive faster and safer - winter tires, snow chains, full casco, and 24/7 assistance included.",
    content: `
      <h2>New Year & Christmas on Serbia’s Mountains</h2>
      <p>The holidays are perfect for a snowy getaway. Ski resorts are running at full speed, hotels and apartments offer festive packages, and with the right car you arrive stress-free — even after fresh snowfall.</p>

      <h3>Where to go for the holidays?</h3>
      <ul>
        <li><strong>Kopaonik:</strong> Most slopes, night skiing, and lively après-ski.</li>
        <li><strong>Zlatibor:</strong> Family-friendly vibe, the new gondola ride, plenty of walks.</li>
        <li><strong>Stara Planina:</strong> Wide slopes, fewer crowds, authentic eastern Serbia nature.</li>
        <li><strong>Tara & Divčibare:</strong> Calmer stay, forest walks, sledding with kids.</li>
      </ul>

      <h3>What makes the trip smooth?</h3>
      <ul>
        <li><strong>Road safety:</strong> Winter tires, chains, and full insurance included.</li>
        <li><strong>Flexibility:</strong> Pick up in Belgrade or at the airport, return where it suits you.</li>
        <li><strong>Room for gear:</strong> SUVs and wagons with space for skis and luggage.</li>
      </ul>

      <h3>Quick holiday plan</h3>
      <ol>
        <li><strong>Day 1:</strong> Pick up the car, leave early to avoid traffic on main roads.</li>
        <li><strong>Day 2-3:</strong> Ski day + wellness/SPA in the evening, local food and festive mood.</li>
        <li><strong>Day 4:</strong> Short walk or sledding, return in the afternoon.</li>
      </ol>

      <p><strong>Book early:</strong> Holiday dates fill fast — secure your vehicle now. Contact: <a href="https://viastro.rs" target="_blank">www.viastro.rs</a> or <a href="tel:+38169656555">069/656-555</a>.</p>
    `,
    imageUrl: "/mount.webp",
    date: "December 15, 2025",
    datetime: "2025-12-15",
    tags: [
      "New Year travel",
      "Christmas getaway",
      "Serbia ski season",
      "Kopaonik",
      "Zlatibor",
      "Stara Planina",
      "Car rental Belgrade",
      "Winter tires",
    ],
  },
  {
    id: 3,
    slug: "vikend-na-kopaoniku-planinska-avantura-uz-viastro-rent-a-car",
    title: "Weekend on Kopaonik - Mountain Adventure with Viastro Rent a Car",
    href: "/vesti/vikend-na-kopaoniku-planinska-avantura-uz-viastro-rent-a-car",
    description:
      "Discover the charms of Serbia's most famous mountain center. If you're looking for an escape from the city crowds and daily pace, Kopaonik is the perfect weekend destination - all year round. From winter sports to summer walks through pine forests, this mountain gem offers experiences that delight both local and foreign guests. And with Viastro rent a car, your journey starts stress-free - comfortably, safely, and with complete freedom of movement.",
    content: `
      <h2>Weekend on Kopaonik - Mountain Adventure with Viastro Rent a Car</h2>
      <p>If you're looking for an escape from the city crowds and daily pace, Kopaonik is the perfect weekend destination - whether you're going skiing, hiking, or just enjoying nature and SPA centers. And to make the journey as pleasant as the stay, the right solution is to rent a vehicle that suits your needs. Viastro rent a car offers vehicles ideal for the trip to the mountains - comfortable, reliable, and with full casco insurance.</p>

      <h3>Why Kopaonik for the weekend?</h3>
      <ol>
        <li><strong>Quick accessibility:</strong><br>
          Located about 280 km from Belgrade, Kopaonik is ideal for a three-day getaway. With an automatic transmission and cruise control, the journey becomes a real pleasure.
        </li>
        <li><strong>Year-round activities:</strong>
          <ul>
            <li><strong>Winter:</strong> more than 55 km of ski slopes, night skiing, adrenaline activities</li>
            <li><strong>Summer:</strong> hiking tours, mountain biking, zip line, outdoor pools</li>
            <li><strong>All year round:</strong> luxury SPA centers, ethno restaurants, panoramic views</li>
          </ul>
        </li>
        <li><strong>Wide choice of accommodation:</strong><br>
          From 5-star hotels to affordable apartments - Kopaonik has options for every budget.
        </li>
      </ol>

      <h3>Why rent a vehicle from Viastro?</h3>
      <ul>
        <li><strong>Comfort and safety:</strong> All our cars are regularly serviced, air-conditioned, and fully equipped for longer trips.</li>
        <li><strong>Flexible packages:</strong> Rentals from 3 days with unlimited mileage - perfect for a mountain weekend.</li>
        <li><strong>Full coverage:</strong> Full casco insurance, 24h assistance, and the option of additional equipment (ski rack, chains, child seat).</li>
        <li><strong>Quick and easy booking:</strong> Contact us via the website <a href="https://viastro.rs" target="_blank">www.viastro.rs</a> or directly at <a href="tel:+38169656555">069/656-555</a>.</li>
      </ul>

      <h3>Itinerary - suggestion:</h3>
      <ul>
        <li><strong>Friday (departure):</strong> Pick up your vehicle and head to Kopaonik. Recommended route: Belgrade - Kruševac - Brus - Kopaonik.</li>
        <li><strong>Saturday:</strong> Enjoy sports activities, nature, and local cuisine.</li>
        <li><strong>Sunday:</strong> Relax at a SPA center and return in the evening.</li>
      </ul>

      <p><strong>Viastro - Your Journey Starts Here.</strong><br>
      For all of you who want the freedom to explore Serbia at your own pace, Viastro rent a car offers reliable vehicles and maximum flexibility.</p>
    `,
    imageUrl: "/kop.webp",
    date: "May 5, 2025",
    datetime: "2020-03-16",
    tags: [
      "Kopaonik",
      "Car rental Belgrade",
      "Rent a car Serbia",
      "Skiing Serbia",
      "Mountain tourism",
      "Weekend trips",
      "Belgrade car hire",
      "Vehicle rental",
    ],
  },
  {
    id: 4,
    title: "Đerdap National Park - The Iron Gates of Nature and History",
    href: "/vesti/djerdap-nacionalni-park-gvozdena-kapija-prirode-i-istorije",
    slug: "djerdap-nacionalni-park-gvozdena-kapija-prirode-i-istorije",
    description:
      "If you're looking for a weekend adventure that combines natural beauty, archaeological wonders, and scenic drives, Đerdap National Park is the right choice. Located along the right bank of the Danube, from Golubac Fortress to Donji Milanovac, this park offers spectacular landscapes, including the deepest part of the river (82 m) and the narrowest passage (150 m) in Europe.",
    content: `
      <h2>Đerdap National Park - The Iron Gates of Nature and History</h2>
      <p>If you're looking for a weekend adventure that combines natural beauty, archaeological wonders, and scenic drives, Đerdap National Park is the right choice. Located along the right bank of the Danube, from Golubac Fortress to Donji Milanovac, this park offers spectacular landscapes, including the deepest part of the river (82 m) and the narrowest passage (150 m) in Europe.</p>

      <h3>What to see and experience:</h3>
      <ul>
        <li><strong>Golubac Fortress:</strong> An imposing medieval fortress at the entrance to the Đerdap Gorge.</li>
        <li><strong>Lepenski Vir:</strong> An archaeological site over 11,000 years old.</li>
        <li><strong>Veliki and Mali Štrbac Viewpoints:</strong> Offer unforgettable views of the Danube.</li>
        <li><strong>Tabula Traiana:</strong> A Roman inscription carved into the rock.</li>
      </ul>

      <h3>How to get there:</h3>
      <p>From Belgrade, the journey takes about 3.5 hours. The recommended route is via Požarevac and Veliko Gradište, with a stop at Golubac Fortress.</p>

      <h3>Why choose Viastro rent a car:</h3>
      <p>Our SUV models, like the <strong>Peugeot 3008 GT Line</strong>, are ideal for driving through the gorges. With <strong>full casco insurance</strong> and <strong>unlimited kilometers</strong>, you can explore everything Đerdap has to offer carefree.</p>
    `,
    imageUrl: "/sargan.webp",
    date: "May 3, 2025",
    datetime: "2020-03-16",
    tags: [
      "Đerdap",
      "Car rental Belgrade",
      "National Park Serbia",
      "Serbia travel",
      "Belgrade car hire",
      "Tourist destinations",
      "Danube",
      "Vehicle rental",
    ],
  },
  {
    id: 5,
    title: "Mokra Gora and Šargan Eight - A Journey Through Time and Nature",
    href: "/vesti/mokra-gora-i-sarganska-osmica-putovanje-kroz-vreme-i-prirodu",
    slug: "mokra-gora-i-sarganska-osmica-putovanje-kroz-vreme-i-prirodu",
    content: `
      <h2>Mokra Gora and Šargan Eight - A Journey Through Time and Nature</h2>
      <p>Mokra Gora is a destination that combines natural beauty, cultural heritage, and unique tourist attractions. The ride on the Šargan Eight, a narrow-gauge railway that winds through mountainous landscapes, offers an unforgettable experience.</p>

      <h3>What not to miss:</h3>
      <ul>
        <li><strong>Šargan Eight:</strong> A ride on the historic railway that forms a figure-eight.</li>
        <li><strong>Drvengrad (Timber Town):</strong> An ethno-village built by Emir Kusturica.</li>
        <li><strong>Nature of Mokra Gora:</strong> Ideal for hiking and enjoying untouched nature.</li>
      </ul>

      <h3>How to get there:</h3>
      <p>Mokra Gora is located about 200 km southwest of Belgrade. The journey takes about 3.5 hours, and the recommended route is via Užice.</p>

      <h3>Viastro rent a car - Your travel partner:</h3>
      <p>Our vehicles are perfect for mountain roads and longer drives. With an <strong>automatic transmission</strong>, <strong>air conditioning</strong>, and <strong>additional equipment</strong>, your journey will be comfortable and safe.</p>
    `,
    description:
      "Mokra Gora is a destination that combines natural beauty, cultural heritage, and unique tourist attractions. The ride on the Šargan Eight, a narrow-gauge railway that winds through mountainous landscapes, offers an unforgettable experience.",
    imageUrl: "/djerdap.webp",
    date: "May 1, 2025",
    datetime: "2020-03-16",
    tags: [
      "Mokra Gora",
      "Car rental Belgrade",
      "Šargan Eight",
      "Zlatibor",
      "Belgrade car hire",
      "Serbia culture",
      "Tourism",
      "Vehicle rental",
    ],
  },
];

export const postsRu = [
  {
    id: 7,
    title:
      "Новогодний тур из Белграда: Сараево - Коньиц - Мостар на Skoda Octavia",
    href: "/vesti/novogodisnja-tura-sarajevo-konjic-mostar",
    slug: "novogodisnja-tura-sarajevo-konjic-mostar",
    description:
      "Посмотрите Сараево, Коньиц, Мостар и Благай за 2 или 3 дня, своей компанией и без спешки. Маршрут из Белграда на Новый год и Рождество, расходы на человека и советы по границе, на Skoda Octavia от Viastro.",
    keywords:
      "туры из Белграда, тур в Сараево и Мостар из Белграда, Сараево и Мостар за 2 дня, Новый год 2027, куда поехать из Белграда на праздники, Белград Сараево на машине, Белград Мостар на машине, аренда Skoda Octavia Белград",
    content: `
      <h2>Сараево, Коньиц и Мостар на праздники, по вашему расписанию</h2>
      <p>После новогодней ночи многие в Белграде отправляются в короткие организованные туры. Сараево и Мостар - одни из лучших направлений: достаточно близко для длинных выходных и достаточно непохоже, чтобы почувствовать настоящее путешествие. Но у группового тура есть фиксированное время выезда, готовый список остановок и место в микроавтобусе рядом с незнакомыми людьми.</p>
      <p>Тот же маршрут можно проехать самостоятельно. Соберите друзей или семью, возьмите <strong><a href="/ru/vozila#vozilo-14">Skoda Octavia</a></strong> и останавливайтесь там, где хочется: еще на одну чашку кофе на Башчаршии, на смотровой площадке над Неретвой или на обед, который не ограничен 40 минутами. Ниже - готовый план с расстояниями, расходами и тем, что нужно оформить до границы.</p>

      <h3>Маршрут коротко</h3>
      <ul>
        <li><strong>Белград - Сараево:</strong> около 300 км, 5-6 часов с остановкой и границей, в зависимости от перехода и очередей.</li>
        <li><strong>Сараево - Коньиц - Мостар:</strong> около 130 км, чуть больше 2 часов за рулем по долине Неретвы.</li>
        <li><strong>Мостар - Благай:</strong> около двадцати минут на машине.</li>
        <li><strong>Обратно в Белград:</strong> самый длинный отрезок, закладывайте 7-8 часов.</li>
      </ul>

      <h3>День 1: Сараево</h3>
      <p>Выезжайте около 7 утра - и к обеду вы в Сараево. Оставьте машину на парковке и дальше идите пешком: старый город лучше всего смотреть именно так. Башчаршия, фонтан Себиль, мечеть Гази Хусрев-бега и Латинский мост находятся в нескольких минутах друг от друга. Попробуйте чевапи в свежей лепешке сомун, а потом традиционный кофе в джезве.</p>
      <p>Перед закатом поднимитесь к Желтой крепости. Оттуда виден весь город в долине, а зимой первые огни загораются уже около половины пятого.</p>

      <h3>День 2: Коньиц, Неретва и Мостар</h3>
      <p>Дорога от Сараево на юг - главная причина ехать на машине, а не на автобусе. Первая остановка - Коньиц с каменным мостом османской эпохи через Неретву. Дальше Ябланицкое озеро и каньон, где дорога идет вдоль реки почти до самого Мостара. Ябланица известна ягненком на вертеле, так что обедать удобно именно здесь.</p>
      <p>В Мостаре пройдитесь по базару Куюнджилук и перейдите Старый мост, восстановленный в 2004 году и внесенный в список ЮНЕСКО. Лучшее фото моста получается снизу, с берега. В январе нет летних толп, и гулять по городу намного приятнее.</p>

      <h3>Благай и дорога домой: 2 или 3 дня?</h3>
      <p>Благай - небольшой крюк от Мостара: дервишская обитель стоит прямо под скалой, у истока реки Буны. Если у вас только два дня, выезжайте из Сараево рано, посмотрите Мостар до начала второй половины дня и рассчитывайте вернуться в Белград поздно вечером.</p>
      <p><strong>Мы советуем три дня.</strong> Переночуйте в Мостаре, утром заезжайте в Благай и возвращайтесь без спешки, большей частью при свете дня. Еще лучше, если за рулем меняются два водителя, и оба вписаны в договор аренды.</p>

      <h3>Почему именно Skoda Octavia</h3>
      <p>Для такой поездки нужна машина, которая удобна на трассе, легко паркуется в городе и вмещает вещи всей компании. В нашем парке у Octavia для этого лучшее сочетание простора и цены.</p>
      <ul>
        <li><strong>Багажник 600 литров:</strong> чемоданы, зимние куртки и сувениры на четверых помещаются, и ничего не нужно держать на коленях.</li>
        <li><strong>Автоматическая коробка:</strong> заметная разница в очереди на границе и на подъемах вокруг Сараево.</li>
        <li><strong>Просторный задний ряд:</strong> пять мест, а четверо взрослых едут с настоящим комфортом.</li>
        <li><strong>Неограниченный пробег:</strong> сворачивайте к смотровой площадке или в Почитель, не считая километры.</li>
      </ul>

      <h3>Сколько это стоит на человека</h3>
      <p>По ценам на день публикации Octavia стоит 65 € в день при аренде на 1-2 дня и 60 € в день на 3-7 дней. Разрешение на пересечение границы - 48 € за аренду.</p>
      <ul>
        <li><strong>2 дня:</strong> 130 € + 48 € = 178 €, то есть 44,50 € с человека, если вас четверо.</li>
        <li><strong>3 дня:</strong> 180 € + 48 € = 228 €, то есть 57 € с человека, если вас четверо.</li>
      </ul>
      <p>Добавьте топливо, платные дороги, жилье и еду. Кроме того, на карте резервируется депозит за автомобиль, который снимается после окончания аренды. Точную цену на ваши даты сразу видно в <a href="/ru/rezervacija">онлайн-бронировании</a>.</p>

      <h3>Перед выездом: граница и зимние условия</h3>
      <ol>
        <li><strong>Разрешение на выезд из Сербии:</strong> для поездки в Сараево и Мостар нужно наше письменное согласие. Добавьте разрешение на пересечение границы в дополнениях при бронировании.</li>
        <li><strong>Документы:</strong> проверьте срок действия паспорта и визовые правила на этом маршруте для вашего гражданства, а также условия повторного въезда в Сербию. Возьмите водительские права и документы на машину.</li>
        <li><strong>Зимнее оснащение:</strong> при получении проверьте вместе с нами шины и цепи. Перед выездом посмотрите состояние дорог и прогноз, особенно на перевалах.</li>
        <li><strong>Деньги:</strong> валюта - конвертируемая марка. Карты в основном принимают, но наличные пригодятся для парковки и небольших лавок.</li>
        <li><strong>Получение машины:</strong> для раннего выезда заберите ее накануне. Офис работает с понедельника по субботу с 8 до 17, а время в праздничные дни согласуйте заранее.</li>
      </ol>

      <h3>Есть только день или выходные? Еще две идеи</h3>
      <ul>
        <li><strong>Мокра-Гора и Шарган:</strong> зимняя открытка без пересечения границы. Читайте <a href="/ru/vesti/mokra-gora-i-sarganska-osmica-putovanje-kroz-vreme-i-prirodu">наш гид по Мокра-Горе</a>.</li>
        <li><strong>Снег и лыжи:</strong> Копаоник, Златибор и Стара-Планина - в <a href="/ru/vesti/novogodisnji-i-bozicni-odmor-na-planinama-srbije">гиде по праздникам в горах Сербии</a>.</li>
      </ul>

      <h3>Частые вопросы</h3>
      <p><strong>Можно ли поехать в Сараево и Мостар на арендованной машине?</strong> Да, с разрешением на пересечение границы, которое мы оформляем до выезда.</p>
      <p><strong>Хватит ли двух дней на Сараево и Мостар?</strong> На главные места - да, но второй день получается длинным. Если можете, берите три.</p>
      <p><strong>Когда бронировать на Новый год и Рождество?</strong> Как только известны даты. Праздничные дни разбирают первыми.</p>

      <p><strong>Компания собрана, маршрут готов.</strong> <a href="/ru/rezervacija">Забронируйте Skoda Octavia</a> на свои даты или посмотрите <a href="/ru/vozila">все автомобили Viastro</a>. По вопросам о границе и получении машины <a href="/ru/kontakt">напишите нам</a>.</p>
    `,
    imageUrl: "/novogodisnja-tura-sarajevo-mostar-skoda-octavia.webp",
    date: "20 декабря 2026",
    datetime: "2026-12-20",
    tags: [
      "Туры из Белграда",
      "Новый год 2027",
      "Сараево и Мостар",
      "Skoda Octavia",
      "Аренда авто Белград",
    ],
  },
  {
    id: 6,
    title:
      "Долгосрочная аренда Skoda Superb 2026 - автомобиль для бизнеса",
    href: "/vesti/dugorocni-najam-skoda-superb",
    slug: "dugorocni-najam-skoda-superb",
    description:
      "Черная Skoda Superb 2026 для долгосрочной аренды и бизнес-аренды автомобиля в Белграде. Седан для компаний и предпринимателей: регистрация, страховка, обслуживание и подменный автомобиль в ежемесячной плате.",
    keywords:
      "долгосрочная аренда автомобиля, аренда автомобиля для бизнеса, долгосрочный прокат автомобиля, Skoda Superb долгосрочная аренда, Skoda Superb 2026, аренда авто Белград",
    content: `
      <h2>Долгосрочная аренда Skoda Superb: представительский седан без покупки автомобиля</h2>
      <p>Когда автомобиль является частью работы, комфорт и первое впечатление видны на каждой встрече. Черная Skoda Superb 2026 сочетает пространство седана, автоматическую коробку передач и дизельный двигатель для города и междугородних поездок. Долгосрочная аренда дает компании такой автомобиль без первоначальной покупки и без самостоятельной регистрации, страховки и сервиса.</p>
      <p>Долгосрочная аренда Viastro подходит компаниям, предпринимателям и частным лицам, которым Superb нужен на месяцы, а не на выходные. Вы ездите, а регистрация, полное страхование, регулярное обслуживание, помощь в пути 24/7 и подменный автомобиль остаются на нас.</p>

      <h3>Почему Superb подходит для аренды автомобиля для бизнеса</h3>
      <p>Аренда автомобиля для бизнеса имеет смысл, когда машина должна успевать за встречами, визитами к клиентам и поездками между городами. Черная Skoda Superb 2026 как раз для этой роли: место для пассажиров и багажа, комфорт в дальней дороге и собранный вид у офиса или отеля.</p>
      <ul>
        <li><strong>Деловой вид:</strong> черный седан актуального года уместен на встрече, в аэропорту и у клиента.</li>
        <li><strong>Комфорт на длинных маршрутах:</strong> автомат и дизель удобны и в городе, и в междугородних поездках.</li>
        <li><strong>Место для работы:</strong> пассажиры, образцы, оборудование или чемоданы.</li>
        <li><strong>Один автомобиль и понятная стоимость:</strong> вместо покупки и неожиданных счетов вы согласовываете ежемесячную плату под срок и характер использования.</li>
      </ul>

      <h3>Что входит в долгосрочный прокат автомобиля</h3>
      <p>Долгосрочный прокат Viastro - это не просто ключи на месяц. Ежемесячная плата заменяет набор отдельных обязательств. Компания пользуется седаном, а о Skoda Superb заботится наша команда.</p>
      <ul>
        <li><strong>Регистрация и страховка:</strong> входят в договоренность, включая полное покрытие.</li>
        <li><strong>Регулярное обслуживание:</strong> сервис остается на нас.</li>
        <li><strong>Помощь в пути 24/7:</strong> поддержка включена и в городе, и на дальних маршрутах.</li>
        <li><strong>Подменный автомобиль:</strong> если Superb временно недоступен, мы организуем замену, чтобы работа не останавливалась.</li>
        <li><strong>Без покупки и амортизации:</strong> капитал остается в компании, а автомобиль используется столько, сколько он нужен.</li>
      </ul>

      <h3>Кому подходит долгосрочная аренда Superb</h3>
      <p>Эту модель чаще выбирают руководители и владельцы компаний, отделы продаж и команды, которым нужен один представительский автомобиль для клиентов. Она удобна и предпринимателю, который хочет премиальный седан без кредита и заботы о сервисе.</p>
      <p>Если автомобилей нужно несколько, Superb может стать частью более широкого парка. Компактные модели закрывают городские выезды, а седан остается для дальних поездок и визитов к клиентам.</p>

      <h3>Как получить предложение</h3>
      <p>Напишите, на какой срок нужен автомобиль, кто будет за рулем и это городские поездки, междугородние встречи или и то и другое. По этим данным мы подготовим предложение на долгосрочную аренду Skoda Superb.</p>
      <p><strong>Готовы к следующему шагу?</strong> Посмотрите <a href="/ru/vozila">автомобили Viastro</a> или <a href="/ru/dugorocni-najam">отправьте запрос на долгосрочную аренду</a>. Аренду для бизнеса мы подстраиваем под ритм вашей команды.</p>
    `,
    imageUrl: "/dugorocni-najam-skoda-superb.webp",
    date: "9 ноября 2026",
    datetime: "2026-11-09",
    tags: [
      "Долгосрочная аренда",
      "Аренда для бизнеса",
      "Skoda Superb",
      "Rent a car Белград",
    ],
  },
  {
    id: 0,
    title:
      "Долгосрочная аренда автомобилей для бизнеса - автопарк, который работает на вас",
    href: "/vesti/dugorocni-najam-vozila-za-firme",
    slug: "dugorocni-najam-vozila-za-firme",
    description:
      "Узнайте, как долгосрочная аренда автомобилей помогает компаниям планировать расходы: регистрация, страховка, регулярное обслуживание, помощь в пути и подменный автомобиль могут быть включены в ежемесячную плату.",
    keywords:
      "долгосрочная аренда автомобилей Сербия, аренда автомобилей для компаний Белград, корпоративный автопарк, rent a car Belgrade",
    content: `
      <h2>Долгосрочная аренда автомобилей для бизнеса: меньше административных задач, больше времени для работы</h2>
      <p>Автомобиль в компании редко бывает просто автомобилем. Для менеджера по продажам это офис на колесах, для сервисной команды - способ добраться до клиента, а для предпринимателя - уверенность, что работа не остановится, когда машине требуется обслуживание. Покупка автомобиля, однако, создает целый ряд задач: первоначальные вложения, регистрация, страховка, сервис, шины, непредвиденные ремонты и амортизация. Долгосрочная аренда превращает этот ряд задач в более понятную договоренность.</p>
      <p>С долгосрочной арендой Viastro для компаний, предпринимателей и частных лиц вы пользуетесь автомобилем, подходящим для ваших задач, а наша команда берет на себя регистрацию, страховку, регулярное обслуживание, помощь в пути и подменный автомобиль.</p>

      <h3>Что такое долгосрочная аренда автомобиля?</h3>
      <p>Долгосрочная аренда, или операционный рент, подходит тем, кому автомобиль нужен постоянно, но кто не хочет покупать его и самостоятельно управлять каждым связанным расходом. Вместо крупных первоначальных вложений вы согласовываете ежемесячную плату и пакет в соответствии с реальными потребностями бизнеса.</p>

      <h3>Почему компании выбирают долгосрочную аренду?</h3>
      <ul>
        <li><strong>Капитал остается в бизнесе:</strong> бюджет можно направить на рост, сотрудников и проекты.</li>
        <li><strong>Предсказуемая ежемесячная стоимость:</strong> регистрация, полное страхование, сервис, обслуживание и помощь в пути 24/7 включены в пакет.</li>
        <li><strong>Меньше простоев:</strong> при неисправности мы предоставляем подменный автомобиль в кратчайшие сроки.</li>
        <li><strong>Автопарк по вашим задачам:</strong> количество и тип автомобилей могут меняться вместе с бизнесом.</li>
      </ul>

      <h3>Выберите автомобиль для вашего рабочего дня</h3>
      <p>Лучший вариант - не обязательно самый большой автомобиль, а тот, который соответствует вашему ежедневному ритму. Компактная модель удобна для города и частых встреч, а седан или SUV добавят комфорта в длительных поездках. Посмотрите <a href="/ru/vozila">доступные автомобили</a> и расскажите, как ими будет пользоваться ваша команда.</p>

      <h3>Автопарк без лишней нагрузки</h3>
      <p>Долгосрочная аренда - это не только способ получить автомобиль. Это способ сделать мобильность бизнеса предсказуемой и простой в управлении. Изучите <a href="/ru/vozila">автомобили Viastro</a> или <a href="/ru/dugorocni-najam">отправьте запрос на долгосрочную аренду</a>, и мы подготовим гибкое предложение для вашей команды.</p>
    `,
    imageUrl: "/dugorocni-najam-viastro.webp",
    date: "15 августа 2026",
    datetime: "2026-08-15",
    tags: [
      "Долгосрочная аренда",
      "Аренда для компаний",
      "Корпоративный автопарк",
      "Rent a car Белград",
    ],
  },
  {
    id: 1,
    title: "Летний отдых на море 2026 - Поездка на Адриатику с Viastro",
    href: "/vesti/letovanje-na-moru-sa-viastro-rent-a-car",
    slug: "letovanje-na-moru-sa-viastro-rent-a-car",
    description:
      "Планируете летний отдых на море? Черногория, Хорватия и Греция доступны на автомобиле. С Viastro rent a car вы едете свободно и без стресса - кондиционер, безлимитный пробег, полное КАСКО и помощь 24/7.",
    content: `
      <h2>Летний отдых на море с Viastro rent a car</h2>
      <p>Лето - время для моря, солнца и свободы передвижения. Вместо ожидания автобусов и фиксированных рейсов вы сами выбираете маршрут, остановки и направления - от Будвы и Котора до Халкидики и Макарски. С Viastro rent a car поездка начинается в Белграде или в аэропорту, а вы наслаждаетесь каждым километром.</p>

      <h3>Куда на море этим летом?</h3>
      <ul>
        <li><strong>Черногория (Будва, Херцег-Нови, Котор):</strong> Ближайшее море из Белграда - около 6-7 часов в пути. Идеально для семейного отдыха и коротких остановок по дороге.</li>
        <li><strong>Хорватия (Макарска, Сплит, Дубровник):</strong> Адриатическая ривьера, кристально чистое море и отличная кухня. Автомобиль дает свободу менять пляжи каждый день.</li>
        <li><strong>Греция (Халкидики, Тасос):</strong> Более длинная дорога, но в награду - длинный сезон, красивые пляжи и хорошее соотношение цены и качества жилья.</li>
        <li><strong>Албания (Дуррес, Влёра):</strong> Растущее направление с доступными ценами и меньшим количеством туристов вне пика.</li>
      </ul>

      <h3>Почему арендовать авто на лето?</h3>
      <ul>
        <li><strong>Гибкость:</strong> Выезд когда удобно вам - без зависимости от рейсов и трансферов.</li>
        <li><strong>Комфорт в дороге:</strong> Кондиционер, место для чемоданов и доп. оборудования, безлимитный пробег.</li>
        <li><strong>Безопасность:</strong> Полное КАСКО и помощь 24/7 на протяжении всей поездки.</li>
        <li><strong>Исследования:</strong> Легко добраться до тихих пляжей, нацпарков и вечерних прогулок.</li>
      </ul>

      <h3>Быстрый план на лето</h3>
      <ol>
        <li><strong>День 1:</strong> Заберите авто в Белграде или в аэропорту, выезжайте раньше и планируйте остановки.</li>
        <li><strong>Дни 2-6:</strong> Пляжи утром, местная кухня и поездки вдоль побережья - Котор, Свети-Стефан, нацпарки или островные туры.</li>
        <li><strong>Последний день:</strong> Отдохните у моря, выезжайте после обеда и спокойно верните автомобиль.</li>
      </ol>

      <p><strong>Бронируйте заранее:</strong> В высокий сезон автопарк быстро заполняется. Закрепите машину раньше. Контакт: <a href="https://viastro.rs" target="_blank">www.viastro.rs</a> или <a href="tel:+38169656555">069/656-555</a>.</p>
    `,
    imageUrl: "/sea-summer.webp",
    date: "6 августа 2026",
    datetime: "2026-08-06",
    tags: [
      "Летний отдых",
      "Отдых на море",
      "Черногория",
      "Будва",
      "Хорватия",
      "Греция",
      "Аренда авто Белград",
      "Адриатика",
    ],
  },
  {
    id: 2,
    title: "Новый год и Рождество в горах Сербии - Лыжный сезон с Viastro",
    href: "/vesti/novogodisnji-i-bozicni-odmor-na-planinama-srbije",
    slug: "novogodisnji-i-bozicni-odmor-na-planinama-srbije",
    description:
      "Хотите провести новогодние и рождественские праздники в горах? Копаоник, Златибор и Стара-Планина уже в разгаре сезона. С Viastro rent a car вы доберетесь быстрее и безопаснее - зимняя резина, цепи, полное КАСКО и помощь 24/7.",
    content: `
      <h2>Новый год и Рождество в горах Сербии</h2>
      <p>Праздники — идеальное время уехать из города и провести несколько дней на снегу. Курорты работают на полную, отели и апартаменты предлагают праздничные пакеты, а с правильным автомобилем вы доберетесь без стресса — даже после свежего снегопада.</p>

      <h3>Куда поехать на праздники?</h3>
      <ul>
        <li><strong>Копаоник:</strong> Больше всего трасс, ночное катание, оживленный apres-ski.</li>
        <li><strong>Златибор:</strong> Семейная атмосфера, новая гондола, много прогулок.</li>
        <li><strong>Стара-Планина:</strong> Широкие склоны, меньше людей, аутентичная природа восточной Сербии.</li>
        <li><strong>Тара и Дивчибаре:</strong> Спокойный отдых, лесные прогулки, санки с детьми.</li>
      </ul>

      <h3>Что важно в дороге?</h3>
      <ul>
        <li><strong>Безопасность:</strong> Зимняя резина, цепи и полное страхование включены.</li>
        <li><strong>Гибкость:</strong> Выдача в Белграде или в аэропорту, возврат там, где удобно.</li>
        <li><strong>Место для снаряжения:</strong> SUV и универсалы с багажником для лыж и чемоданов.</li>
      </ul>

      <h3>Быстрый план на праздники</h3>
      <ol>
        <li><strong>День 1:</strong> Заберите авто, выезжайте раньше, чтобы обойти трафик.</li>
        <li><strong>Дни 2-3:</strong> Катание + вечерний SPA, местная кухня и праздничное настроение.</li>
        <li><strong>День 4:</strong> Прогулка или санки, выезд домой после обеда.</li>
      </ol>

      <p><strong>Бронируйте заранее:</strong> Праздничные даты быстро заполняются — закрепите автомобиль сейчас. Контакт: <a href="https://viastro.rs" target="_blank">www.viastro.rs</a> или <a href="tel:+38169656555">069/656-555</a>.</p>
    `,
    imageUrl: "/mount.webp",
    date: "15 декабря 2025",
    datetime: "2025-12-15",
    tags: [
      "Новый год Сербия",
      "Рождество поездка",
      "Лыжный сезон",
      "Копаоник",
      "Златибор",
      "Стара-Планина",
      "Аренда авто Белград",
      "Зимняя резина",
    ],
  },
  {
    id: 3,
    slug: "vikend-na-kopaoniku-planinska-avantura-uz-viastro-rent-a-car",
    title: "Выходные на Копаонике - Горное приключение с Viastro rent a car",
    href: "/vesti/vikend-na-kopaoniku-planinska-avantura-uz-viastro-rent-a-car",
    description:
      "Откройте для себя очарование самого известного горного центра Сербии. Если вы ищете способ убежать от городской суеты и повседневного темпа, Копаоник - идеальное место для выходных - круглый год. От зимних видов спорта до летних прогулок по сосновым лесам, эта горная жемчужина предлагает впечатления, которые восхищают как местных, так и иностранных гостей. А с Viastro rent a car ваше путешествие начнется без стресса - комфортно, безопасно и с полной свободой передвижения.",
    content: `
      <h2>Выходные на Копаонике - Горное приключение с Viastro rent a car</h2>
      <p>Если вы ищете способ убежать от городской суеты и повседневного темпа, Копаоник - идеальное место для выходных - собираетесь ли вы кататься на лыжах, ходить в походы или просто наслаждаться природой и СПА-центрами. А чтобы поездка была такой же приятной, как и пребывание, правильное решение - арендовать автомобиль, соответствующий вашим потребностям. Viastro rent a car предлагает автомобили, идеально подходящие для поездки в горы - удобные, надежные и с полной страховкой КАСКО.</p>

      <h3>Почему Копаоник на выходные?</h3>
      <ol>
        <li><strong>Быстрая доступность:</strong><br>
          Расположенный примерно в 280 км от Белграда, Копаоник идеален для трехдневного отдыха. С автоматической коробкой передач и круиз-контролем путешествие становится настоящим удовольствием.
        </li>
        <li><strong>Мероприятия круглый год:</strong>
          <ul>
            <li><strong>Зимой:</strong> более 55 км лыжных трасс, ночное катание, адреналиновые развлечения</li>
            <li><strong>Летом:</strong> пешеходные туры, велосипедные прогулки по горным тропам, зиплайн, открытые бассейны</li>
            <li><strong>Круглый год:</strong> роскошные СПА-центры, этно-рестораны, панорамные виды</li>
          </ul>
        </li>
        <li><strong>Широкий выбор жилья:</strong><br>
          От 5-звездочных отелей до доступных апартаментов - на Копаонике есть варианты на любой бюджет.
        </li>
      </ol>

      <h3>Почему арендовать автомобиль у Viastro?</h3>
      <ul>
        <li><strong>Комфорт и безопасность:</strong> Все наши автомобили регулярно обслуживаются, оснащены кондиционерами и полностью оборудованы для длительных поездок.</li>
        <li><strong>Гибкие пакеты:</strong> Аренда от 3 дней с неограниченным пробегом - идеально для выходных в горах.</li>
        <li><strong>Полное покрытие:</strong> Полная страховка КАСКО, круглосуточная помощь на дороге и возможность дополнительного оборудования (багажник для лыж, цепи, детское кресло).</li>
        <li><strong>Быстрое и простое бронирование:</strong> Свяжитесь с нами через сайт <a href="https://viastro.rs" target="_blank">www.viastro.rs</a> или напрямую по номеру <a href="tel:+38169656555">069/656-555</a>.</li>
      </ul>

      <h3>План поездки - предложение:</h3>
      <ul>
        <li><strong>Пятница (отправление):</strong> Заберите автомобиль и отправляйтесь на Копаоник. Рекомендуемый маршрут: Белград - Крушевац - Брус - Копаоник.</li>
        <li><strong>Суббота:</strong> Наслаждайтесь спортивными мероприятиями, природой и местной кухней.</li>
        <li><strong>Воскресенье:</strong> Отдых в СПА-центре и возвращение вечером.</li>
      </ul>

      <p><strong>Viastro - Ваше путешествие начинается здесь.</strong><br>
      Для всех вас, кто хочет свободы исследовать Сербию в собственном темпе, Viastro rent a car предлагает надежные автомобили и максимальную гибкость.</p>
    `,
    imageUrl: "/kop.webp",
    date: "5 мая 2025",
    datetime: "2020-03-16",
    tags: [
      "Копаоник",
      "Аренда авто Белград",
      "Аренда автомобиля",
      "Лыжи Сербия",
      "Горный туризм",
      "Выходные поездки",
      "Прокат авто Белград",
      "Автопрокат",
    ],
  },
  {
    id: 4,
    title: "Национальный парк Джердап - Железные ворота природы и истории",
    href: "/vesti/djerdap-nacionalni-park-gvozdena-kapija-prirode-i-istorije",
    slug: "djerdap-nacionalni-park-gvozdena-kapija-prirode-i-istorije",
    description:
      "Если вы ищете приключение на выходные, сочетающее природные красоты, археологические чудеса и панорамные поездки, Национальный парк Джердап - это правильный выбор. Расположенный вдоль правого берега Дуная, от Голубацкой крепости до Дони-Милановца, этот парк предлагает захватывающие пейзажи, включая самую глубокую часть реки (82 м) и самый узкий проход (150 м) в Европе.",
    content: `
      <h2>Национальный парк Джердап - Железные ворота природы и истории</h2>
      <p>Если вы ищете приключение на выходные, сочетающее природные красоты, археологические чудеса и панорамные поездки, Национальный парк Джердап - это правильный выбор. Расположенный вдоль правого берега Дуная, от Голубацкой крепости до Дони-Милановца, этот парк предлагает захватывающие пейзажи, включая самую глубокую часть реки (82 м) и самый узкий проход (150 м) в Европе.</p>

      <h3>Что посмотреть и испытать:</h3>
      <ul>
        <li><strong>Голубацкая крепость:</strong> Внушительная средневековая крепость у входа в Джердапское ущелье.</li>
        <li><strong>Лепенски-Вир:</strong> Археологический объект возрастом более 11 000 лет.</li>
        <li><strong>Смотровые площадки Велики и Мали Штрбац:</strong> Открывают незабываемые виды на Дунай.</li>
        <li><strong>Табула Траяна:</strong> Римская надпись, высеченная в скале.</li>
      </ul>

      <h3>Как добраться:</h3>
      <p>Из Белграда поездка занимает около 3,5 часов. Рекомендуемый маршрут через Пожаревац и Велико-Градиште, с остановкой у Голубацкой крепости.</p>

      <h3>Почему выбрать Viastro rent a car:</h3>
      <p>Наши модели внедорожников, такие как <strong>Peugeot 3008 GT Line</strong>, идеально подходят для езды по ущельям. С <strong>полной страховкой КАСКО</strong> и <strong>неограниченным пробегом</strong> вы можете беззаботно исследовать все, что предлагает Джердап.</p>
    `,
    imageUrl: "/sargan.webp",
    date: "3 мая 2025",
    datetime: "2020-03-16",
    tags: [
      "Джердап",
      "Аренда авто Белград",
      "Национальный парк Сербия",
      "Путешествия по Сербии",
      "Прокат автомобиля",
      "Туристические направления",
      "Дунай",
      "Автопрокат",
    ],
  },
  {
    id: 5,
    title:
      "Мокра Гора и Шарганская восьмерка - Путешествие сквозь время и природу",
    href: "/vesti/mokra-gora-i-sarganska-osmica-putovanje-kroz-vreme-i-prirodu",
    slug: "mokra-gora-i-sarganska-osmica-putovanje-kroz-vreme-i-prirodu",
    content: `
      <h2>Мокра Гора и Шарганская восьмерка - Путешествие сквозь время и природу</h2>
      <p>Мокра Гора - это место, которое сочетает в себе природные красоты, культурное наследие и уникальные туристические достопримечательности. Поездка по Шарганской восьмерке, узкоколейной железной дороге, извивающейся по горным ландшафтам, дарит незабываемые впечатления.</p>

      <h3>Что не пропустить:</h3>
      <ul>
        <li><strong>Шарганская восьмерка:</strong> Поездка по исторической железной дороге, образующей форму восьмерки.</li>
        <li><strong>Дрвенград:</strong> Этно-деревня, построенная Эмиром Кустурицей.</li>
        <li><strong>Природа Мокра Горы:</strong> Идеально подходит для пеших прогулок и наслаждения нетронутой природой.</li>
      </ul>

      <h3>Как добраться:</h3>
      <p>Мокра Гора находится примерно в 200 км к юго-западу от Белграда. Поездка занимает около 3,5 часов, рекомендуемый маршрут - через Ужице.</p>

      <h3>Viastro rent a car - Ваш партнер в путешествиях:</h3>
      <p>Наши автомобили идеально подходят для горных дорог и длительных поездок. С <strong>автоматической коробкой передач</strong>, <strong>кондиционером</strong> и <strong>дополнительным оборудованием</strong> ваше путешествие будет комфортным и безопасным.</p>
    `,
    description:
      "Мокра Гора - это место, которое сочетает в себе природные красоты, культурное наследие и уникальные туристические достопримечательности. Поездка по Шарганской восьмерке, узкоколейной железной дороге, извивающейся по горным ландшафтам, дарит незабываемые впечатления.",
    imageUrl: "/djerdap.webp",
    date: "1 мая 2025",
    datetime: "2020-03-16",
    tags: [
      "Мокра Гора",
      "Шарганская восьмерка",
      "Культура",
      "Туризм",
      "Златибор",
    ],
  },
];

/** Indexed by Date.getDay(): 0 = Sunday (closed), 1-6 = Monday-Saturday. */
export const wokringHours: Array<{ from: string; to: string } | null> = [
  null,
  { from: "08:00", to: "17:00" },
  { from: "08:00", to: "17:00" },
  { from: "08:00", to: "17:00" },
  { from: "08:00", to: "17:00" },
  { from: "08:00", to: "17:00" },
  { from: "08:00", to: "17:00" },
];

export function getAditionalEquipment(langCode: LocaleTypes) {
  return aditionalEquipment.map((ad) => {
    return {
      ...ad,
      name: ad.nameMap[langCode],
      description: ad.descriptionMap[langCode],
    };
  });
}

export const aditionalEquipment = [
  {
    id: 2,
    nameMap: {
      en: "Cross Border Permission",
      sr: "Dozvola za prelazak granice",
      ru: "Разрешение на пересечение границы",
    },
    descriptionMap: {
      en: "If you plan to travel with the rented vehicle outside the territory of the Republic of Serbia, you must obtain a Cross Border Permission. This permission enables the legal use of the vehicle abroad and is valid for one international destination or multiple countries specified at the time of issuance, with the exception of AP Kosovo and Metohija.",
      sr: "Ukoliko planirate da putujete sa iznajmljenim vozilom van teritorije Republike Srbije, potrebno je obezbediti dozvolu za prelazak granice. Ova dozvola omogućava legalno korišćenje vozila u inostranstvu i važi za jednu međunarodnu destinaciju ili više zemalja navedenih prilikom izdavanja, sa izuzetkom AP Kosovo i Metohija.",
      ru: "Если вы планируете поездку на арендованном автомобиле за пределы территории Республики Сербия, необходимо получить **Разрешение на пересечение границы**. Это разрешение дает право легального использования транспортного средства за границей и действительно для одного международного направления или нескольких стран, указанных при выдаче, за исключением АР Косово и Метохия.",
    },
    name: "Dozvola za prelazak granice",
    icon: "public/icons/extras/borderpass.svg",
    description:
      "Ukoliko planirate da putujete sa iznajmljenim vozilom van teritorije Republike Srbije, potrebno je obezbediti dozvolu za prelazak granice. Ova dozvola omogućava legalno korišćenje vozila u inostranstvu i važi za jednu međunarodnu destinaciju ili više zemalja navedenih prilikom izdavanja, sa izuzetkom AP Kosovo i Metohija.",
    price: 48,
    free: false,
    perDay: false,
    maxPerDays: null,
    depositeDiscount: 0,
  },
  {
    id: 3,
    nameMap: {
      en: "Green Card",
      sr: "Zeleni karton",
      ru: "Зеленая карта",
    },
    descriptionMap: {
      en: "The Green Card (International Motor Insurance Card) is mandatory for crossing the borders of the following countries: North Macedonia, Albania, Ukraine, Turkey, Russia, Belarus, Moldova, Israel, Iran, Morocco, Tunisia, and Azerbaijan. The Green Card is issued together with the Cross Border Permission.",
      sr: "Zeleni karton (Međunarodna karta osiguranja vozila) je obavezan za prelazak granica sledećih zemalja: Severna Makedonija, Albanija, Ukrajina, Turska, Rusija, Belorusija, Moldavija, Izrael, Iran, Maroko, Tunis i Azerbejdžan. Zeleni karton se izdaje zajedno sa dozvolom za prelazak granice",
      ru: "Зеленая карта (Международная карта страхования транспортного средства) обязательна для пересечения границ следующих стран: Северная Македония, Албания, Украина, Турция, Россия, Беларусь, Молдова, Израиль, Иран, Марокко, Тунис и Азербайджан. Зеленая карта выдается вместе с Разрешением на пересечение границы.",
    },
    name: "Zeleni karton",
    icon: "public/icons/extras/borderpass-green.svg",
    description:
      "Zeleni karton (Međunarodna karta osiguranja vozila) je obavezan za prelazak granica sledećih zemalja: Severna Makedonija, Albanija, Ukrajina, Turska, Rusija, Belorusija, Moldavija, Izrael, Iran, Maroko, Tunis i Azerbejdžan. Zeleni karton se izdaje zajedno sa dozvolom za prelazak granice",
    price: 36,
    free: false,
    perDay: false,
    maxPerDays: null,
    depositeDiscount: 0,
  },
  {
    id: 9,
    nameMap: {
      en: "Additional Driver",
      sr: "Dodatni vozač",
      ru: "Дополнительный водитель",
    },
    descriptionMap: {
      en: "If you wish for more than one person to operate the vehicle during the rental, it is possible to add an **additional driver**. The additional driver must meet the same requirements as the main driver: they must possess a valid driver’s license and be at least 21 years old (or older, depending on the vehicle class).",
      sr: "Ukoliko želite da vozilo koristi više od jedne osobe tokom najma, moguće je dodati **dodatnog vozača**. Dodatni vozač mora ispunjavati iste uslove kao i glavni vozač - da poseduje važeću vozačku dozvolu, kao i minimalno 21 godinu starosti (ili više, u zavisnosti od klase vozila).",
      ru: "Если вы хотите, чтобы автомобилем во время аренды управляло более одного человека, можно добавить **дополнительного водителя**. Дополнительный водитель должен соответствовать тем же требованиям, что и основной водитель: иметь действующее водительское удостоверение и быть не моложе 21 года (или старше, в зависимости от класса автомобиля).",
    },
    name: "Dodatni vozac",
    icon: "public/icons/extras/wificar.svg",
    description:
      "Ukoliko želite da vozilo koristi više od jedne osobe tokom najma, moguće je dodati dodatnog vozača. Dodatni vozač mora ispunjavati iste uslove kao i glavni vozač - da poseduje važeću vozačku dozvolu, kao i minimalno 21 godinu starosti (ili više, u zavisnosti od klase vozila). ",
    price: 0,
    free: true,
    perDay: false,
    maxPerDays: null,
    depositeDiscount: 0,
  },
  {
    id: 6,
    nameMap: {
      en: "Car Seat (0-36 kg)",
      sr: "Auto sedište (0-36 kg)",
      ru: "Автокресло (0-36 кг)",
    },
    descriptionMap: {
      en: "A universal car seat that covers all ages-from newborns up to children around 12 years old. It is adjustable in height and recline, allowing for a safe and comfortable ride throughout all phases of the child’s development. The seat can be installed rear-facing for the smallest babies and forward-facing for older children.",
      sr: "Univerzalno auto sedište koje pokriva sve uzraste - od novorođenčadi do dece od oko 12 godina. Podesivo po visini i nagibu, omogućava bezbednu i udobnu vožnju u svim fazama detetovog razvoja. Sedište se može postavljati u pravcu suprotnom od vožnje za najmanje bebe i u pravcu vožnje za stariju decu.",
      ru: "Универсальное автокресло, подходящее для всех возрастов - от новорожденных до детей примерно 12 лет. Регулируется по высоте и наклону, что обеспечивает безопасную и комфортную поездку на всех этапах развития ребенка. Кресло может устанавливаться против хода движения для самых маленьких детей и по ходу движения для детей постарше.",
    },
    name: "Auto sedište (0-36 kg)",
    icon: "public/icons/extras/childseats.svg",
    description:
      "Univerzalno auto sedište koje pokriva sve uzraste - od novorođenčadi do dece od oko 12 godina. Podesivo po visini i nagibu, omogućava bezbednu i udobnu vožnju u svim fazama detetovog razvoja.Sedište se može postavljati u pravcu suprotnom od vožnje za najmanje bebe i u pravcu vožnje za stariju decu.",
    price: 0,
    free: true,
    perDay: false,
    maxPerDays: null,
    depositeDiscount: 0,
  },
  {
    id: 7,
    nameMap: {
      en: "Booster Seat",
      sr: "Buster sedište (Booster)",
      ru: "Бустер (Booster)",
    },
    descriptionMap: {
      en: "Intended for children older than 7 years and weighing over 15 kilograms. The Booster ensures the correct positioning of the seat belt and increases child safety during the ride. Compact and easy to install in any vehicle.",
      sr: "Namenjeno deci starijoj od 7 godine i težoj od 15 kilograma. Booster omogućava pravilno postavljanje sigurnosnog pojasa i povećava sigurnost deteta tokom vožnje. Kompaktno i lako za postavljanje u bilo koje vozilo.",
      ru: "Предназначено для детей старше 7 лет и весом более 15 килограммов. Бустер обеспечивает правильное положение ремня безопасности и повышает безопасность ребенка во время поездки. Компактен и легко устанавливается в любой автомобиль.",
    },
    name: "Buster sedište (Booster)",
    icon: "public/icons/extras/boostseats.svg",
    description:
      "Namenjeno deci starijoj od 7 godine i težoj od 15 kilograma. Booster omogućava pravilno postavljanje sigurnosnog pojasa i povećava sigurnost deteta tokom vožnje. Kompaktno i lako za postavljanje u bilo koje vozilo.",
    price: 0,
    free: true,
    perDay: false,
    maxPerDays: null,
    depositeDiscount: 0,
  },
];

export const PRICE_FOR_PICKUP_OFF_HOURS = 20;

export const privacyPolicySr = `
  <p class="c3">
      <span
          >POLITIKA PRIVATNOSTI &ndash; VIASTRO DOO
          <br />&#128205; Adresa: Nehruova 51a,
          Novi Beograd<br />&#128209; PIB: 114961759 | Mati&#269;ni broj:
          22096737<br />&#128231; Email: office@viastro.rs | &#128222;
          Tel: 069/656-555<br /><br /></span>
  </p>
  <p class="c1 c2"><span class="c3"></span></p>
  <p class="c0" id="privatnost-korisnika">
      <span class="c8"
          >1. ZAŠTITA PRIVATNOSTI KORISNIKA</span
      >
  </p>
  <p class="c1">
      <span class="c3"
          >U ime Viastro Doo obavezujemo se da &#263;emo &#269;uvati
          privatnost svih na&scaron;ih kupaca.</span
      >
  </p>
  <p class="c1">
      <span class="c3"
          >Prikupljamo samo neophodne, osnovne podatke o kupcima/
          korisnicima i podatke neophodne za poslovanje i informisanje
          korisnika u skladu sa dobrim poslovnim obi&#269;ajima i u cilju
          pru&#382;anja kvalitetne usluge.</span
      >
  </p>
  <p class="c1">
      <span class="c3"
          >Dajemo kupcima mogu&#263;nost izbora uklju&#269;uju&#263;i
          mogu&#263;nost odluke da li &#382;ele ili ne da se
          izbri&scaron;u sa mailing lista koje se koriste za
          marketin&scaron;ke kampanje.</span
      >
  </p>
  <p class="c1">
      <span class="c3"
          >Svi podaci o korisnicima/kupcima se strogo &#269;uvaju i
          dostupni su samo zaposlenima kojima su ti podaci nu&#382;ni za
          obavljanje posla. Svi zaposleni [ime prodajnog mesta] (i
          poslovni partneri) odgovorni su za po&scaron;tovanje na&#269;ela
          za&scaron;tite privatnosti.</span
      >
  </p>
  <p class="c1 c2"><span class="c3"></span></p>
  <p class="c0" id="podaci-transakcije">
      <span class="c8"
          >2. ZAŠTITA POVERLJIVIH PODATAKA O TRANSAKCIJI</span
      >
  </p>
  <p class="c1">
      <span class="c3"
          >Prilikom uno&scaron;enja podataka o platnoj kartici, poverljive
          informacija se prenose putem javne mre&#382;e u
          za&scaron;ti&#263;enoj (kriptovanoj) formi upotrebom SSL
          protokola i PKI sistema, kao trenutno najsavremenije
          kriptografske tehnologije.</span
      >
  </p>
  <p class="c1">
      <span class="c3"
          >Sigurnost podataka prilikom kupovine, garantuje procesor
          platnih kartica. Niti jednog trenutka podaci o platnoj kartici
          nisu dostupni na&scaron;em sistemu.</span
      >
  </p>
  <p class="c1 c2"><span class="c3"></span></p>
  <p class="c0" id="povracaj">
      <span class="c8"
          >3. POVRAĆAJ SREDSTAVA</span
      >
  </p>
  <p class="c1">
      <span class="c3"
          >U slu&#269;aju vra&#263;anja robe i povra&#263;aja sredstava
          kupcu koji je prethodno platio nekom od platnih kartica,
          delimi&#269;no ili u celosti, a bez obzira na razlog
          vra&#263;anja, Viastro Doo je u obavezi da povra&#263;aj
          vr&scaron;i isklju&#269;ivo preko VISA, EC/MC i Maestro metoda
          pla&#263;anja, &scaron;to zna&#269;i da &#263;e banka na zahtev
          prodavca obaviti povra&#263;aj sredstava na ra&#269;un korisnika
          kartice.</span
      >
  </p>
  <p class="c1 c2"><span class="c3"></span></p>
  <p class="c0" id="konverzija">
      <span class="c8"
          >4. IZJAVA O KONVERZIJI</span
      >
  </p>
  <p class="c1">
      <span class="c3"
          >Sva pla&#263;anja &#263;e biti izvr&#353;ena u lokalnoj valuti Republike Srbije &ndash; dinar (RSD). Iznos za koji &#263;e Va&#353;a kreditna kartica biti zadu&#382;ena dobija se konverzijom cene iz Evra u srpski dinar po va&#382;e&#263;em kursu Narodne banke Srbije. Prilikom zadu&#382;ivanja Va&#353;e kreditne kartice, ista suma se konvertuje u Va&#353;u lokalnu valutu prema kursu udru&#382;enja kreditnih kartica. Kao rezultat ove konverzije, postoji mogu&#263;nost neznatne razlike u odnosu na originalnu cenu navedenu na na&#353;em veb sajtu.</span
      >
  </p>
  `;

export const privacyPolicyEn = `
  <p class="c3">
      <span
          >PRIVACY POLICY &ndash; VIASTRO DOO
          <br />&#128205; Address: Nehruova 51a, Novi
          Belgrade<br />&#128209; Tax ID: 114961759 | Registration Number: 22096737<br />&#128231; Email: office@viastro.rs | &#128222;
          Tel: 069/656-555<br /><br /></span>
  </p>
  <p class="c1 c2"><span class="c3"></span></p>
  <p class="c0" id="privatnost-korisnika">
      <span class="c8"
          >1. USER PRIVACY PROTECTION</span
      >
  </p>
  <p class="c1">
      <span class="c3"
          >On behalf of Viastro Doo, we commit to protecting the privacy of all our customers.</span
      >
  </p>
  <p class="c1">
      <span class="c3"
          >We collect only necessary, basic customer/user data and data required for business operations and customer information in accordance with good business practices and for the purpose of providing quality service.</span
      >
  </p>
  <p class="c1">
      <span class="c3"
          >We give customers the option to choose, including the option to decide whether they want to be removed from mailing lists used for marketing campaigns.</span
      >
  </p>
  <p class="c1">
      <span class="c3"
          >All customer/user data is strictly protected and is available only to employees who need this data to perform their work. All employees (and business partners) are responsible for respecting privacy protection principles.</span
      >
  </p>
  <p class="c1 c2"><span class="c3"></span></p>
  <p class="c0" id="podaci-transakcije">
      <span class="c8"
          >2. PROTECTION OF CONFIDENTIAL TRANSACTION DATA</span
      >
  </p>
  <p class="c1">
      <span class="c3"
          >When entering payment card data, confidential information is transmitted over the public network in protected (encrypted) form using SSL protocol and PKI system, as the most modern cryptographic technology currently available.</span
      >
  </p>
  <p class="c1">
      <span class="c3"
          >Data security during purchase is guaranteed by the payment card processor. Payment card data is not available in our system at any time.</span
      >
  </p>
  <p class="c1 c2"><span class="c3"></span></p>
  <p class="c0" id="povracaj">
      <span class="c8"
          >3. REFUND</span
      >
  </p>
  <p class="c1">
      <span class="c3"
          >In case of return of goods and refund to a customer who has previously paid with one of the payment cards, partially or in full, regardless of the reason for return, Viastro Doo is obliged to make the refund exclusively through VISA, EC/MC and Maestro payment methods, which means that the bank will, upon the seller's request, process the refund to the cardholder's account.</span
      >
  </p>
  <p class="c1 c2"><span class="c3"></span></p>
  <p class="c0" id="konverzija">
      <span class="c8"
          >4. CONVERSION STATEMENT</span
      >
  </p>
  <p class="c1">
      <span class="c3"
          >All payments will be effected in Serbian currency - Dinar (RSD). The amount your credit card account will be charged for is obtained through the conversion of the price in Euro into Serbian dinar according to the current exchange rate of the Serbian National Bank. When charging your credit card, the same amount is converted into your local currency according to the exchange rate of credit card associations. As a result of this conversion there is a possibility of a slight difference from the original price stated in our web site.</span
      >
  </p>
  `;

export const privacyPolicyRu = `
  <p class="c3">
      <span
          >ПОЛИТИКА КОНФИДЕНЦИАЛЬНОСТИ &ndash; VIASTRO DOO
          <br />&#128205; Адрес: ул. Нехруова 51а, Нови
          Белград<br />&#128209; ИНН: 114961759 | Регистрационный номер: 22096737<br />&#128231; Email: office@viastro.rs | &#128222;
          Тел: 069/656-555<br /><br /></span>
  </p>
  <p class="c1 c2"><span class="c3"></span></p>
  <p class="c0" id="privatnost-korisnika">
      <span class="c8"
          >1. ЗАЩИТА КОНФИДЕНЦИАЛЬНОСТИ ПОЛЬЗОВАТЕЛЕЙ</span
      >
  </p>
  <p class="c1">
      <span class="c3"
          >От имени Viastro Doo мы обязуемся защищать конфиденциальность всех наших клиентов.</span
      >
  </p>
  <p class="c1">
      <span class="c3"
          >Мы собираем только необходимые, основные данные о клиентах/пользователях и данные, необходимые для ведения бизнеса и информирования клиентов в соответствии с хорошими деловыми практиками и с целью предоставления качественных услуг.</span
      >
  </p>
  <p class="c1">
      <span class="c3"
          >Мы предоставляем клиентам возможность выбора, включая возможность решить, хотят ли они быть удалены из списков рассылки, используемых для маркетинговых кампаний.</span
      >
  </p>
  <p class="c1">
      <span class="c3"
          >Все данные о клиентах/пользователях строго защищены и доступны только сотрудникам, которым эти данные необходимы для выполнения своей работы. Все сотрудники (и деловые партнеры) несут ответственность за соблюдение принципов защиты конфиденциальности.</span
      >
  </p>
  <p class="c1 c2"><span class="c3"></span></p>
  <p class="c0" id="podaci-transakcije">
      <span class="c8"
          >2. ЗАЩИТА КОНФИДЕНЦИАЛЬНЫХ ДАННЫХ ТРАНЗАКЦИЙ</span
      >
  </p>
  <p class="c1">
      <span class="c3"
          >При вводе данных платежной карты конфиденциальная информация передается по публичной сети в защищенной (зашифрованной) форме с использованием протокола SSL и системы PKI, как наиболее современной криптографической технологии, доступной в настоящее время.</span
      >
  </p>
  <p class="c1">
      <span class="c3"
          >Безопасность данных при покупке гарантируется процессором платежных карт. Данные платежной карты недоступны в нашей системе ни в один момент.</span
      >
  </p>
  <p class="c1 c2"><span class="c3"></span></p>
  <p class="c0" id="povracaj">
      <span class="c8"
          >3. ВОЗВРАТ СРЕДСТВ</span
      >
  </p>
  <p class="c1">
      <span class="c3"
          >В случае возврата товара и возврата средств клиенту, который ранее оплатил одной из платежных карт, частично или полностью, независимо от причины возврата, Viastro Doo обязано производить возврат исключительно через методы оплаты VISA, EC/MC и Maestro, что означает, что банк по запросу продавца обработает возврат средств на счет держателя карты.</span
      >
  </p>
  <p class="c1 c2"><span class="c3"></span></p>
  <p class="c0" id="konverzija">
      <span class="c8"
          >4. ЗАЯВЛЕНИЕ О КОНВЕРСИИ</span
      >
  </p>
  <p class="c1">
      <span class="c3"
          >Все платежи осуществляются в сербской валюте - Динар (RSD). Сумма, которая будет списана с Вашей кредитной карты, получается путем конвертации цены из Евро в сербский динар по текущему обменному курсу Народного банка Сербии. При списании с Вашей кредитной карты та же сумма конвертируется в Вашу местную валюту в соответствии с обменным курсом систем кредитных карт. В результате этой конвертации возможна небольшая разница по сравнению с первоначальной ценой, указанной на нашем сайте.</span
      >
  </p>
  `;

export const rentalConditionsSr = `
  <p class="c3">
      <span
          >OP&Scaron;TI USLOVI NAJMA VOZILA &ndash; VIASTRO DOO
          <br />&#128205; Adresa: Nehruova 51a,
          Novi Beograd<br />&#128209; PIB: 114961759 | Mati&#269;ni broj:
          22096737<br />&#128231; Email: office@viastro.rs | &#128222;
          Tel: 069/656-555<br /><br /></span
      ><span class="c8"
          >1. OP&Scaron;TE ODREDBE I DEFINICIJE POJMOVA</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          ><br />Op&scaron;ti uslovi najma vozila predstavljaju sastavni
          deo svakog Ugovora o najmu motornog vozila zaklju&#269;enog sa
          privrednim dru&scaron;tvom VIASTRO DOO BEOGRAD-NOVI
          BEOGRAD.</span
      >
  </p>
  <p class="c0">
      <span
          ><br />Korisniku su prilikom potpisivanja ugovora o najmu
          motornog vozila predo&#269;ene odredbe Op&scaron;tih uslova.
          Korisnik se obave&scaron;tava tako&#273;e da se u svakom
          trenutku u slu&#269;aju dodatne potrebe mo&#382;e ponovo sa
          sadr&#382;inom istih upoznati putem internet stranice Najmodavca </span
      ><span class="c17"
          ><a
              class="c13"
              href="https://viastro.rs/sr/uslovi-iznajmljivanja"
              >https://viastro.rs/sr/uslovi-iznajmljivanja</a
          ></span
      ><span class="c1"
          >; Korisnik potpisivanjem Ugovora o najmu motornog vozila
          potvr&#273;uje da je upoznat sa svim odredbama Op&scaron;tih
          uslova najma vozila, da je sadr&#382;inu istih razumeo uslovima
          i da ih u celosti prihvata imaju&#263;i u vidu da predstavljaju
          sastavni deo svakog pojedina&#269;nog ugovora o najmu
          vozila.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >Na Ugovor o najmu vozila &#263;e primenjuju pozitivni propisi
          Republike Srbije i ugovara se njihova supsidijerna primena za
          sva prava i obaveze koja nisu istim regulisana pod uslovom da su
          primenjljiva na konkretne slu&#269;ajeve. &nbsp;Na sva sporna
          pitanja koja mogu proiza&#263;i iz Ugovora i Op&scaron;tih
          uslova se ugovara nadle&#382;nost mesno i stvarno nadle&#382;nog
          suda u Beogradu.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >Namodavac i Korisnik &#263;e nastojati da sva sporna pitanja
          prevashodno re&scaron;e mirnim vansudskim putem.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >Korisnik potpisivanjem ugovora potvr&#273;uje da je
          pro&#269;itao odredbe Op&scaron;tih uslova, da je njihovu
          sadr&#382;inu razumeo i da je saglasan da se isti primenjuju kao
          sastavni deo Ugovora.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >Najmodavac zadr&#382;ava pravo da Op&scaron;te uslove najma
          vozila izmeni uz obavezu da ih prethodno objavi na internet
          stranici sa rokom stupanja na snagu od 30 dana od dana objave a
          radi blagovremenog upoznavanja Korisnika sa sadr&#382;inom
          izmena.</span
      >
  </p>
  <p class="c0 c7"><span class="c1"></span></p>
  <p class="c0">
      <span class="c8"
          >2. ZNA&#268;ENJE &nbsp;NEKIH OD IZRAZA U OP&Scaron;TIM USLOVIMA
          POSLOVANJA</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >&rsquo;&rsquo;Najmodavac&rsquo;&rsquo; &ndash; privredno
          dru&scaron;tvo Viastro doo Beograd, sa sedi&scaron;tem na adresi
          ul. Nehruova br.51a, Beograd-Novi
          Beograd, mati&#269;ni broj: 22096737, PIB: 114961759;</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >&rsquo;&rsquo;Najmoprimac&rsquo;&rsquo; &ndash; svako
          fizi&#269;ko ili pravno lice koje iznajmljuje vozilo, odnosno u
          &#269;ije ime se vozilo iznajmljuje;</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >&rsquo;&rsquo;Ugovor&rsquo;&rsquo; &ndash; Ugovor o najmu koji
          se potpisuje prilikom preuzimanja vozila a kojim se vozilo daje
          na kori&scaron;&#263;enje, defini&scaron;u se prava i obaveze
          ugovornih strana u skladu sa ugovornim odredbama i Op&scaron;tim
          uslovima najma kao &scaron;to su primera radi preuzimanje i
          vra&#263;anje vozila, pokri&#263;e, paket opreme i usluga
          uklju&#269;enih u cenu kao i na&#269;in pla&#263;anja. Ugovor
          pored navedenog sadr&#382;i i podaatke o stanju kilometra&#382;e
          vozila, o&scaron;te&#263;enjima i eventualnim nedostacima na
          vozilu i druga prava i obaveze koje obe ugovorne strane svojim
          potpisom u potpunosti prihvataju. Skica o stanju vozila prilikom
          izdavanja i ovi Op&scaron;ti uslovi smatraju se sastavnim delom
          Ugovora o najmu vozila kao njegov prilog;</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >&rsquo;&rsquo;Voza&#269;/Dodatni voza&#269;&rsquo;&rsquo;
          &ndash; je fizi&#269;ko lice navedeno u Ugovoru kao
          &lsquo;&rsquo;Korisnik&rsquo;&rsquo; koje potpisuje Ugovor o
          najmu i preuzima vozilo, a koje je odgovorno za
          po&scaron;tovanje svih odredbi Ugovora i Op&scaron;tih
          uslova;</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >&rsquo;&rsquo;Korisnik&rsquo;&rsquo; &ndash; Najmoprimac,
          Voza&#269; i Dodatni voza&#269; u daljem tekstu Op&scaron;tih
          uslova najma ozna&#269;avaju se jednom re&#269;ju &ndash;
          Korisnik</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >&lsquo;&rsquo;Vozilo&rsquo;&rsquo; je predmet najma Ugovora, a
          &#269;iji podaci su navedeni u Ugovoru.</span
      >
  </p>
  <p class="c0">
      <span class="c8"
          ><br />3. USLOVI I PRAVILA KORI&Scaron;&#262;ENJA VOZILA</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >Najmodavac izdaje Korisniku Vozilo koje je tehni&#269;ki
          ispravno, oprano i sa punim rezervoarom, sa ugovorenom
          pripadaju&#263;om opremom i propratnom dokumentacijom &scaron;to
          Korisnik potpisivanjem Ugovora i potvr&#273;uje. Lice koje u ime
          Korisnika preuzima vozilo i potpisuje Ugovor, ukoliko za to ima
          ovla&scaron;&#263;enje, garantuje i odgovoran je Najmodavcu,
          solidarno sa Korisnikom za po&scaron;tovanje i ispunjenje svih
          ugovornih obaveza. Potpisivanjem Ugovora Korisnik garantuje
          Najmodavcu da ispunjava op&scaron;te uslove za upravljanje
          motornim vozilom i da poseduje sve relevantne isprave u skladu
          sa va&#382;e&#263;im zakonskim i podzakonskim propisima
          Republike Srbije. Prilikom potpisivanja ugovora Korisnik je
          obavezan da Najmodavcu preda na uvid li&#269;ne isprave a
          &#269;ije kopije &#263;e predstavljati sastavni deo Ugovora kao
          prilog.</span
      >
  </p>
  <p class="c6">
      <span class="c1"
          >Korisnik je obavezan da se stara o redovnoj tehni&#269;koj
          ispravnosti vozila i da vodi ra&#269;una i redovno proverava
          parametre kao &scaron;to su stanje te&#269;nosti za
          hla&#273;enje, ulje, ostale te&#269;nosti, visinu pritiska u
          gumama i dr. U slu&#269;aju notifikacija sa instrument table ili
          drugih signalizacija Vozila ili ukoliko Korisnik smatra da
          postoje drugi razlozi za obavljanje servisa ili redovnih servisa
          Korisnik je obavezan da se javi Najmodavcu radi obavljanja
          neophodnih radnji. U slu&#269;aju nastanka &scaron;tete na
          vozilu zbog nepo&scaron;tovanja ovih odredbi Korisnik &#263;e
          biti du&#382;an da nadoknadi tako nastalu &scaron;tetu i
          eventualnu izgubljenu dobit Najmodavca za period
          nemogu&#263;nosti izdavanja vozila usled kr&scaron;enja ovih
          odredbi Op&scaron;tih uslova.</span
      >
  </p>
  <p class="c6">
      <span class="c1"
          ><br />Korisniku je izri&#269;ito zabranjeno da koristiti vozilo
          za slede&#263;e potrebe: trka, off-road vo&#382;nje, vu&#269;u
          drugih vozila ili prikolica, &scaron;kolu vo&#382;nje, prevoz
          opasnih materija, profesionalni prevoz putnika, vo&#382;nju pod
          dejstvom alkohola, narkotika i drugih zakonom zabranjenih
          psihoaktivnih supstanci i/ili bilo koje druge nezakonite
          aktivnosti.</span
      >
  </p>
  <p class="c6">
      <span class="c1"
          ><br />Korisnik je obavezan da vodi ra&#269;una o ispravnosti i
          bezbednosti vozila sa odgovaraju&#263;im stepenom pa&#382;nje
          (dobrog doma&#263;ina odnosno dobrog privrednika u zavisnosti od
          toga koji je pravni standard primenjljiv na konkretan
          slu&#269;aj). Zabranjeno je ostavljanje vozila otklju&#269;anog,
          sa spu&scaron;tenim prozorima ili na drugi na&#269;in
          neobezbe&#273;enog ili sa klju&#269;evima u bravi.<br
      /></span>
  </p>
  <p class="c6">
      <span class="c1"
          >Korisnik je du&#382;an da prilikom vra&#263;anja vozila
          izvr&scaron;i povra&#263;aj istog na adresi Najmodavca sa koje
          je vozilo i preuzeo. Vozilo pre povra&#263;aja mora biti oprano
          spolja i iznutra a rezervoar mora biti pun. Ukoliko ove obaveze
          nisu ispo&scaron;tovane od strane Korisnika, Najmodavac ima
          pravo da naplati usluge pranja i/ili dolivanja goriva prema
          va&#382;e&#263;em cenovniku.</span
      >
  </p>
  <p class="c6">
      <span class="c1"
          ><br />Korisnik mo&#382;e koristiti vozilo za vo&#382;nju u
          Republici Srbiji, dok za prelazak granice i vo&#382;nju u
          slede&#263;im zemljama to mo&#382;e u&#269;initi isklju&#269;ivo
          uz prethodnu pismenu saglasnost Najmodavca: zemlje Evropske
          unije, Crna Gora, Bosna i Hercegovina, Severna Makedonija.
          Prelazak granice i vo&#382;nja u druge zemlje je zabranjena.
          Pored navedenog Korisnik se tako&#273;e zabranjuje vo&#382;nja i
          prelazak administrativnih prelaza na teritoriju AP Kosova i
          Metohije;</span
      >
  </p>
  <p class="c6 c7"><span class="c1"></span></p>
  <p class="c0">
      <span class="c1"
          >Korisnik je du&#382;an da se upozna sa korisni&#269;kim
          uputstvom za svako vozilo, neposredno po preuzimanju istog.
          Tako&#273;e, va&#382;no je da se pridr&#382;ava svih preporuka i
          instrukcija u vezi sa pravilnim kori&scaron;&#263;enjem vozila
          kako bi se obezbedila njegova optimalna funkcionalnost i izbegle
          mogu&#263;e &scaron;tete.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >U slu&#269;aju gubitka fabri&#269;ke garancije vozila koje je
          nastalo kao posledica nepravilnog kori&scaron;&#263;enja vozila
          od strane Korisnika, odnosno kori&scaron;&#263;enja u
          suprotnosti sa pravilima i uslovima fabri&#269;ke garancije,
          Najmodavac ima pravo na naknadu punog iznosa &scaron;tete koju
          tom prilikom pretrpi a koja je nastala kao posledica gore
          opisanih radnji Korisnika.
      </span>
  </p>
  <p class="c16">
      <span
          >Najmodavac zadr&#382;ava pravo da u bilo kom trenutku, bez
          prethodne najave, raskine ugovor i zatra&#382;i povra&#263;aj
          iznajmljenog Vozila. zbog kr&scaron;enja bilo kojih odredbi
          op&scaron;tih uslova od strane korisnika.<br /></span
      ><span class="c11"
          >4.VOZA&#268;KI USLOVI ZA KORISNIKA I OGRANI&#268;ENJA
          NAJMA</span
      ><span class="c1"><br /></span>
  </p>
  <p class="c6">
      <span class="c1"
          >Minimalna godine starosti Korisnika-voza&#269;a za
          zaklju&#269;enje Ugovora o najmu je21 godina.
      </span>
  </p>
  <p class="c6 c7"><span class="c1"></span></p>
  <p class="c6">
      <span class="c1"
          >Korisnik mora da poseduje voza&#269;ku dozvolu koja mora biti
          va&#382;e&#263;a u minimalnom trajanju od pune 2 godine na dan
          zaklju&#269;enja Ugovora o najmu.</span
      >
  </p>
  <p class="c6 c7"><span class="c1"></span></p>
  <p class="c6">
      <span class="c1"
          >U slu&#269;aju ugovaranja prava za Dodatnog voza&#269;a
          iznajmljenog vozila isti mora biti upisan u ugovor i ispunjavati
          iste uslove kao i Korisnik.</span
      >
  </p>
  <p class="c6 c7"><span class="c1"></span></p>
  <p class="c16">
      <span><br /></span
      ><span class="c8"
          >5.KORI&Scaron;&#262;ENJE VOZILA VAN GRANICA REPUBLIKE
          SRBIJE</span
      >
  </p>
  <p class="c6">
      <span class="c1"
          ><br />
          Vo&#382;nja vozila van teritorije Republike Srbije i prelazak
          granice dozvoljen je samo uz prethodnu pisanu saglasnost
          Najmodavca.</span
      >
  </p>
  <p class="c6">
      <span class="c1"
          ><br />Korisnik je obavezan da snosi sve tro&scaron;kove vezane
          za dodatno osiguranje vozila i me&#273;unarodnu dokumentaciju
          koja je u tom slu&#269;aju potrebna. Specifikacija navedenih
          tro&scaron;kova navedena je u odgovaraju&#263;em delu
          cenovnika.</span
      >
  </p>
  <p class="c6">
      <span class="c1"
          ><br />Kr&scaron;enje ovih odredbi, odnosno postupanje Korisnika
          mimo pisane saglasnosti Najmodavca, predstavlja grubo
          kr&scaron;enje odredbi O&scaron;tih uslova i Ugovora zbog kojeg
          Najmodavac ima pravo na raskid ugovora i naknadu eventualno
          pretrpljene &scaron;tete.</span
      >
  </p>
  <p class="c6">
      <span class="c1"
          ><br />Ukoliko vozilo bude kori&scaron;&#263;eno van teritorije
          dozvoljenih zemalja, odnosno bude kori&scaron;&#263;eno za
          prelazak granice i vo&#382;nju u zemljama bez prethodne pisane
          saglasnosti Najmodavca, Korisnik snosi punu odgovornost za
          celokupan iznos &scaron;tete koju kao posledicu takvih
          postupanja pretrpi Najmodavac. Ukoliko izuzetno &scaron;tetu
          koja je nastala kao posledica nedozvoljenih postupanja Korisnika
          nadoknadi Najmodavac, on u tom slu&#269;aju sti&#269;e pravo
          regresa prema Korisniku koja pored iznosa &scaron;tete
          podrazumeva i pravo regresa na naknadu svih prate&#263;ih
          tro&scaron;kova koji u takvom slu&#269;aju nastanu a koji
          podrazumevaju ali se ne ograni&#269;avaju na eventualne sudske i
          advokatske tro&scaron;kove, tro&scaron;kove pla&#263;enih taksi
          i kazni, administrativni tro&scaron;kovi i tome
          sli&#269;no.</span
      >
  </p>
  <p class="c6 c7">
      <span class="c1"><br /></span>
  </p>
  <p class="c3"><span class="c11">6.DOKUMENTACIJA I ODGOVORNOST</span></p>
  <p class="c6">
      <span class="c1"
          ><br />Korisnik je u obavezi da za sve vreme trajanja Ugovora
          &#269;uva dobijenu dokumentaciju za vozilo i sve primerke
          klju&#269;eva od Vozila koje je zaprimio.</span
      >
  </p>
  <p class="c6">
      <span class="c1"
          ><br />U slu&#269;aju gubitka saobra&#263;ajne dozvole,
          klju&#269;a, tablica, nalepnica, polisa osiguranja i tome
          sli&#269;no &ndash; Korisnik je u obavezi da plati iznos za
          preduzimanje radnji Najmodavca u cilju otklanjanja posledica
          prema va&#382;e&#263;em cenovniku. Va&#382;e&#263;i cenovnik u
          ovim slu&#269;ajevima u cenu uklju&#269;uje i manipulativne
          tro&scaron;kove koji tom prilikom nastaju (stvarni
          tro&scaron;kovi i tro&scaron;kovi anga&#382;ovanja zaposlenih
          Najmodavca na otklanjanju posledica gubitka).</span
      >
  </p>
  <p class="c6"><span class="c1">&nbsp;</span></p>
  <p class="c0">
      <span
          >Vozilo se obavezno fotografi&scaron;e od strane zaposlenih
          Najmodavca prilikom preuzimanja i vra&#263;anja istog od strane
          Korisnika, a koje fotografije &#263;e predstavljati sastavni deo
          dokumentacije za predmet i eventualno dokaz u slu&#269;aju
          re&scaron;avanja spornih pitanja.<br /><br /></span
      ><span class="c11" id="depozit-i-naplata">7. DEPOZIT I NAPLATA</span>
  </p>
  <p class="c0">
      <span class="c1"
          >Korisnik je u obavezi da polo&#382;i Depozit prilikom
          preuzimanja vozila.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >Najmodavac ima pravo da iznos Depozita koristi za pokri&#263;e
          slede&#263;ih slu&#269;ajeva: naknade &scaron;tete,
          tro&scaron;kove dolivanja goriva, tro&scaron;kove pranja,
          tro&scaron;kove pla&#263;anja kazni, tro&scaron;kove gubitka
          dokumentacije ili opreme.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >Najmodavac zadr&#382;ava pravo da zadr&#382;i deo ili ceo iznos
          depozita u roku od 30 dana od &nbsp;zavr&scaron;teka najma, u
          cilju dodatnih provera i pokri&#263;a eventualno nepla&#263;enih
          kazni Korisnika, radi pla&#263;anja tro&scaron;kova osiguranja
          i/ili drugih iznosa &scaron;teta koji su nastali usled radnji
          Korisnika a koje se mogu naknadno pojaviti za isplatu.
          Najmodavac zadr&#382;ava pravo regresa prema Korisniku i nakon
          isteka roka od 30dana i povra&#263;aja depozita ukoliko se
          pojavi potreba pla&#263;anja iznosa za Korisnika koji i
          ina&#269;e padaju na njegov teret.</span
      >
  </p>
  <p class="c0">
      <span><br /></span
      ><span class="c8">8. OSIGURANJE I NAKNADA &Scaron;TETE</span>
  </p>
  <p class="c6">
      <span class="c1"
          >Sva vozila Najmodavca su osigurana polisom obaveznog osiguranja
          od autoodgovornosti i kasko osiguranjem sa
          u&#269;e&scaron;&#263;em u &scaron;teti (fran&scaron;iza).</span
      >
  </p>
  <p class="c6">
      <span class="c1"
          ><br />Osnovna polisa kasko osiguranja ne pokriva &scaron;tetu
          koja nastane na: gumama, felnama, staklu vozila, trapu vozila,
          podvozju, enterijeru, motoru, kva&#269;ilu i &scaron;tete koje
          nastanu usled nepa&#382;nje ili neadekvatnog
          kori&scaron;&#263;enja od strane Korisnika.</span
      >
  </p>
  <p class="c6">
      <span class="c1"
          ><br />&Scaron;teta se procenjuje isklju&#269;ivo od strane
          ovla&scaron;&#263;enog procenitelja.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          ><br />Ukoliko se za nastalu &scaron;tetu ne sa&#269;ini
          policijski zapisnik i/ili se ne izvr&scaron;i prijava
          &scaron;tetnog doga&#273;aja iz razloga koji se mogu pripisati u
          krivicu Korisniku celokupan iznos &scaron;tete zajedno sa
          prate&#263;im tro&scaron;kovima, usled nemogu&#263;nosti naplate
          navedenih iznosa od osiguravaju&#263;ih ku&#263;a, padaju
          isklju&#269;ivo i u celosti na teret Korisnika.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >U slu&#269;aju saobra&#263;ajne nezgode u kojoj je
          u&#269;estvovao Korisnik koji NIJE kriv za saobra&#263;ajnu
          nezgodu isti NE&#262;E BITI U OBAVEZI da pla&#263;a iznos
          u&#269;e&scaron;&#263;a u &scaron;teti ukoliko Najmodavcu
          blagovremeno dostavi policijski zapisnik, podatke o drugim
          u&#269;esnicima saobra&#263;ajne nezgode i ukoliko je vozilo
          koristio u skladu sa Ugovorom i Op&scaron;tim uslovima.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >U slu&#269;aju saobra&#263;ajne nezgode u kojoj Korisnik JESTE
          kriv za saobra&#263;ajnu nezgodu isti se &nbsp;obavezuje da
          izvr&scaron;i uplatu nov&#269;anog iznos u&#269;e&scaron;&#263;a
          u &scaron;teti (fran&scaron;izu) u skladu sa va&#382;e&#263;om
          polisom kasko osiguranja.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >Minimalan iznos u&#269;e&scaron;&#263;a za &scaron;tetni
          doga&#273;aj iznosi 100 EUR + PDV, a maksimalan se odre&#273;uje
          prema osiguranoj vrednosti prema osigiranoj vrednosti iz polise
          osiguranja.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >Korisnik je obavezan da nadoknadi PUN iznos &scaron;tete,
          odnosno Najmodavac sti&#269;e pravo regresa prema Korisniku u
          slede&#263;im slu&#269;ajevima:</span
      >
  </p>
  <ol class="c10 lst-kix_list_15-0 start" start="1">
      <li class="c4 li-bullet-0">
          <span class="c1"
              >Neprijavljivanje &scaron;tetnog
              doga&#273;aja/saobra&#263;ajne nezgode policiji i/ili
              Najmodavcu.</span
          >
      </li>
      <li class="c4 li-bullet-0">
          <span class="c1"
              >Nedostavljanje originalnih klju&#269;eva i prate&#263;e
              dokumentacije vozila u slu&#269;aju kra&#273;e iznajmljenog
              vozila,</span
          >
      </li>
      <li class="c4 li-bullet-0">
          <span class="c1"
              >Vo&#382;nje pod uticajem alkohola, i/ili psihoaktivnih
              supstanci i/ili bez va&#382;e&#263;e voza&#269;ke
              dozvole,</span
          >
      </li>
      <li class="c0 c9 c14 li-bullet-0">
          <span class="c1"
              >Kori&scaron;&#263;enje vozila u slu&#269;ajevima koji su
              zabranjeni ovim Op&scaron;tim uslovima (npr. trke, off-road,
              bez dozvole za izlazak iz zemlje).</span
          >
      </li>
  </ol>
  <p class="c3">
      <span><br /></span
      ><span class="c8"
          >9. POSTUPANJE U SLU&#268;AJU SAOBRA&#262;AJNE NEZGODE I
          KRA&#272;E</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >U slu&#269;aju nastanka saobra&#263;ajne nezgode u kojem
          u&#269;estvuje Korisnik i/ili bilo koje drugo
          ovla&scaron;&#263;eno ili neovla&scaron;&#263;eno lice &ndash;
          Korisnik je obavezan da odmah obavesti nadle&#382;nu slu&#382;bu
          policije i Najmodavca, kao i da dostavi uredno popunjen i overen
          policijski zapisnik.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >U slu&#269;aju kra&#273;e vozila &ndash; Korisnik je obavezan
          da odmah obavestiti nadle&#382;nu slu&#382;bu policije i
          Najmodavca kao i da Najmodavcu preda bez odlaganja originalne
          klju&#269;eve i prate&#263;u dokumentaciju za
          vozilo.Kr&scaron;enje ovih odredbi prestavljaju grube povrede
          Op&scaron;tih uslova zbog kojih Najmodavac ima pravo da od
          Korisnika potra&#382;uje celokupan iznos tako prouzrokovane
          &scaron;tete.
      </span>
  </p>
  <p class="c3">
      <span><br /></span
      ><span class="c8">10. OPREMA I UNUTRA&Scaron;NJOST</span>
  </p>
  <p class="c0">
      <span class="c1"
          >Sva dodatna oprema za iznajmljeno vozilo (GPS, sedi&scaron;ta,
          lanci i sl.) mora biti vra&#263;ena po prestanku ugovora
          neo&scaron;te&#263;ena zajedno sa vozilom.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >U slu&#269;aju gubitka ili o&scaron;te&#263;enja dodatne opreme
          koji se mogu pripisati u krivicu Korisniku ili su nastali na
          osnovu okolnosti koje padaju na teret Korisnika, Najmodavac ima
          pravo da naplati od Korisnika iznose istih prema
          va&#382;e&#263;em cenovniku.</span
      >
  </p>
  <p class="c0">
      <span
          >Zabranjeno je pu&scaron;enje u vozilu i kao i svako
          pona&scaron;anje prilikom kori&scaron;&#263;enja vozila koja
          mogu proizrokovati te&scaron;ka o&scaron;te&#263;enja enterijera
          (fleke, mirisi). U slu&#269;aju kr&scaron;enja ovih odredbi
          Najmodavac ima pravo da naplati Korisniku usluge dubinskog
          pranja vozila prema va&#382;e&#263;em cenovniku.<br /><br /></span
      ><span class="c11">11. KA&Scaron;NJENJE I POVRA&#262;AJ</span>
  </p>
  <p class="c0">
      <span class="c1"
          >Ka&scaron;njenje do 30 minuta: Najmodavac &#263;e tolerisati
          maksimalno ka&scaron;njenje sa povratom vozila pri prestanku
          Ugovora do najvi&scaron;e 30 minuta.
      </span>
  </p>
  <p class="c0">
      <span class="c1"
          >Ka&scaron;njenje preko 30 minuta: U slu&#269;aju
          ka&scaron;njenja sa povratom vozila po prestanku Ugovora od
          preko 30 minuta, smatra&#263;e se da je Korisnik produ&#382;io
          najam Vozila za jo&scaron; jedan dodatni dan najma pod istim
          uslovima kao &scaron;to je prethodno ugovoreno.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >Korisnik je obavezan da izvr&scaron;i povra&#263;aj Vozila na
          lokaciju sa koje je isto preuzeo ili drugu lokaciju ali samo uz
          obavezno postojanje prethodnog pisanog dogovora o promeni
          lokacije. Pisani dogovor u smislu odredbe ovog &#269;lana
          podrazumeva I razmenu poruka putem elektronskih sredstava
          komunikacije.</span
      >
  </p>
  <p class="c0 c2">
      <span class="c8"><br />12. OTKAZIVANJE REZERVACIJE</span>
  </p>
  <p class="c0 c2">
      <span class="c1"
          >Otkazivanje do 48h pre po&#269;etka najma&ndash; Korisnik
          mo&#382;e otkazati rezervaciju vozila najkasnije 48 sati pre
          po&#269;etka najma vozila bez nastanka dodatnih obaveza i/ili
          tro&scaron;kova.</span
      >
  </p>
  <p class="c0 c2">
      <span class="c1"
          >Otkazivanje manje od 48h &ndash; U slu&#269;aju da Korisnik
          otka&#382;e rezervaciju vozila u roku kra&#263;em od 48
          &#269;asova pre po&#269;etka najma u obavezi je da isplati
          Najmodavcu iznos od 30% od ukupnog iznosa najma.</span
      >
  </p>
  <p class="c0 c2">
      <span class="c1"
          >Otkazivanje manje od 24h &ndash; U slu&#269;aju da Korisnik
          otka&#382;e rezervaciju vozila u roku kra&#263;em od 24
          &#269;asa pre po&#269;etka najma u obavezi je da isplati
          Najmodavcu iznos od 50% od ukupnog iznosa najma.</span
      >
  </p>
  <p class="c0 c2">
      <span class="c1"
          >Nepojavljivanje &ndash; U slu&#269;aju da se Korisnik ne pojavi
          u dogovorenom terminu primopredaje vozila u obavezi je da
          isplati Najmodavcu naknadu u iznosu od 100% iznosanajma.</span
      >
  </p>
  <p class="c0">
      <span><br /><br /></span
      ><span class="c11"
          >13. ZA&Scaron;TITA PODATAKA O LI&#268;NOSTI</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >Li&#269;ni podaci Korisnika koriste se isklju&#269;ivo za
          obradu najma u skladu sa Zakonom o za&scaron;titi podataka o
          li&#269;nosti.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >Korisnik je potpisivanjem ugovora dao saglasnost i upoznao se
          da Obave&scaron;tenjem o obradi podataka o li&#269;nosti od
          strane Najmodavca (u svojstvu Rukovaoca) a tako&#273;e je sa
          istim saglasan. Korisnik je upoznat da Najmodavac obra&#273;uje
          sve podatke koje je upisao i predao Najmodavcu prilikom
          zaklju&#269;enja Ugovora, i to: mesto i datum zaklju&#269;enja
          ugovora, ime i prezime Korisnika, broj li&#269;ne karte, jmbg,
          broj saobra&#263;ajne i voza&#269;ke dozvole,
          prebivali&scaron;te, telefon, e-mail. Svrha obrade podataka
          jeste zaklju&#269;enje i izvr&scaron;enje ugovora o najmu i
          sprovo&#273;enje marketin&scaron;kih aktivnosti prodavca i
          &#269;uvaju se u periodu od tri godine od dana pristanka. Pravni
          osnov obrade jeste:</span
      >
  </p>
  <ul class="c10 lst-kix_list_12-0 start">
      <li class="c4 li-bullet-0">
          <span class="c1">Pristanak lica na koje se podaci odnose</span>
      </li>
      <li class="c4 li-bullet-0">
          <span class="c1"
              >Obrada je neophodna za izvr&scaron;enje ugovora
              zaklju&#269;enog sa licem na koji se podaci odnose</span
          >
      </li>
      <li class="c4 li-bullet-0">
          <span class="c1"
              >Izvr&scaron;avanje zakonom utvr&#273;enih obaveza.</span
          >
      </li>
      <li class="c4 li-bullet-0">
          <span class="c1"
              >Lice ima pravo pristupa, pravo na ispravku, dopunu,
              brisanje, ograni&#269;enje i prenosivost podataka, kao i
              pravo na prigovor i automatizovano dono&scaron;enje
              pojedina&#269;nih odluka. Lice ima pravo na opoziv pristanka
              u bilo koje vreme, pri &#269;emu opoziv pristanka ne
              uti&#269;e na dopu&scaron;tenost obrade pre opoziva. U
              slu&#269;aju opoziva pristanka, Rukovalac ne&#263;e
              obra&#273;ivati podatke Lica na koje se opoziv odnosi, osim
              ukoliko Rukovalac ima zakonsko ovla&scaron;&#263;enje za
              obradu. Navedene zahteve Lica dostavljaju e-mailom na e-
              mail adresu </span
          ><span class="c15"
              ><a class="c13" href="mailto:office@viastro.rs"
                  >office@viastro.rs</a
              ></span
          ><span class="c1">; </span>
      </li>
      <li class="c4 li-bullet-0">
          <span class="c1"
              >Rukovalac &#263;e na svaki zahtev odgovoriti u
              najkra&#263;em mogu&#263;em roku, a u svakom slu&#269;aju
              najkasnije u roku od 30 dana od prijema zahteva u skladu sa
              &#269;lanom 21. Zakona o za&scaron;titi podataka o
              li&#269;nosti. Lice mo&#382;e podneti pritu&#382;bu u vezi
              sa obradom svojih podataka o li&#269;nosti pred Poverenikom
              za informacije od javnog zna&#269;aja i za&scaron;titu
              podataka o li&#269;nosti.</span
          >
      </li>
  </ul>
  <p class="c0 c7 c9"><span class="c1"></span></p>
  <p class="c0">
      <span class="c8"
          >14. ZA&Scaron;TITA POTRO&Scaron;A&#268;A I REKLAMACIJE</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >Imaju&#263;i u vidu da Korisnik kao ugovorna mo&#382;e biti i
          fizi&#269;ko lice odredbe Ugovora o najmu i Op&scaron;tih uslova
          najma su tako definisane da se Korisnik na jasan i nedvosmislen
          na&#269;in prilikom zaklju&#269;enja Ugovora obave&scaron;tava
          o:</span
      >
  </p>
  <ul class="c10 lst-kix_list_14-0 start">
      <li class="c4 li-bullet-0">
          <span class="c1">Osnovnim obele&#382;jima usluge</span>
      </li>
      <li class="c4 li-bullet-0">
          <span class="c1"
              >Poslovnom imenu, mati&#269;nom broju, adresi sedi&scaron;ta
              i broju telefona</span
          >
      </li>
      <li class="c4 li-bullet-0">
          <span class="c1"
              >Prodajnoj ceni usluga ili na&#269;inu na koji &#263;e se
              prodajna cena usluga obra&#269;unati ukoliko se zbog prirode
              usluge prodajna cena ne mo&#382;e obra&#269;unati
              unapred</span
          >
      </li>
      <li class="c4 li-bullet-0">
          <span class="c1"
              >Na&#269;inu pla&#263;anja, na&#269;inu i roku isporuke ,
              na&#269;inu izvr&scaron;enja drugih ugovornih obaveza</span
          >
      </li>
      <li class="c4 li-bullet-0">
          <span class="c1"
              >Postojanju zakonske odgovornosti zbog nesaobraznosti usluge
              ugovoru</span
          >
      </li>
      <li class="c4 li-bullet-0">
          <span class="c1"
              >Na&#269;inu izjavljivanja reklamacije trgovcu, a
              naro&#269;ito o mestu prijema i na&#269;inu postupanja
              trgovca po njima, kao i uslovima koji se odnose na
              ostvarivanje prava potro&scaron;a&#269;a po osnovu
              saobraznosti</span
          >
      </li>
      <li class="c16 c14 c9 li-bullet-0">
          <span class="c1"
              >Mogu&#263;nosti vansudskog re&scaron;avanja sporova</span
          >
      </li>
      <li class="c4 li-bullet-0">
          <span class="c1">Trajanju ugovora</span>
      </li>
      <li class="c4 li-bullet-0">
          <span class="c1">Minimalnom trajanju ugovornih obaveza</span>
      </li>
      <li class="c4 li-bullet-0">
          <span class="c1"
              >Funkcionalnosti, uklju&#269;uju&#263;i i mere tehni&#269;ke
              za&scaron;tite digitalnog sadr&#382;aja</span
          >
      </li>
  </ul>
  <p class="c0 c7 c9"><span class="c1"></span></p>
  <p class="c0">
      <span class="c1"
          >Najmodavac obave&scaron;tava Korisnika da radi ostvarivanja
          svojih prava mo&#382;e izjaviti reklamaciju radi ostvarivanja
          svojih prava na e-mail adresu office@viastro.rs ili
          telefon+38169656555; Korisnik se detaljnije mo&#382;e
          informisati o proceduri na&#269;inu izjavljivanja reklamacije
          pristupom na link www.viastro.rs/reklamacije.</span
      >
  </p>
  <p class="c0 c7"><span class="c1"></span></p>
  <p class="c0 c7 c12">
      <span class="c1"><br /><br /><br /></span>
  </p>
  `;

export const rentalConditionsRu = `
  <p class="c3">
      <span
          >ОБЩИЕ УСЛОВИЯ АРЕНДЫ ТРАНСПОРТНЫХ СРЕДСТВ - VIASTRO DOO
          <br />📍 Адрес: ул. Нехруова 51а, Нови Београд<br />📉 ИНН: 114961759 | Регистрационный номер: 22096737<br />📧 Email: office@viastro.rs | 📞 Тел: 069/656-555<br /><br /></span
      ><span class="c8"
          >1. ОБЩИЕ ПОЛОЖЕНИЯ И ОПРЕДЕЛЕНИЯ ПОНЯТИЙ</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          ><br />Общие условия аренды транспортных средств являются неотъемлемой частью каждого Договора аренды транспортного средства, заключенного с компанией VIASTRO DOO БЕЛГРАД-НОВИ-БЕЛГРАД.</span
      >
  </p>
  <p class="c0">
      <span
          ><br />Пользователю в момент подписания договора аренды транспортного средства были представлены положения Общих условий. Пользователь также информируется, что в случае дополнительной необходимости он может в любое время повторно ознакомиться с их содержанием через веб-сайт Арендодателя </span
      ><span class="c17"
          ><a
              class="c13"
              href="https://viastro.rs/ru/uslovi-iznajmljivanja"
              >https://viastro.rs/ru/uslovi-iznajmljivanja</a
          ></span
      ><span class="c1"
          >; Подписывая Договор аренды транспортного средства, Пользователь подтверждает, что он ознакомлен со всеми положениями Общих условий аренды транспортных средств, понял их содержание и полностью их принимает, имея в виду, что они являются неотъемлемой частью каждого отдельного договора аренды транспортного средства.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >На Договор аренды транспортного средства распространяются действующие нормативные акты Республики Сербия, и договорена их субсидиарная применимость для всех прав и обязанностей, которые им не регулируются, при условии, что они применимы к конкретным случаям. По всем спорным вопросам, которые могут возникнуть из Договора и Общих условий, договорена юрисдикция местного и предметно компетентного суда в Белграде.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >Арендодатель и Пользователь будут стремиться разрешить все спорные вопросы в первую очередь мирным внесудебным путем.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >Подписывая договор, Пользователь подтверждает, что он прочитал положения Общих условий, понял их содержание и согласен с их применением как неотъемлемой части Договора.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >Арендодатель оставляет за собой право изменять Общие условия аренды транспортных средств с обязательством предварительно опубликовать их на веб-сайте со сроком вступления в силу через 30 дней с даты публикации для своевременного ознакомления Пользователя с содержанием изменений.</span
      >
  </p>
  <p class="c0 c7"><span class="c1"></span></p>
  <p class="c0">
      <span class="c8"
          >2. ЗНАЧЕНИЕ НЕКОТОРЫХ ВЫРАЖЕНИЙ В ОБЩИХ УСЛОВИЯХ ДЕЯТЕЛЬНОСТИ</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >"Арендодатель" - компания Viastro doo Белград, с местонахождением по адресу ул. Нехруова, д. 51а, Белград-Нови-Београд, регистрационный номер: 22096737, ИНН: 114961759;</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >"Арендатор" - любое физическое или юридическое лицо, которое арендует транспортное средство, или от имени которого арендуется транспортное средство;</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >"Договор" - Договор аренды, который подписывается при получении транспортного средства и которым транспортное средство передается в пользование, определяются права и обязанности сторон в соответствии с договорными положениями и Общими условиями аренды, такие как, например, получение и возврат транспортного средства, покрытие, пакет оборудования и услуг, включенных в цену, а также способ оплаты. Договор, помимо прочего, содержит данные о пробеге транспортного средства, повреждениях и возможных недостатках транспортного средства и другие права и обязанности, которые обе стороны договора полностью принимают своими подписями. Схема состояния транспортного средства при выдаче и настоящие Общие условия считаются неотъемлемой частью Договора аренды транспортного средства как его приложение;</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >"Водитель/Дополнительный водитель" - это физическое лицо, указанное в Договоре как "Пользователь", которое подписывает Договор аренды и получает транспортное средство и которое ответственно за соблюдение всех положений Договора и Общих условий;</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >"Пользователь" - Арендатор, Водитель и Дополнительный водитель в дальнейшем тексте Общих условий аренды обозначаются одним словом - Пользователь.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >"Транспортное средство" является предметом аренды по Договору, данные о котором указаны в Договоре.</span
      >
  </p>
  <p class="c0">
      <span class="c8"
          ><br />3. УСЛОВИЯ И ПРАВИЛА ИСПОЛЬЗОВАНИЯ ТРАНСПОРТНОГО СРЕДСТВА</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >Арендодатель передает Пользователю Транспортное средство, которое является технически исправным, вымытым и с полным баком, с договоренным соответствующим оборудованием и сопроводительной документацией, что Пользователь подтверждает подписанием Договора. Лицо, которое от имени Пользователя получает транспортное средство и подписывает Договор, если оно уполномочено на это, гарантирует и несет ответственность перед Арендодателем солидарно с Пользователем за соблюдение и выполнение всех договорных обязательств. Подписывая Договор, Пользователь гарантирует Арендодателю, что он соответствует общим условиям для управления транспортным средством и имеет все соответствующие документы в соответствии с действующими законодательными и подзаконными актами Республики Сербия. При подписании договора Пользователь обязан предъявить Арендодателю для ознакомления личные документы, копии которых будут являться неотъемлемой частью Договора как приложение.</span
      >
  </p>
  <p class="c6">
      <span class="c1"
          >Пользователь обязан заботиться о регулярной технической исправности транспортного средства и следить за такими параметрами, как уровень охлаждающей жидкости, масла, других жидкостей, давление в шинах и т.д. В случае уведомлений с приборной панели или других сигнализаций Транспортного средства или если Пользователь считает, что есть другие причины для проведения сервисного или регулярного обслуживания, Пользователь обязан обратиться к Арендодателю для выполнения необходимых действий. В случае возникновения ущерба транспортному средству из-за несоблюдения этих положений Пользователь будет обязан возместить таким образом причиненный ущерб и возможную упущенную выгоду Арендодателя за период невозможности сдачи транспортного средства в аренду из-за нарушения этих положений Общих условий.</span
      >
  </p>
  <p class="c6">
      <span class="c1"
          ><br />Пользователю строго запрещено использовать транспортное средство для следующих целей: гонки, внедорожное вождение, буксировка других транспортных средств или прицепов, школа вождения, перевозка опасных материалов, профессиональные перевозки пассажиров, вождение в состоянии алкогольного, наркотического опьянения и других запрещенных законом психоактивных веществ и/или любые другие незаконные действия.</span
      >
  </p>
  <p class="c6">
      <span class="c1"
          ><br />Пользователь обязан заботиться о исправности и безопасности транспортного средства с надлежащей степенью внимания (доброго хозяина или доброго предпринимателя в зависимости от того, какой правовой стандарт применим к конкретному случаю). Запрещено оставлять транспортное средство незапертым, с опущенными стеклами или иным образом незащищенным или с ключами в замке зажигания.<br
      /></span>
  </p>
  <p class="c6">
      <span class="c1"
          >Пользователь обязан при возврате транспортного средства произвести возврат того же по адресу Арендодателя, с которого транспортное средство было получено. Транспортное средство перед возвратом должно быть вымыто снаружи и внутри, а бак должен быть полным. Если эти обязательства не выполнены Пользователем, Арендодатель имеет право взимать плату за услуги мойки и/или долива топлива согласно действующему прайс-листу.</span
      >
  </p>
  <p class="c6">
      <span class="c1"
          ><br />Пользователь может использовать транспортное средство для вождения в Республике Сербия, в то время как для пересечения границы и вождения в следующих странах он может сделать это исключительно при наличии предварительного письменного согласия Арендодателя: страны Европейского Союза, Черногория, Босния и Герцеговина, Северная Македония. Пересечение границы и вождение в другие страны запрещено. Кроме того, Пользователю также запрещается вождение и пересечение административных переходов на территории АП Косово и Метохия;</span
      >
  </p>
  <p class="c6 c7"><span class="c1"></span></p>
  <p class="c0">
      <span class="c1"
          >Пользователь обязан ознакомиться с руководством пользователя для каждого транспортного средства непосредственно после его получения. Также важно придерживаться всех рекомендаций и инструкций, касающихся правильного использования транспортного средства, чтобы обеспечить его оптимальную функциональность и избежать возможных повреждений.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >В случае утраты заводской гарантии на транспортное средство, которая возникла в результате неправильного использования транспортного средства Пользователем, то есть использования в противоречии с правилами и условиями заводской гарантии, Арендодатель имеет право на возмещение полной суммы ущерба, который он при этом понес и который возник как следствие вышеописанных действий Пользователя.
      </span>
  </p>
  <p class="c16">
      <span
          >Арендодатель оставляет за собой право в любое время, без предварительного уведомления, расторгнуть договор и потребовать возврата арендованного Транспортного средства из-за нарушения Пользователем любых положений общих условий.<br /></span
      ><span class="c11"
          >4. ВОДИТЕЛЬСКИЕ УСЛОВИЯ ДЛЯ ПОЛЬЗОВАТЕЛЯ И ОГРАНИЧЕНИЯ АРЕНДЫ</span
      ><span class="c1"><br /></span>
  </p>
  <p class="c6">
      <span class="c1"
          >Минимальный возраст Пользователя-водителя для заключения Договора аренды составляет 21 год.
      </span>
  </p>
  <p class="c6 c7"><span class="c1"></span></p>
  <p class="c6">
      <span class="c1"
          >Пользователь должен иметь водительское удостоверение, которое должно быть действительным в течение минимум полных 2 лет на дату заключения Договора аренды.</span
      >
  </p>
  <p class="c6 c7"><span class="c1"></span></p>
  <p class="c6">
      <span class="c1"
          >В случае договоренности о праве для Дополнительного водителя арендованного транспортного средства, последний должен быть вписан в договор и соответствовать тем же условиям, что и Пользователь.</span
      >
  </p>
  <p class="c6 c7"><span class="c1"></span></p>
  <p class="c16">
      <span><br /></span
      ><span class="c8"
          >5. ИСПОЛЬЗОВАНИЕ ТРАНСПОРТНОГО СРЕДСТВА ЗА ПРЕДЕЛАМИ ГРАНИЦ РЕСПУБЛИКИ СЕРБИЯ</span
      >
  </p>
  <p class="c6">
      <span class="c1"
          ><br />
          Вождение транспортного средства за пределами территории Республики Сербия и пересечение границы разрешено только при наличии предварительного письменного согласия Арендодателя.</span
      >
  </p>
  <p class="c6">
      <span class="c1"
          ><br />Пользователь обязан нести все расходы, связанные с дополнительным страхованием транспортного средства и международной документацией, которая в таком случае требуется. Спецификация указанных расходов указана в соответствующем разделе прайс-листа.</span
      >
  </p>
  <p class="c6">
      <span class="c1"
          ><br />Нарушение этих положений, то есть действия Пользователя в обход письменного согласия Арендодателя, представляет собой грубое нарушение положений Общих условий и Договора, по которому Арендодатель имеет право на расторжение договора и возмещение возможного понесенного ущерба.</span
      >
  </p>
  <p class="c6">
      <span class="c1"
          ><br />Если транспортное средство будет использоваться за пределами территории разрешенных стран, то есть будет использоваться для пересечения границы и вождения в странах без предварительного письменного согласия Арендодателя, Пользователь несет полную ответственность за всю сумму ущерба, который как следствие таких действий понесет Арендодатель. Если ущерб, который возник в результате неразрешенных действий Пользователя, возместит Арендодатель, он в этом случае приобретает право регресса к Пользователю, которое помимо суммы ущерба подразумевает и право регресса на возмещение всех сопутствующих расходов, которые в таком случае возникают и которые подразумевают, но не ограничиваются возможными судебными и адвокатскими расходами, расходами на оплаченные такси и штрафы, административные расходы и тому подобное.</span
      >
  </p>
  <p class="c6 c7">
      <span class="c1"><br /></span>
  </p>
  <p class="c3"><span class="c11">6. ДОКУМЕНТАЦИЯ И ОТВЕТСТВЕННОСТЬ</span></p>
  <p class="c6">
      <span class="c1"
          ><br />Пользователь обязан в течение всего срока действия Договора хранить полученную документацию на транспортное средство и все экземпляры ключей от Транспортного средства, которые он получил.</span
      >
  </p>
  <p class="c6">
      <span class="c1"
          ><br />В случае утери техпаспорта, ключей, номерных знаков, наклеек, страхового полиса и тому подобного - Пользователь обязан оплатить сумму за предпринятые Арендодателем действия по устранению последствий согласно действующему прайс-листу. Действующий прайс-лист в этих случаях включает в цену и операционные расходы, которые при этом возникают (фактические расходы и расходы по задействованию сотрудников Арендодателя на устранение последствий утери).</span
      >
  </p>
  <p class="c6"><span class="c1">&nbsp;</span></p>
  <p class="c0">
      <span
          >Транспортное средство обязательно фотографируется сотрудниками Арендодателя при получении и возврате его Пользователем, и эти фотографии будут составлять неотъемлемую часть документации по предмету и возможное доказательство в случае разрешения спорных вопросов.<br /><br /></span
      ><span class="c11" id="depozit-i-naplata">7. ДЕПОЗИТ И ОПЛАТА</span>
  </p>
  <p class="c0">
      <span class="c1"
          >Пользователь обязан внести Депозит при получении транспортного средства.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >Арендодатель имеет право использовать сумму Депозита для покрытия следующих случаев: возмещение ущерба, расходы на долив топлива, расходы на мойку, расходы на оплату штрафов, расходы на утерю документации или оборудования.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >Арендодатель оставляет за собой право удержать часть или всю сумму депозита в течение 30 дней с момента окончания аренды, с целью дополнительных проверок и покрытия возможных неоплаченных штрафов Пользователя, для оплаты расходов по страхованию и/или других сумм ущерба, которые возникли в результате действий Пользователя и которые могут появиться для выплаты впоследствии. Арендодатель оставляет за собой право регресса к Пользователю и после истечения срока в 30 дней и возврата депозита, если возникнет необходимость оплаты сумм за Пользователя, которые в любом случае ложатся на его счет.</span
      >
  </p>
  <p class="c0">
      <span><br /></span
      ><span class="c8">8. СТРАХОВАНИЕ И ВОЗМЕЩЕНИЕ УЩЕРБА</span>
  </p>
  <p class="c6">
      <span class="c1"
          >Все транспортные средства Арендодателя застрахованы полисом обязательного страхования автогражданской ответственности и полисом каско с участием в ущербе (франшиза).</span
      >
  </p>
  <p class="c6">
      <span class="c1"
          ><br />Основной полис каско не покрывает ущерб, возникший на: шинах, дисках, стеклах транспортного средства, шасси, ходовой части, салоне, двигателе, сцеплении и ущерб, возникший due to небрежности или ненадлежащего использования со стороны Пользователя.</span
      >
  </p>
  <p class="c6">
      <span class="c1"
          ><br />Ущерб оценивается исключительно уполномоченным оценщиком.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          ><br />Если по причиненному ущербу не составляется полицейский протокол и/или не производится уведомление о страховом случае по причинам, которые могут быть отнесены к вине Пользователя, вся сумма ущерба вместе с сопутствующими расходами, из-за невозможности взыскания указанных сумм со страховых компаний, ложатся исключительно и полностью на счет Пользователя.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >В случае дорожно-транспортного происшествия, в котором участвовал Пользователь, который НЕ виновен в дорожно-транспортном происшествии, он НЕ БУДЕТ ОБЯЗАН оплачивать сумму участия в ущербе, если Арендодателю своевременно предоставит полицейский протокол, данные о других участниках дорожно-транспортного происшествия и если он использовал транспортное средство в соответствии с Договором и Общими условиями.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >В случае дорожно-транспортного происшествия, в котором Пользователь виновен в дорожно-транспортном происшествии, он обязуется произвести оплату денежной суммы участия в ущербе (франшизы) в соответствии с действующим полисом каско.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >Минимальная сумма участия в страховом случае составляет 100 евро + НДС, а максимальная определяется в соответствии со страховой стоимостью по полису страхования.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >Пользователь обязан возместить ПОЛНУЮ сумму ущерба, то есть Арендодатель приобретает право регресса к Пользователю в следующих случаях:</span
      >
  </p>
  <ol class="c10 lst-kix_list_15-0 start" start="1">
      <li class="c4 li-bullet-0">
          <span class="c1"
              >Неуведомление о страховом случае/дорожно-транспортном происшествии полиции и/или Арендодателю.</span
          >
      </li>
      <li class="c4 li-bullet-0">
          <span class="c1"
              >Непредставление оригиналов ключей и сопроводительной документации транспортного средства в случае кражи арендованного транспортного средства,</span
          >
      </li>
      <li class="c4 li-bullet-0">
          <span class="c1"
              >Вождения под воздействием алкоголя, и/или психоактивных веществ и/или без действительного водительского удостоверения,</span
          >
      </li>
      <li class="c0 c9 c14 li-bullet-0">
          <span class="c1"
              >Использование транспортного средства в случаях, которые запрещены настоящими Общими условиями (например, гонки, внедорожье, без разрешения на выезд из страны).</span
          >
      </li>
  </ol>
  <p class="c3">
      <span><br /></span
      ><span class="c8"
          >9. ДЕЙСТВИЯ В СЛУЧАЕ ДОРОЖНО-ТРАНСПОРТНОГО ПРОИСШЕСТВИЯ И КРАЖИ</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >В случае возникновения дорожно-транспортного происшествия, в котором участвует Пользователь и/или любое другое уполномоченное или неуполномоченное лицо - Пользователь обязан немедленно уведомить компетентную полицейскую службу и Арендодателя, а также предоставить properly заполненный и заверенный полицейский протокол.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >В случае кражи транспортного средства - Пользователь обязан немедленно уведомить компетентную полицейскую службу и Арендодателя, а также передать Арендодателю без задержки оригиналы ключей и сопроводительную документацию на транспортное средство. Нарушение этих положений представляет собой грубые нарушения Общих условий, по которым Арендодатель имеет право потребовать от Пользователя всю сумму причиненного таким образом ущерба.
      </span>
  </p>
  <p class="c3">
      <span><br /></span
      ><span class="c8">10. ОБОРУДОВАНИЕ И САЛОН</span>
  </p>
  <p class="c0">
      <span class="c1"
          >Все дополнительное оборудование для арендованного транспортного средства (GPS, детские сиденья, цепи и т.д.) должно быть возвращено по окончании договора в неповрежденном состоянии вместе с транспортным средством.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >В случае утери или повреждения дополнительного оборудования, которые могут быть отнесены к вине Пользователя или возникли due to обстоятельств, которые ложатся на счет Пользователя, Арендодатель имеет право взимать с Пользователя их стоимость согласно действующему прайс-листу.</span
      >
  </p>
  <p class="c0">
      <span
          >Запрещено курение в транспортном средстве, а также любое поведение при использовании транспортного средства, которое может привести к серьезным повреждениям салона (пятна, запахи). В случае нарушения этих положений Арендодатель имеет право взимать с Пользователя плату за услуги глубокой чистки салона согласно действующему прайс-листу.<br /><br /></span
      ><span class="c11">11. ОПОЗДАНИЕ И ВОЗВРАТ</span>
  </p>
  <p class="c0">
      <span class="c1"
          >Опоздание до 30 минут: Арендодатель будет терпеть максимальное опоздание с возвратом транспортного средства по окончании Договора до 30 минут.
      </span>
  </p>
  <p class="c0">
      <span class="c1"
          >Опоздание свыше 30 минут: В случае опоздания с возвратом транспортного средства по окончании Договора свыше 30 минут, будет считаться, что Пользователь продлил аренду Транспортного средства еще на один дополнительный день аренды на тех же условиях, как было ранее договорено.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >Пользователь обязан произвести возврат Транспортного средства на локацию, с которой оно было получено, или на другую локацию, но только при обязательном наличии предварительной письменной договоренности об изменении локации. Письменная договоренность в смысле положений этой статьи подразумевает и обмен сообщениями через электронные средства связи.</span
      >
  </p>
  <p class="c0 c2">
      <span class="c8"><br />12. ОТМЕНА БРОНИРОВАНИЯ</span>
  </p>
  <p class="c0 c2">
      <span class="c1"
          >Отмена до 48 часов до начала аренды - Пользователь может отменить бронирование транспортного средства не позднее чем за 48 часов до начала аренды транспортного средства без возникновения дополнительных обязательств и/или расходов.</span
      >
  </p>
  <p class="c0 c2">
      <span class="c1"
          >Отмена менее чем за 48 часов - В случае, если Пользователь отменяет бронирование транспортного средства в срок менее 48 часов до начала аренды, он обязан выплатить Арендодателю сумму в размере 30% от общей суммы аренды.</span
      >
  </p>
  <p class="c0 c2">
      <span class="c1"
          >Отмена менее чем за 24 часа - В случае, если Пользователь отменяет бронирование транспортного средства в срок менее 24 часов до начала аренды, он обязан выплатить Арендодателю сумму в размере 50% от общей суммы аренды.</span
      >
  </p>
  <p class="c0 c2">
      <span class="c1"
          >Неявка - В случае, если Пользователь не явится в согласованный срок передачи транспортного средства, он обязан выплатить Арендодателю компенсацию в размере 100% суммы аренды.</span
      >
  </p>
  <p class="c0">
      <span><br /><br /></span
      ><span class="c11"
          >13. ЗАЩИТА ПЕРСОНАЛЬНЫХ ДАННЫХ</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >Персональные данные Пользователя используются исключительно для обработки аренды в соответствии с Законом о защите персональных данных.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >Подписывая договор, Пользователь дал согласие и ознакомился с Уведомлением об обработке персональных данных со стороны Арендодателя (в качестве Контролера) и также согласен с ним. Пользователь уведомлен, что Арендодатель обрабатывает все данные, которые он ввел и предоставил Арендодателю при заключении Договора, а именно: место и дата заключения договора, имя и фамилия Пользователя, номер удостоверения личности, ИНН, номер техпаспорта и водительского удостоверения, место жительства, телефон, e-mail. Цель обработки данных - заключение и исполнение договора аренды и проведение маркетинговых активностей продавца, и они хранятся в течение периода три года с даты согласия. Правовое основание обработки заключается в:</span
      >
  </p>
  <ul class="c10 lst-kix_list_12-0 start">
      <li class="c4 li-bullet-0">
          <span class="c1">Согласие лица, на которое относятся данные</span>
      </li>
      <li class="c4 li-bullet-0">
          <span class="c1"
              >Обработка необходима для исполнения договора, заключенного с лицом, на которое относятся данные</span
          >
      </li>
      <li class="c4 li-bullet-0">
          <span class="c1"
              >Исполнение установленных законом обязательств.</span
          >
      </li>
      <li class="c4 li-bullet-0">
          <span class="c1"
              >Лицо имеет право доступа, право на исправление, дополнение, удаление, ограничение и переносимость данных, а также право на возражение и автоматизированное принятие индивидуальных решений. Лицо имеет право отозвать согласие в любое время, при этом отзыв согласия не влияет на допустимость обработки до отзыва. В случае отзыва согласия, Контролер не будет обрабатывать данные Лица, на которое относится отзыв, за исключением случаев, когда Контролер имеет законное полномочие на обработку. Указанные запросы Лица направляются по электронной почте на адрес </span
          ><span class="c15"
              ><a class="c13" href="mailto:office@viastro.rs"
                  >office@viastro.rs</a
              ></span
          ><span class="c1">; </span>
      </li>
      <li class="c4 li-bullet-0">
          <span class="c1"
              >Контролер ответит на каждый запрос в кратчайший возможный срок, но в любом случае не позднее чем в течение 30 дней с момента получения запроса в соответствии со статьей 21 Закона о защите персональных данных. Лицо может подать жалобу в связи с обработкой своих персональных данных Уполномоченному по информации общественного значения и защите персональных данных.</span
          >
      </li>
  </ul>
  <p class="c0 c7 c9"><span class="c1"></span></p>
  <p class="c0">
      <span class="c8"
          >14. ЗАЩИТА ПРАВ ПОТРЕБИТЕЛЕЙ И РЕКЛАМАЦИИ</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >Учитывая, что Пользователь как договаривающаяся сторона может быть и физическим лицом, положения Договора аренды и Общих условий аренды определены таким образом, чтобы Пользователь при заключении Договора четко и недвусмысленно информировался о:</span
      >
  </p>
  <ul class="c10 lst-kix_list_14-0 start">
      <li class="c4 li-bullet-0">
          <span class="c1">Основных характеристиках услуги</span>
      </li>
      <li class="c4 li-bullet-0">
          <span class="c1"
              >Фирменном наименовании, регистрационном номере, адресе местонахождения и номере телефона</span
          >
      </li>
      <li class="c4 li-bullet-0">
          <span class="c1"
              >Продажной цене услуг или способе, которым продажная цена услуг будет рассчитана, если из-за характера услуги продажная цена не может быть рассчитана заранее</span
          >
      </li>
      <li class="c4 li-bullet-0">
          <span class="c1"
              >Способе оплаты, способе и сроке поставки, способе исполнения других договорных обязательств</span
          >
      </li>
      <li class="c4 li-bullet-0">
          <span class="c1"
              >Наличии законной ответственности за несоответствие услуги договору</span
          >
      </li>
      <li class="c4 li-bullet-0">
          <span class="c1"
              >Способе заявления рекламации продавцу, и в частности о месте приема и способе действий продавца по ним, а также условиях, касающихся осуществления прав потребителя по основанию соответствия</span
          >
      </li>
      <li class="c16 c14 c9 li-bullet-0">
          <span class="c1"
              >Возможности внесудебного разрешения споров</span
          >
      </li>
      <li class="c4 li-bullet-0">
          <span class="c1">Сроке действия договора</span>
      </li>
      <li class="c4 li-bullet-0">
          <span class="c1">Минимальном сроке договорных обязательств</span>
      </li>
      <li class="c4 li-bullet-0">
          <span class="c1"
              >Функциональности, включая меры технической защиты цифрового контента</span
          >
      </li>
  </ul>
  <p class="c0 c7 c9"><span class="c1"></span></p>
  <p class="c0">
      <span class="c1"
          >Арендодатель информирует Пользователя, что для осуществления своих прав он может заявить рекламацию с целью осуществления своих прав по электронной почте office@viastro.rs или телефону +38169656555; Пользователь может более подробно ознакомиться с процедурой и способом заявления рекламации, перейдя по ссылке www.viastro.rs/reklamacije.</span
      >
  </p>
  <p class="c0 c7"><span class="c1"></span></p>
  <p class="c0 c7 c12">
      <span class="c1"><br /><br /><br /></span>
  </p>
  `;

export const rentalConditionsEn = `
  <p class="c3">
      <span
          >GENERAL VEHICLE RENTAL CONDITIONS - VIASTRO DOO
          <br />📍 Address: Nehruova 51a, Novi Beograd<br />📉 Tax ID: 114961759 | Company ID: 22096737<br />📧 Email: office@viastro.rs | 📞 Tel: 069/656-555<br /><br /></span
      ><span class="c8"
          >1. GENERAL PROVISIONS AND DEFINITIONS</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          ><br />The General Vehicle Rental Conditions form an integral part of every Vehicle Rental Agreement concluded with the company VIASTRO DOO BELGRADE-NOVI BEOGRAD.</span
      >
  </p>
  <p class="c0">
      <span
          ><br />The User was presented with the provisions of the General Conditions at the time of signing the vehicle rental agreement. The User is also informed that they can reacquaint themselves with the content at any time via the Lessor's website </span
      ><span class="c17"
          ><a
              class="c13"
              href="https://viastro.rs/en/uslovi-iznajmljivanja"
              >https://viastro.rs/en/uslovi-iznajmljivanja</a
          ></span
      ><span class="c1"
          >; By signing the Vehicle Rental Agreement, the User confirms that they have read all the provisions of the General Vehicle Rental Conditions, understood their content, and fully accepts them, bearing in mind that they form an integral part of each individual vehicle rental agreement.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >The Vehicle Rental Agreement is governed by the positive regulations of the Republic of Serbia, and their subsidiary application is agreed upon for all rights and obligations not regulated by them, provided they are applicable to specific cases. Regarding all disputed issues that may arise from the Agreement and the General Conditions, the jurisdiction of the locally and materially competent court in Belgrade is agreed upon.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >The Lessor and the User shall endeavor to resolve all disputed issues primarily through amicable out-of-court means.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >By signing the agreement, the User confirms that they have read the provisions of the General Conditions, understood their content, and agrees to their application as an integral part of the Agreement.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >The Lessor reserves the right to amend the General Vehicle Rental Conditions with the obligation to publish them in advance on the website, effective 30 days from the date of publication, for the timely familiarization of the User with the content of the changes.</span
      >
  </p>
  <p class="c0 c7"><span class="c1"></span></p>
  <p class="c0">
      <span class="c8"
          >2. MEANING OF SOME TERMS IN THE GENERAL TERMS AND CONDITIONS</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >''Lessor'' - the company Viastro doo Belgrade, with its registered office at Nehruova St. No. 51a, Belgrade-Novi Beograd, company ID: 22096737, Tax ID: 114961759;</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >''Lessee'' - any natural or legal person who rents the vehicle, or in whose name the vehicle is rented;</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >''Agreement'' - the Rental Agreement signed upon vehicle pickup, which grants the use of the vehicle, defining the rights and obligations of the contracting parties in accordance with the contractual provisions and the General Rental Conditions, such as, for example, vehicle pickup and return, coverage, equipment package and services included in the price, and the method of payment. The Agreement also contains, among other things, data on the vehicle's mileage, damages, and any deficiencies in the vehicle, and other rights and obligations that both contracting parties fully accept with their signatures. The vehicle condition sketch at the time of rental and these General Conditions are considered an integral part of the Vehicle Rental Agreement as its annex;</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >''Driver/Additional Driver'' - is the natural person listed in the Agreement as the ''User'' who signs the Rental Agreement and takes over the vehicle, and who is responsible for complying with all provisions of the Agreement and General Conditions;</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >''User'' - Lessee, Driver, and Additional Driver in the further text of the General Rental Conditions are referred to by one word - User.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >''Vehicle'' is the subject of the rental under the Agreement, whose details are listed in the Agreement.</span
      >
  </p>
  <p class="c0">
      <span class="c8"
          ><br />3. CONDITIONS AND RULES FOR VEHICLE USE</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >The Lessor provides the User with a Vehicle that is technically sound, clean, and with a full tank, with the agreed accompanying equipment and documentation, which the User confirms by signing the Agreement. The person who, on behalf of the User, takes over the vehicle and signs the Agreement, if authorized to do so, guarantees and is liable to the Lessor, jointly and severally with the User, for the observance and fulfillment of all contractual obligations. By signing the Agreement, the User guarantees to the Lessor that they meet the general conditions for operating a motor vehicle and possess all relevant documents in accordance with the applicable laws and by-laws of the Republic of Serbia. When signing the agreement, the User is obliged to present their personal documents to the Lessor for inspection, copies of which will form an integral part of the Agreement as an annex.</span
      >
  </p>
  <p class="c6">
      <span class="c1"
          >The User is obliged to care for the regular technical soundness of the vehicle and to monitor parameters such as coolant level, oil, other fluids, tire pressure, etc. In case of notifications from the instrument panel or other vehicle signals, or if the User believes there are other reasons for service or regular maintenance, the User must contact the Lessor to perform the necessary actions. In case of damage to the vehicle due to non-compliance with these provisions, the User will be obliged to compensate the damage thus caused and any lost profit of the Lessor for the period of inability to rent out the vehicle due to violation of these provisions of the General Conditions.</span
      >
  </p>
  <p class="c6">
      <span class="c1"
          ><br />The User is expressly prohibited from using the vehicle for the following purposes: racing, off-road driving, towing other vehicles or trailers, driving school, transport of hazardous materials, professional passenger transport, driving under the influence of alcohol, narcotics, and other legally prohibited psychoactive substances and/or any other illegal activities.</span
      >
  </p>
  <p class="c6">
      <span class="c1"
          ><br />The User is obliged to care for the vehicle's functionality and safety with an appropriate degree of attention (that of a good householder or a good businessman, depending on which legal standard applies to the specific case). It is forbidden to leave the vehicle unlocked, with windows down, or otherwise unsecured, or with the keys in the ignition.<br
      /></span>
  </p>
  <p class="c6">
      <span class="c1"
          >The User is obliged, upon returning the vehicle, to return it to the Lessor's address from which the vehicle was taken. The vehicle must be clean, both externally and internally, before return, and the fuel tank must be full. If these obligations are not fulfilled by the User, the Lessor has the right to charge for washing and/or refueling services according to the current price list.</span
      >
  </p>
  <p class="c6">
      <span class="c1"
          ><br />The User may use the vehicle for driving within the Republic of Serbia, while crossing the border and driving in the following countries is only permitted with the prior written consent of the Lessor: European Union countries, Montenegro, Bosnia and Herzegovina, North Macedonia. Crossing the border and driving to other countries is prohibited. Additionally, the User is also prohibited from driving and crossing administrative crossings into the territory of AP Kosovo and Metohija;</span
      >
  </p>
  <p class="c6 c7"><span class="c1"></span></p>
  <p class="c0">
      <span class="c1"
          >The User is obliged to familiarize themselves with the user manual for each vehicle immediately upon taking it over. It is also important to adhere to all recommendations and instructions regarding the proper use of the vehicle to ensure its optimal functionality and avoid possible damage.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >In the event of loss of the vehicle's factory warranty due to improper use by the User, i.e., use contrary to the rules and conditions of the factory warranty, the Lessor has the right to compensation for the full amount of damage suffered as a result of the User's actions described above.
      </span>
  </p>
  <p class="c16">
      <span
          >The Lessor reserves the right to terminate the agreement at any time, without prior notice, and request the return of the rented Vehicle due to the User's breach of any of the general conditions.<br /></span
      ><span class="c11"
          >4. DRIVER CONDITIONS FOR THE USER AND RENTAL LIMITATIONS</span
      ><span class="c1"><br /></span>
  </p>
  <p class="c6">
      <span class="c1"
          >The minimum age of the User-driver for concluding the Rental Agreement is 21 years.
      </span>
  </p>
  <p class="c6 c7"><span class="c1"></span></p>
  <p class="c6">
      <span class="c1"
          >The User must hold a driver's license that has been valid for a minimum of full 2 years on the date of concluding the Rental Agreement.</span
      >
  </p>
  <p class="c6 c7"><span class="c1"></span></p>
  <p class="c6">
      <span class="c1"
          >In case of arranging the right for an Additional Driver of the rented vehicle, the same must be entered into the agreement and meet the same conditions as the User.</span
      >
  </p>
  <p class="c6 c7"><span class="c1"></span></p>
  <p class="c16">
      <span><br /></span
      ><span class="c8"
          >5. USE OF THE VEHICLE OUTSIDE THE BORDERS OF THE REPUBLIC OF SERBIA</span
      >
  </p>
  <p class="c6">
      <span class="c1"
          ><br />
          Driving the vehicle outside the territory of the Republic of Serbia and crossing the border is permitted only with the prior written consent of the Lessor.</span
      >
  </p>
  <p class="c6">
      <span class="c1"
          ><br />The User is obliged to bear all costs related to additional vehicle insurance and international documentation required in such a case. The specification of these costs is listed in the relevant section of the price list.</span
      >
  </p>
  <p class="c6">
      <span class="c1"
          ><br />Violation of these provisions, i.e., the User acting without the written consent of the Lessor, constitutes a gross breach of the General Conditions and the Agreement, for which the Lessor has the right to terminate the agreement and claim compensation for any eventual damage suffered.</span
      >
  </p>
  <p class="c6">
      <span class="c1"
          ><br />If the vehicle is used outside the territory of permitted countries, i.e., used for border crossing and driving in countries without the prior written consent of the Lessor, the User bears full responsibility for the entire amount of damage suffered by the Lessor as a consequence of such actions. If the Lessor exceptionally compensates for the damage resulting from the User's unauthorized actions, it acquires a right of recourse against the User, which, in addition to the amount of damage, includes the right of recourse for compensation of all accompanying costs that arise in such a case, including but not limited to potential court and attorney fees, costs of paid fines and tickets, administrative costs, and the like.</span
      >
  </p>
  <p class="c6 c7">
      <span class="c1"><br /></span>
  </p>
  <p class="c3"><span class="c11">6. DOCUMENTATION AND LIABILITY</span></p>
  <p class="c6">
      <span class="c1"
          ><br />The User is obliged to keep the received vehicle documentation and all copies of the Vehicle keys received for the entire duration of the Agreement.</span
      >
  </p>
  <p class="c6">
      <span class="c1"
          ><br />In case of loss of the vehicle registration certificate, keys, license plates, stickers, insurance policy, etc. - the User is obliged to pay the amount for the actions undertaken by the Lessor to eliminate the consequences according to the current price list. The current price list in these cases includes in the price the handling costs that arise (actual costs and costs of engaging the Lessor's employees to eliminate the consequences of the loss).</span
      >
  </p>
  <p class="c6"><span class="c1">&nbsp;</span></p>
  <p class="c0">
      <span
          >The Vehicle is mandatory photographed by the Lessor's employees upon pickup and return by the User, and these photographs will form an integral part of the documentation for the case and potential evidence in case of dispute resolution.<br /><br /></span
      ><span class="c11" id="depozit-i-naplata">7. DEPOSIT AND PAYMENT</span>
  </p>
  <p class="c0">
      <span class="c1"
          >The User is obliged to provide a Deposit upon taking over the vehicle.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >The Lessor has the right to use the Deposit amount to cover the following cases: damage compensation, refueling costs, cleaning costs, fine payment costs, costs of lost documentation or equipment.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >The Lessor reserves the right to retain part or all of the deposit amount within 30 days of the end of the rental, for the purpose of additional checks and coverage of any unpaid fines by the User, for payment of insurance costs and/or other damage amounts that arose due to the User's actions and which may subsequently appear for payment. The Lessor reserves the right of recourse against the User even after the expiry of the 30-day period and the refund of the deposit, if the need arises to pay amounts for the User which in any case fall on their account.</span
      >
  </p>
  <p class="c0">
      <span><br /></span
      ><span class="c8">8. INSURANCE AND DAMAGE COMPENSATION</span>
  </p>
  <p class="c6">
      <span class="c1"
          >All of the Lessor's vehicles are insured with a compulsory motor third-party liability insurance policy and a casco insurance policy with participation in the damage (franchise).</span
      >
  </p>
  <p class="c6">
      <span class="c1"
          ><br />The basic casco insurance policy does not cover damage to: tires, rims, vehicle glass, chassis, undercarriage, interior, engine, clutch, and damage resulting from negligence or improper use by the User.</span
      >
  </p>
  <p class="c6">
      <span class="c1"
          ><br />The damage is assessed exclusively by an authorized appraiser.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          ><br />If a police report is not made for the damage incurred and/or the insurance event is not reported for reasons attributable to the User's fault, the entire amount of damage along with accompanying costs, due to the impossibility of collecting these amounts from insurance companies, fall solely and entirely on the User.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >In the case of a traffic accident in which the User who is NOT at fault for the traffic accident participated, they WILL NOT BE OBLIGED to pay the participation amount in the damage if they timely provide the Lessor with the police report, data on other participants in the traffic accident, and if they used the vehicle in accordance with the Agreement and General Conditions.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >In the case of a traffic accident in which the User IS at fault for the traffic accident, they undertake to pay the monetary amount of participation in the damage (franchise) in accordance with the valid casco insurance policy.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >The minimum participation amount for an insurance event is 100 EUR + VAT, and the maximum is determined according to the insured value under the insurance policy.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >The User is obliged to compensate the FULL amount of damage, i.e., the Lessor acquires the right of recourse against the User in the following cases:</span
      >
  </p>
  <ol class="c10 lst-kix_list_15-0 start" start="1">
      <li class="c4 li-bullet-0">
          <span class="c1"
              >Failure to report the insurance event/traffic accident to the police and/or the Lessor.</span
          >
      </li>
      <li class="c4 li-bullet-0">
          <span class="c1"
              >Failure to deliver the original keys and accompanying vehicle documentation in case of theft of the rented vehicle,</span
          >
      </li>
      <li class="c4 li-bullet-0">
          <span class="c1"
              >Driving under the influence of alcohol, and/or psychoactive substances and/or without a valid driver's license,</span
          >
      </li>
      <li class="c0 c9 c14 li-bullet-0">
          <span class="c1"
              >Use of the vehicle in cases prohibited by these General Conditions (e.g., racing, off-road, without permission to leave the country).</span
          >
      </li>
  </ol>
  <p class="c3">
      <span><br /></span
      ><span class="c8"
          >9. PROCEDURE IN CASE OF TRAFFIC ACCIDENT AND THEFT</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >In the event of a traffic accident involving the User and/or any other authorized or unauthorized person - the User is obliged to immediately notify the competent police service and the Lessor, and to provide a properly completed and certified police report.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >In case of vehicle theft - the User is obliged to immediately notify the competent police service and the Lessor, and to deliver to the Lessor without delay the original keys and accompanying documentation for the vehicle. Breach of these provisions constitutes gross violations of the General Conditions for which the Lessor has the right to claim the entire amount of damage thus caused from the User.
      </span>
  </p>
  <p class="c3">
      <span><br /></span
      ><span class="c8">10. EQUIPMENT AND INTERIOR</span>
  </p>
  <p class="c0">
      <span class="c1"
          >All additional equipment for the rented vehicle (GPS, child seats, chains, etc.) must be returned undamaged together with the vehicle upon termination of the agreement.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >In case of loss or damage to additional equipment that can be attributed to the User's fault or arose due to circumstances falling on the User's account, the Lessor has the right to charge the User for their cost according to the current price list.</span
      >
  </p>
  <p class="c0">
      <span
          >Smoking in the vehicle is prohibited, as is any behavior during the use of the vehicle that may cause severe damage to the interior (stains, odors). In case of violation of these provisions, the Lessor has the right to charge the User for deep cleaning services according to the current price list.<br /><br /></span
      ><span class="c11">11. DELAY AND RETURN</span>
  </p>
  <p class="c0">
      <span class="c1"
          >Delay up to 30 minutes: The Lessor will tolerate a maximum delay in returning the vehicle after the termination of the Agreement of up to 30 minutes.
      </span>
  </p>
  <p class="c0">
      <span class="c1"
          >Delay over 30 minutes: In case of delay in returning the vehicle after the termination of the Agreement of over 30 minutes, it will be considered that the User has extended the rental of the Vehicle for one additional rental day under the same conditions as previously agreed.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >The User is obliged to return the Vehicle to the location from which it was taken, or to another location but only with the mandatory prior written agreement on the change of location. Written agreement within the meaning of this article also includes the exchange of messages via electronic means of communication.</span
      >
  </p>
  <p class="c0 c2">
      <span class="c8"><br />12. CANCELLATION OF RESERVATION</span>
  </p>
  <p class="c0 c2">
      <span class="c1"
          >Cancellation up to 48h before rental start - The User can cancel the vehicle reservation no later than 48 hours before the start of the vehicle rental without incurring additional obligations and/or costs.</span
      >
  </p>
  <p class="c0 c2">
      <span class="c1"
          >Cancellation less than 48h - If the User cancels the vehicle reservation within a period shorter than 48 hours before the start of the rental, they are obliged to pay the Lessor an amount of 30% of the total rental amount.</span
      >
  </p>
  <p class="c0 c2">
      <span class="c1"
          >Cancellation less than 24h - If the User cancels the vehicle reservation within a period shorter than 24 hours before the start of the rental, they are obliged to pay the Lessor an amount of 50% of the total rental amount.</span
      >
  </p>
  <p class="c0 c2">
      <span class="c1"
          >No-show - In case the User does not appear at the agreed vehicle handover time, they are obliged to pay the Lessor compensation in the amount of 100% of the rental amount.</span
      >
  </p>
  <p class="c0">
      <span><br /><br /></span
      ><span class="c11"
          >13. PERSONAL DATA PROTECTION</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >The User's personal data is used exclusively for processing the rental in accordance with the Personal Data Protection Law.</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >By signing the agreement, the User has given consent and has familiarized themselves with the Notice on Personal Data Processing by the Lessor (as the Controller) and is also agreeable to it. The User is informed that the Lessor processes all data that the User entered and provided to the Lessor when concluding the Agreement, namely: place and date of conclusion of the agreement, User's first and last name, ID card number, personal ID number, vehicle registration and driver's license number, residence, telephone, e-mail. The purpose of data processing is the conclusion and execution of the rental agreement and the implementation of the seller's marketing activities, and they are stored for a period of three years from the date of consent. The legal basis for processing is:</span
      >
  </p>
  <ul class="c10 lst-kix_list_12-0 start">
      <li class="c4 li-bullet-0">
          <span class="c1">Consent of the data subject</span>
      </li>
      <li class="c4 li-bullet-0">
          <span class="c1"
              >Processing is necessary for the performance of a contract concluded with the data subject</span
          >
      </li>
      <li class="c4 li-bullet-0">
          <span class="c1"
              >Fulfillment of legal obligations.</span
          >
      </li>
      <li class="c4 li-bullet-0">
          <span class="c1"
              >The data subject has the right of access, the right to rectification, supplementation, erasure, restriction, and portability of data, as well as the right to object and to automated individual decision-making. The data subject has the right to withdraw consent at any time, whereby the withdrawal of consent does not affect the lawfulness of processing based on consent before its withdrawal. In case of withdrawal of consent, the Controller will not process the data of the data subject to which the withdrawal relates, unless the Controller has a legal authorization for processing. The aforementioned requests of the data subject are submitted by email to </span
          ><span class="c15"
              ><a class="c13" href="mailto:office@viastro.rs"
                  >office@viastro.rs</a
              ></span
          ><span class="c1">; </span>
      </li>
      <li class="c4 li-bullet-0">
          <span class="c1"
              >The Controller will respond to every request as soon as possible, and in any case no later than within 30 days of receipt of the request in accordance with Article 21 of the Personal Data Protection Law. The data subject may file a complaint regarding the processing of their personal data with the Commissioner for Information of Public Importance and Personal Data Protection.</span
          >
      </li>
  </ul>
  <p class="c0 c7 c9"><span class="c1"></span></p>
  <p class="c0">
      <span class="c8"
          >14. CONSUMER PROTECTION AND COMPLAINTS</span
      >
  </p>
  <p class="c0">
      <span class="c1"
          >Considering that the User as a contracting party can also be a natural person, the provisions of the Rental Agreement and the General Rental Conditions are defined in such a way that the User is clearly and unambiguously informed upon conclusion of the Agreement about:</span
      >
  </p>
  <ul class="c10 lst-kix_list_14-0 start">
      <li class="c4 li-bullet-0">
          <span class="c1">Basic characteristics of the service</span>
      </li>
      <li class="c4 li-bullet-0">
          <span class="c1"
              >Business name, registration number, registered office address and telephone number</span
          >
      </li>
      <li class="c4 li-bullet-0">
          <span class="c1"
              >Selling price of the services or the method by which the selling price will be calculated if, due to the nature of the service, the selling price cannot be calculated in advance</span
          >
      </li>
      <li class="c4 li-bullet-0">
          <span class="c1"
              >Method of payment, method and delivery period, method of performance of other contractual obligations</span
          >
      </li>
      <li class="c4 li-bullet-0">
          <span class="c1"
              >Existence of legal liability for non-conformity of the service with the contract</span
          >
      </li>
      <li class="c4 li-bullet-0">
          <span class="c1"
              >Method of lodging a complaint with the trader, and in particular about the place of receipt and the trader's procedure regarding them, as well as the conditions relating to the exercise of consumer rights on the basis of conformity</span
          >
      </li>
      <li class="c16 c14 c9 li-bullet-0">
          <span class="c1"
              >Possibility of out-of-court dispute settlement</span
          >
      </li>
      <li class="c4 li-bullet-0">
          <span class="c1">Duration of the contract</span>
      </li>
      <li class="c4 li-bullet-0">
          <span class="c1">Minimum duration of contractual obligations</span>
      </li>
      <li class="c4 li-bullet-0">
          <span class="c1"
              >Functionality, including technical protection measures for digital content</span
          >
      </li>
  </ul>
  <p class="c0 c7 c9"><span class="c1"></span></p>
  <p class="c0">
      <span class="c1"
          >The Lessor informs the User that to exercise their rights, they can file a complaint to exercise their rights at the email address office@viastro.rs or telephone +38169656555; The User can get more information about the procedure and method of filing a complaint by accessing the link www.viastro.rs/reklamacije.</span
      >
  </p>
  <p class="c0 c7"><span class="c1"></span></p>
  <p class="c0 c7 c12">
      <span class="c1"><br /><br /><br /></span>
  </p>
  `;
