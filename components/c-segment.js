export class CSegment extends HTMLElement {

  constructor(){
    super();
    this.is_initialised = false;
    this.suggestions = {};
  }

  connectedCallback(){
    this.classList.add("not_initialised");
  }

  set(source, target){
    this.innerHTML = `
      <div class="source">
        <div class="text">${source.trim()}</div>
      </div>
      <div class="target">
        <div class="text" contenteditable="plaintext-only" spellcheck="false">${target.trim()}</div>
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
    this.classList.add("working");
    await this.#suggestify();
    this.is_initialised = true;
    this.classList.remove("working");
    this.classList.remove("not_initialised");
    callback();
  }

  async #suggestify(){
    const source = this.querySelector("div.source div.text").innerText;
    const target = this.querySelector("div.target div.text").innerText;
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
    const output = this.#parse(result.output);
    if(output){
      this.suggestions = output.suggestions;
      this.querySelector("div.source div.text").innerHTML = this.#markup(output.source, this.suggestions);
      this.querySelector("div.target div.text").innerHTML = this.#markup(output.target, this.suggestions);
      this.querySelectorAll("div div.text span.word").forEach(spanWord => {
        spanWord.addEventListener("click", this.#clickWord);
      });
    }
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
    const html = text.replace(/\[([^\]]+)\](:([0-9]+(\,[0-9]+)*))?/g, ($0, $1, $2, $3) => {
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
    document.querySelectorAll("span.word.hilited").forEach(span => {
      span.classList.remove("hilited");
    });
    
    const _this = ev.target.closest("c-segment");
    
    const sel = document.getSelection();
    const range = sel.getRangeAt(0);
    const word = range.commonAncestorContainer.parentElement;
    if(word.classList.contains("word")){
      _this.#clickWord({target: word});  
    }
  }

  #clickWord(ev){
    document.querySelectorAll("span.word.hilited").forEach(span => {
      span.classList.remove("hilited");
    });

    const spanWord = ev.target.closest("span.word");
    const indexes = spanWord.getAttribute("data-indexes").split(",").map(x => parseInt(x));
    
    const _this = spanWord.closest("c-segment");
    _this.querySelectorAll("span.word").forEach(span => {
      const local_indexes = span.getAttribute("data-indexes").split(",").map(x => parseInt(x));
      if( indexes.some(i => local_indexes.includes(i)) ){
        span.classList.add("hilited");
      }
    });

    indexes.forEach(index => {
      if(_this.suggestions[index]){
        console.log(_this.suggestions[index]);
      }
    });
  }



}
customElements.define("c-segment", CSegment);
