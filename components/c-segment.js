export class CSegment extends HTMLElement {

  constructor(){
    super();
    this.is_initialised = false;
    this.suggestions = {};
    this.last_hilited_word = null; //a <span class="word">
  }

  connectedCallback(){
  }

  set(source, target){
    this.innerHTML = `
      <div class="source">
        <div class="text">${source.trim()}</div>
      </div>
      <div class="target">
        <div class="text" contenteditable="plaintext-only" spellcheck="false">${target.trim()}</div>
        <div class="suggestions"></div>
      </div>
      <span class="working"></span>
    `;
    this.querySelector("div.target div.text").addEventListener("keyup", this.#keyup);
  }

  get(){
    const text = this.querySelector("div.target div.text").innerText;
    return text;
  }

  async initialise(callback){
    await this.#suggestify();
    this.is_initialised = true;
    callback();
  }

  async #suggestify(){
    this.classList.add("working-quietly");

    const source_lang = document.querySelector("#mainInput select#srcLang").value;
    const target_lang = document.querySelector("#mainInput select#trgLang").value;
    const source = this.querySelector("div.source div.text").innerText;
    const target = this.querySelector("div.target div.text").innerText;
    const response = await fetch("/api/suggestify", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({source_lang, target_lang, source, target}),
    });
    if(!response.ok) {
      console.log("Error:", response.status);
      return;    
    }
    const result = await response.json();
    const output = this.#parse(result.output);
    if(output){
      this.suggestions = output.suggestions;
      this.querySelector("div.source div.text").innerHTML = this.#markup(output.source, this.suggestions);
      this.querySelector("div.target div.text").innerHTML = this.#markup(output.target, this.suggestions);
      this.querySelectorAll("div div.text span.word").forEach(spanWord => {
        spanWord.addEventListener("click", this.#clickWord);
      });
    }

    this.classList.remove("working-quietly");
  };

  #parse(output){
    const lines = output.split("\n");
    if(lines.length > 1){
      const suggestions = {};
      lines.forEach((line, i) => {
        if(i>1){
          line.replace(/^([0-9]+): (.+)$/, ($0, $1, $2) => {
            const index = parseInt($1);
            suggestions[index] = $2.split(",").map(x => x.trim()); 
          });
        }
      });
      const source = lines[0];
      const target = lines[1];
      return {source, target, suggestions};
    }
    return null;
  }

  #markup(text, suggestions){
    text = text.replace(/([^ \[\]]+):([0-9]+)/g, ($0, $1, $2) => {
      return `[${$1}]:${$2}`; //fix OpenAI's common formatting brainfart; missing square brackets
    });
    const html = text.replace(/\[([^\[\]]+)\](:([0-9]+(\,[0-9]+)*))?/g, ($0, $1, $2, $3) => {
      if($3){
        let has_suggestions = false;
        $3.split(",").map(x => parseInt(x)).map(i => { if(suggestions[i]) has_suggestions=true; });
        return `<span class="word ${has_suggestions ? "has_suggestions" : ""}" data-indexes="${$3}">${$1}</span>`;
      }
      return $1;
    });
    return html;
  }

  #keyup(ev){
    const _this = ev.target.closest("c-segment");
    
    document.querySelectorAll("span.word.hilited").forEach(span => {
      span.classList.remove("hilited");
    });
    document.querySelectorAll("div.suggestions").forEach(div => {
      div.innerHTML = "";
    });
    
    
    const sel = document.getSelection();
    const range = sel.getRangeAt(0);
    const word = range.commonAncestorContainer.parentElement;
    if(word.classList.contains("word")){
      _this.#clickWord({target: word});  
    }
  }

  #clickWord(ev){
    const _this = ev.target.closest("c-segment");

    document.querySelectorAll("span.word.hilited").forEach(span => {
      span.classList.remove("hilited");
    });
    document.querySelectorAll("div.suggestions").forEach(div => {
      div.innerHTML = "";
    });

    const spanWord = ev.target.closest("span.word");
    _this.last_hilited_word = spanWord;
    const indexes = spanWord.getAttribute("data-indexes").split(",").map(x => parseInt(x));
    
    _this.querySelectorAll("span.word").forEach(span => {
      const local_indexes = span.getAttribute("data-indexes").split(",").map(x => parseInt(x));
      if( indexes.some(i => local_indexes.includes(i)) ){
        span.classList.add("hilited");
      }
    });

    indexes.forEach(index => {
      if(_this.suggestions[index]){
        _this.suggestions[index].forEach(sugg => {
          _this.querySelector("div.suggestions").innerHTML+=`<button>${sugg}</button>`;
        });
      }
    });
    _this.querySelectorAll("div.suggestions button").forEach(but => {
      but.addEventListener("click", _this.#clickSuggestion)
    });
  }

  #clickSuggestion(ev){
    const _this = ev.target.closest("c-segment");

    const button = ev.target.closest("button");
    const target_word_into = button.innerText;

    const indexes = _this.last_hilited_word.getAttribute("data-indexes").split(",").map(x => parseInt(x));
    let target_word_from = "";
    _this.querySelectorAll("div.target span.word").forEach(span => {
      const local_indexes = span.getAttribute("data-indexes").split(",").map(x => parseInt(x));
      if( indexes.some(i => local_indexes.includes(i)) ){
        if(target_word_from) target_word_from += " ";
        target_word_from += span.innerText;
      }
    });
    let source_word = "";
    _this.querySelectorAll("div.source span.word").forEach(span => {
      const local_indexes = span.getAttribute("data-indexes").split(",").map(x => parseInt(x));
      if( indexes.some(i => local_indexes.includes(i)) ){
        if(source_word) source_word += " ";
        source_word += span.innerText;
      }
    });

    const source = _this.querySelector("div.source div.text").innerText;
    const target = _this.querySelector("div.target div.text").innerText;
    
    _this.#retranslate(source, target, source_word, target_word_from, target_word_into);
  }

  async #retranslate(source, target, source_word, target_word_from, target_word_into){
    this.classList.add("working");

    const source_lang = document.querySelector("#mainInput select#srcLang").value;
    const target_lang = document.querySelector("#mainInput select#trgLang").value;

    const response = await fetch("/api/retranslate", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({source_lang, target_lang, source, target, source_word, target_word_from, target_word_into}),
    });
    if(!response.ok) {
      console.log("Error:", response.status);
      return;    
    }
    const result = await response.json();
    this.querySelector("div.source div.text").innerText = source;
    this.querySelector("div.target div.text").innerText = result.output;

    this.classList.remove("working");
    this.#suggestify();
  }
  
}
customElements.define("c-segment", CSegment);
