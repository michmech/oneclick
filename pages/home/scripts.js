window.addEventListener("load", () => {
  document.querySelector("form[name=translation] button").addEventListener("click", ev => {
    ev.preventDefault();
    translate();
  });
  document.querySelector("form[name=suggestification] button").addEventListener("click", ev => {
    ev.preventDefault();
    suggestify();
  });
  document.querySelector("form[name=retranslation] button").addEventListener("click", ev => {
    ev.preventDefault();
    retranslate();
  });
});

async function translate(){
  const source_text = document.querySelector("form[name=translation] textarea[name=input]").value;
  const response = await fetch("/api/translate", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({source_text}),
  });
  if(!response.ok) {
    console.log("Error:", response.status);
    return;    
  }
  const result = await response.json();
  console.log(result);
  document.querySelector("form[name=translation] textarea[name=output]").value = result.output;
}

async function suggestify(){
  const input = document.querySelector("form[name=suggestification] input[name=input]").value.split("=");
  const source = input[0].trim();
  const target = input[1].trim();

  const response = await fetch("/api/suggestify", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({source, target}),
  });
  if(!response.ok) {
    console.log("Error:", response.status);
    return;    
  }
  const result = await response.json();
  console.log(result);
  document.querySelector("form[name=suggestification] textarea[name=output]").value = result.output;
}

async function retranslate(){
  const input = document.querySelector("form[name=retranslation] input[name=input]").value.split("=");
  const source = input[0].trim();
  const target = input[1].trim();
  const source_word = document.querySelector("form[name=retranslation] input[name=source_word]").value.trim();
  const target_word_from = document.querySelector("form[name=retranslation] input[name=target_word_from]").value.trim();
  const target_word_into = document.querySelector("form[name=retranslation] input[name=target_word_into]").value.trim();

  const response = await fetch("/api/retranslate", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({source, target, source_word, target_word_from, target_word_into}),
  });
  if(!response.ok) {
    console.log("Error:", response.status);
    return;    
  }
  const result = await response.json();
  console.log(result);
  document.querySelector("form[name=retranslation] input[name=output]").value = result.output;
}
