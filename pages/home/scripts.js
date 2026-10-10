window.addEventListener("load", () => {
  document.querySelector("#btnInput").addEventListener("click", ()=>{ revealStep("Input") });
  document.querySelector("#btnWork").addEventListener("click", ()=>{ revealStep("Work") });
  document.querySelector("#btnOutput").addEventListener("click", ()=>{ revealStep("Output") });

  document.querySelector("#mainInput .bigButton").addEventListener("click", ()=>{ revealStep("Work") });
  document.querySelector("#mainWork .bigButton").addEventListener("click", ()=>{ revealStep("Output") });
  document.querySelector("#mainOutput #btnCopy").addEventListener("click", ()=>{ copyOutput(); });
});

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