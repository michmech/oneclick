export class CPosteditor extends HTMLElement {

  constructor(){
    super();
  }

  connectedCallback(){
    this.innerHTML = "";
  }

  set(segments_rawtext){
    segments_rawtext.split("\n").forEach(line => {
      const cols = line.split("=");
      if(cols.length == 2){
        const html = `
          <div class="segment">
            <div class="source">
              <div class="text">${cols[0].trim()}</div>
            </div>
            <div class="target">
              <div class="text" contenteditable="plaintext-only" spellcheck="false">${cols[1].trim()}</div>
            </div>
          </div>
        `;
        this.innerHTML += html;
      }
    });
  }

  get(){
    let text = "";
    this.querySelectorAll("div.segment").forEach(seg => {
      if(text != "") text += " ";
      text += seg.querySelector("div.target div.text").innerText;
    });
    return text;
  }

}
customElements.define("c-posteditor", CPosteditor);
