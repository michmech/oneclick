export const langs = {
  list: [
    {
      code: "cs",
      name: "Czech",
      // examples: [
      //   `Zelená politika stojí na třech pilířích. První z nich je péče o životní prostředí. Čistý vzduch a voda, pestrá krajina a ekologicky šetrné hospodářství jsou základní podmínky života nás všech. Druhý pilíř je sociální. Naším cílem je solidární stát, který všem poskytuje přístup ke spravedlnosti, základním jistotám a kvalitním veřejným službám. A třetí pilíř je obrana demokracie a lidských práv. Hájíme proevropské směřování Česka, stojíme na straně všech, kdo jsou pronásledováni pro své přesvědčení nebo původ, a hlásíme se k vizi svobodné, tolerantní a rozmanité společnosti.`,
      //   `Vídeňské svobodné listy slaví kulaté jubileum. Už osmdesát let jsou neodmyslitelným pilířem českého jazyka v Rakousku a živou kronikou české i slovenské národnostní menšiny. V aktuálním magazínu Dráťák se s Pavlou Valerií Raschner vydáte přímo na slavnostní oslavu 80. výročí Vídeňských svobodných listů na Velvyslanectví České republiky ve Vídni.`,
      //   `Státní energetická společnost ESB začala budovat svůj první elektrolyzér na výrobu čistého vodíku a zároveň testuje vodíkové palivové články pro napájení datového centra. ESB také spolu Shannon Airport Group spolupracuje na projektu využití vodíku pro letectví, těžkou dopravu a průmysl. Vodík je v Irsku zkoumán i jako způsob, jak zmírnit zatížení elektrické sítě a snížit spotřebu dovážených fosilních paliv, například prostřednictvím palivových článků pro velké spotřebitele.`,
      // ],
      // targets: {
      //   "en": {},
      // },
    },
    {
      code: "de",
      name: "German",
      // examples: [
      //   `Die Vorfreude auf Weihnachten beginnt in Wien mit dem Duft von Punsch, festlicher Beleuchtung und liebevoll gestaltetem Kunsthandwerk. Auch 2026 laden die Wiener Christkindl- und Weihnachtsmärkte zum Bummeln, Genießen und Geschenke-Shoppen ein. Insgesamt 15 Weihnachtsmärkte mit 814 Ständen, darunter 198 Gastronomiestände, wurden vom Marktamt bewilligt. Die ersten Märkte öffnen bereits Anfang November, ab dem 20. November sind die Weihnachtsmärkte in Wien weitgehend in vollem Betrieb.`,
      //   `Wir verfügen über ein hervorragendes finanzielles Fundament, die Beständigkeit und Sicherheit gewährleistet. Unsere Erfahrung und unser Erfolg garantieren Stabilität für unsere Kund:innen, auch in wirtschaftlich schwierigen Zeiten. Klare Kundenorientierung ist der Kern unseres Erfolgs und bleibt auch in Zukunft eine der zentralen Säulen unserer strategischen Ausrichtung. Mit unseren rund 4.000 Mitarbeiter:innen, davon rund 2.000 Berater:innen in neun Landesdirektionen und 130 Geschäftsstellen, bieten wir umfassende Versicherungslösungen und persönliche Betreuung flächendeckend in ganz Österreich.`,
      //   `Bei einem Krampuskränzchen in Klein St. Paul (Bezirk St. Veit/Glan) ist in der Nacht auf Samstag ein 23-jähriger Mann verletzt worden. Ein 44-Jähriger steht im Verdacht, den Mann mit mehreren Faustschlägen attackiert zu haben. Der Verdächtige flüchtete zunächst, wurde jedoch von Zeugen identifiziert.`,
      // ],
      // targets: {
      //   "en": {},
      // },
    },
    {
      code: "en",
      name: "English",
      examples: [
        `Beer has a long history in what is now the Czech Republic, with brewing taking place in Břevnov Monastery in 993. The city of Brno had the right to brew beer from the 12th century, while Plzeň and České Budějovice had breweries in the 13th century. The most common Czech beers are pale lagers of the pilsner type, with a transparent golden colour, high foaminess, and a lighter flavour. The Czech Republic has the highest beer consumption per capita in the world, though average consumption has declined in recent years. Non-alcoholic beers have grown rapidly in popularity, now making up around a tenth of domestic sales.`,
        `The year was 2010. Tucked away in an unassuming courtyard in the heart of Vienna, Impact Hub opened its doors—and a movement was born. Since then, our original vision has grown into a dynamic space for innovation, collaboration and impact. We have never stood still. We have taken up new topics, founded new Labs. And all along the way, we have been building an ecosystem that is driving social entrepreneurship in Austria.`,
        `When you open a bank account, take out a loan or sign up to other financial services, you are making a contract with the financial services company. Just like other consumer contracts, there are certain parts of the contract that the company can set. However, these terms and conditions must not go against your consumer rights and they must not be unfair. Financial services companies must deal with you in a fair, clear, and professional way. If you buy a financial product online, by phone or through another distance sales channel, you have additional rights under consumer law. These include rights to receive clear information before entering into the contract and, in many cases, a right to cancel within a specified period. The Central Bank of Ireland (Central Bank) regulates financial services providers in Ireland.`
      ],
      targets: {
        "de": {
          promptExample1: `
            Just a quick note for new parents: = Für die neuen Eltern noch zur Info:
            There is a WhatsApp group for the Blue Group. = Es gibt eine WhatsApp-Gruppe der blauen Gruppe.
            Its primary purpose is to organize matters related to the group. = Diese dient in erster Linie dazu, Dinge rund um die Gruppe zu organisieren.
          `,
          promptExample2: `
            [Once]:1 [recovered]:2 [from]:3 [COVID-19]:4, [can]:5 [you]:6 be [infected]:7 [again]:8?
            [Können]:5 [Sie]:6 [nach]:1 der [Genesung]:2 [von]:3 [COVID-19]:4 [erneut]:8 [infiziert]:7 werden?
          `,
          promptExample3: `
            2: Erholung, genesen, sich erholen
            7: sich anstecken
            8: wieder, noch mal, noch einmal
          `,
        },
        "cs": {
          promptExample1: `
            Just a quick note for new parents: = Jen krátká poznámka pro nové rodiče:
            There is a WhatsApp group for the Blue Group. = Pro Modrou skupinu existuje skupina na WhatsAppu.
            Its primary purpose is to organize matters related to the group. = Jejím hlavním účelem je organizace záležitostí týkajících se této skupiny.
          `,
          promptExample2: `
            [Once]:1 [recovered]:2 [from]:3 [COVID-19]:4, [can]:5 [you]:6 be [infected]:7 [again]:8?
            [Můžete]:5 [se]:7 [znovu]:8 [nakazit]:7 [poté]:1, [co]:1 jste [se]:2 [uzdravili]:2 [z]:3 [onemocnění]:4 [COVID-19]:4?
          `,
          promptExample3: `
            2: zotavit se, vyléčit se, být vyléčen 
            7: infikovat se, onemocnět
            8: zase, opět, ještě jednou
          `,
        },
        "ga": {
          promptExample1: `
            Just a quick note for new parents: = Nóta gairid do thuismitheoirí nua:
            There is a WhatsApp group for the Blue Group. = Tá grúpa WhatsApp ann don Ghrúpa Gorm.
            Its primary purpose is to organize matters related to the group. = Is é an príomhchuspóir atá leis ná cúrsaí a bhaineann leis an ngrúpa a eagrú.          `,
          promptExample2: `
            [Once]:1 [recovered]:2 [from]:3 [COVID-19]:4, [can]:5 [you]:6 be [infected]:7 [again]:8?
            [Nuair]:1 a bhíonn tú [tar éis]:1 [teacht chugat féin]:2 [ó]:3 [COVID-19]:4, an [féidir]:5 go mbeidh [tú]:6 [ionfhabhtaithe]:7 [arís]:8?
          `,
          promptExample3: `
            2: téarnamh, biseach, leigheasta 
            7: galar a fháil, galar a thógáil
            8: an athuair, as an nua
          `,
        },
      },
    },
    {
      code: "ga",
      name: "Irish",
      // examples: [
      //   `Tá Tír an Fhia suite in oileán Ghorumna, in iardheisceart Chonamara, thart ar shé mhíle is tríocha ó chathair na Gaillimhe. Is baile fearainn beag ciúin é atá míle agus ceathrú ar fhad agus timpeall leathmhíle ar leithead. Tír an Fhia a tugadh ar an mbaile mar go raibh go leor fianna ann san am fadó. Deirtear gur foraois den chuid is mó a bhí sa talamh máguaird. Tá an baile é féin ag síneadh le cuan foscúil ar a dtugtar Cuan an Fhir Mhóir. Tá an talamh san áit clochach agus tá portaigh agus go leor sléibhte sa gceantar freisin. Fásann gach cineál bláth san áit agus tá radharcanna áille le feiceáil thart timpeall.`,
      //   `Tá sé ag screadaíl ar bhealach a chuirfeadh isteach ort. D’aon ghnó a dhéanann sé sin, tá éilimh aige nach maith leis a chur ar athló. An dúch a athrú! An páipéar a athlíonadh! É a mhúchadh agus a chur ar siúl arís! Tá sé mar a bheadh peata tí agus Tamagotchi in aon cholainn amháin: mórán riachtanais ar bheagán buíochais. Agus ní raibh uaim ach doiciméad aon leathanaigh! Ach anois tá an bheirt againn in adharca a chéile arís sa seomra bídeach brothallach seo ina gcónaíonn an printéir.`,
      //   `Is féidir leat teacht ar raon leathan seirbhísí agus áiseanna chun do dhramhaíl tí a athchúrsáil. Féadfaidh tú do tháillí bailithe dramhaíola a ísliú, agus an méid dramhaíola a théann chuig láithreáin líonta talún a laghdú trí do chuid dramhaíola a athchúrsáil agus a mhúiríniú. Is féidir go leor de na míreanna a úsáidtear sa bhaile a athchúrsáil.`,
      // ],
      // targets: {
      //   "en": {},
      // },
    },
  ].sort( (a,b) => a.name>b.name ),
  getLang: (code) => {
    return langs.list.filter(x => x.code==code)[0];
  },
  getName: (code) => {
    return langs.list.filter(x => x.code==code)[0].name;
  },
}