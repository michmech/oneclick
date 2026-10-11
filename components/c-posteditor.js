export class CPosteditor extends HTMLElement {

  constructor(){
    super();
  }

  connectedCallback(){
    //handle click-offs to un-hilite words anywhere in the segments:
    document.addEventListener("click", (ev) => {
      if(!ev.target.closest("span.word")){
        document.querySelectorAll("span.word.hilited").forEach(span => {
          span.classList.remove("hilited");
        });
        document.querySelectorAll("div.suggestions").forEach(div => {
          div.innerHTML = "";
        });
      }
    });
  }

  set(segments_rawtext){
    this.innerHTML = "";
    segments_rawtext.split("\n").forEach(line => {
      const cols = line.split("=");
      if(cols.length == 2){
        const seg = document.createElement("c-segment");
        this.appendChild(seg);
        seg.set(cols[0], cols[1]);
      }
    });
    this.#initialise();
  }

  get(){
    let text = "";
    this.querySelectorAll("c-segment").forEach(seg => {
      if(text != "") text += " ";
      text += seg.get();
    });
    return text;
  }

  #initialise(){
    let seg_to_initialise = null;
    this.querySelectorAll("c-segment").forEach(seg => {
      if(!seg.is_initialised && !seg_to_initialise) seg_to_initialise = seg;
    });
    if(seg_to_initialise){
      seg_to_initialise.initialise(() => {this.#initialise()});
    }
  }

}
customElements.define("c-posteditor", CPosteditor);
