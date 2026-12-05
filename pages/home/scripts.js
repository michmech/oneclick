let langs = null;

window.addEventListener("load", () => {

  import("/langs.js").then(module => {
    langs = module.langs;
    const sel1 = document.querySelector("#mainInput select#srcLang");
    const sel2 = document.querySelector("#mainInput select#trgLang");
    let targets = []; //["de", "ro, "...]
    langs.list.forEach(lang => {
      if(lang.targets){
        targets = targets.concat(Object.keys(lang.targets));
        const option = document.createElement("option");
        option.value = lang.code;
        option.innerText = lang.name;
        sel1.appendChild(option);
      }
    });
    langs.list.forEach(lang => {
      if(targets.indexOf(lang.code) > -1){
        const option = document.createElement("option");
        option.value = lang.code;
        option.innerText = lang.name;
        sel2.appendChild(option);
      }
    });
    sel1.value = "en";
    sel2.value = "de";
    sel1.addEventListener("change", synchroLangs);
  });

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

function synchroLangs(){
  const source_lang = document.querySelector("#mainInput select#srcLang").value;
  const sel2 = document.querySelector("#mainInput select#trgLang");
  let target_lang = "";
  sel2.querySelectorAll("option").forEach(option => {
    if(option.value in langs.getLang(source_lang).targets){
      option.disabled = false;
      if(!target_lang) target_lang = option.value;
    } else {
      option.disabled = true;
    }
  });
  sel2.value = target_lang;
}

function insertExample(i){
  const source_lang = document.querySelector("#mainInput select#srcLang").value;
  document.querySelector("#mainInput textarea.bigTextarea").value = langs.getLang(source_lang).examples[i] || "";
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
  document.querySelector("c-posteditor").set(result.output);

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