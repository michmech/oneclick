window.addEventListener("load", () => {
  
  // import("/langs.js").then(module => {
  //   const sel1 = document.querySelector("#mainInput select#srcLang");
  //   const sel2 = document.querySelector("#mainInput select#trgLang");
  //   module.langs.list.forEach(lang => {
  //     [sel1, sel2].forEach(sel => {
  //       const option = document.createElement("option");
  //       option.value = lang.code;
  //       option.innerText = lang.name;
  //       sel.appendChild(option);
  //     });
  //   });
  //   sel1.value = "en";
  //   sel2.value = "de";
  // });

  document.querySelector("#btnInput").addEventListener("click", ()=>{ revealStep("Input") });
  document.querySelector("#btnWork").addEventListener("click", ()=>{ revealStep("Work") });
  document.querySelector("#btnOutput").addEventListener("click", finish);

  document.querySelector("#mainInput .bigButton").addEventListener("click", translate);
  document.querySelector("#mainWork .bigButton").addEventListener("click", finish);
  document.querySelector("#mainOutput #btnCopy").addEventListener("click", copyOutput);

  document.querySelector("#btnExample0").addEventListener("click", ev => { insertExample(0); });
  document.querySelector("#btnExample1").addEventListener("click", ev => { insertExample(1); });
  document.querySelector("#btnExample2").addEventListener("click", ev => { insertExample(2); });
});

const examples=[
  `Beer has a long history in what is now the Czech Republic, with brewing taking place in Břevnov Monastery in 993. The city of Brno had the right to brew beer from the 12th century, while Plzeň and České Budějovice had breweries in the 13th century. The most common Czech beers are pale lagers of the pilsner type, with a transparent golden colour, high foaminess, and a lighter flavour. The Czech Republic has the highest beer consumption per capita in the world, though average consumption has declined in recent years. Non-alcoholic beers have grown rapidly in popularity, now making up around a tenth of domestic sales.`,
  `The year was 2010. Tucked away in an unassuming courtyard in the heart of Vienna, Impact Hub opened its doors—and a movement was born. Since then, our original vision has grown into a dynamic space for innovation, collaboration and impact. We have never stood still. We have taken up new topics, founded new Labs. And all along the way, we have been building an ecosystem that is driving social entrepreneurship in Austria.`,
  `When you open a bank account, take out a loan or sign up to other financial services, you are making a contract with the financial services company. Just like other consumer contracts, there are certain parts of the contract that the company can set. However, these terms and conditions must not go against your consumer rights and they must not be unfair. Financial services companies must deal with you in a fair, clear, and professional way. If you buy a financial product online, by phone or through another distance sales channel, you have additional rights under consumer law. These include rights to receive clear information before entering into the contract and, in many cases, a right to cancel within a specified period. The Central Bank of Ireland (Central Bank) regulates financial services providers in Ireland.`
];
function insertExample(i){
  document.querySelector("#mainInput textarea.bigTextarea").value = examples[i]
}

function revealStep(nick){
  document.querySelectorAll("header nav button").forEach(btn => {
    if(btn.id == "btn"+nick){
      btn.classList.add("current");
    } else {
      btn.classList.remove("current");
    }
  });
  document.querySelectorAll("main").forEach(main => {
    if(main.id == "main"+nick){
      main.style.display = "block";
    } else {
      main.style.display = "none";
    }
  });
}

async function translate(){
  revealStep("Wait");

  const source_lang = document.querySelector("#mainInput select#srcLang").value;
  const target_lang = document.querySelector("#mainInput select#trgLang").value;
  const source_text = document.querySelector("#mainInput textarea.bigTextarea").value;
  const response = await fetch("/api/translate", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({source_lang, target_lang, source_text}),
  });
  if(!response.ok) {
    console.log("Error:", response.status);
    return;    
  }
  const result = await response.json();
  console.log(result.output);
  document.querySelector("c-posteditor").set(result.output);

//   document.querySelector("c-posteditor").set(`About this property = Über diese Unterkunft
// Comfortable Accommodations: = Komfortable Unterkünfte:
// Rooms feature air-conditioning, private bathrooms, tea and coffee makers, and free WiFi. = Die Zimmer verfügen über eine Klimaanlage, ein eigenes Bad, Tee- und Kaffeezubehör sowie kostenfreies WLAN.
// Additional amenities include soundproofing, work desks, and flat-screen TVs. = Zu den weiteren Annehmlichkeiten gehören schallisolierte Zimmer, Schreibtische und Flachbild-TVs.
// Facilities and Services: = Einrichtungen und Service:
// Guests can enjoy a fitness center, bar, and free WiFi. = Gästen stehen ein Fitnesscenter, eine Bar und kostenfreies WLAN zur Verfügung.
// The hotel offers a buffet breakfast with local specialties, warm dishes, fresh pastries, cheese, fruits, and juice. = Das Hotel bietet ein Frühstücksbuffet mit regionalen Spezialitäten, warmen Speisen, frischem Gebäck, Käse, Obst und Saft.
// Prime Location: = Erstklassige Lage:
// Located in Graz, the hotel is a 5-minute walk from Graz Central Station and near attractions such as Murinsel (0.9 mi) and Kunsthaus Graz (13-minute walk). = Das Hotel liegt in Graz, 5 Gehminuten vom Grazer Hauptbahnhof entfernt und in der Nähe von Sehenswürdigkeiten wie der Murinsel (0,9 Meilen) und dem Kunsthaus Graz (13 Gehminuten).
// Graz Airport is 5 mi away. = Der Flughafen Graz ist 5 Meilen entfernt.
// Guest Satisfaction: = Zufriedenheit der Gäste:
// Highly rated for its central location and excellent public transport options, the hotel ensures a convenient city trip. = Das Hotel wird für seine zentrale Lage und die hervorragenden öffentlichen Verkehrsanbindungen hoch bewertet und ermöglicht einen unkomplizierten Städtetrip.
// Couples in particular like the location – they rated it 9.0 for a two-person trip. = Paare schätzen die Lage besonders – sie haben sie für einen Aufenthalt zu zweit mit 9,0 bewertet.`);

  document.querySelector("#btnWork").disabled = false;
  document.querySelector("#btnOutput").disabled = false;
  revealStep("Work");
}

function finish(){
  const text = document.querySelector("c-posteditor").get();
  document.querySelector("#mainOutput textarea.bigTextarea").value = text;
  revealStep("Output");
}

function copyOutput(){
  if(navigator && navigator.clipboard && navigator.clipboard.writeText){
    const btn = document.querySelector("#mainOutput button#btnCopy");
    const textarea = document.querySelector("#mainOutput textarea.bigTextarea");
    textarea.select();
    window.setTimeout(() => {
      btn.focus();
      navigator.clipboard.writeText(textarea.value);
    }, 250);
  }
}