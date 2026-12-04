import OpenAI from "openai";
const openai = new OpenAI({apiKey: process.env.OPENAI_APIKEY});
import cache from '../../cache/cache.js'; 
import {langs} from "../../components/langs.js"; 

export default function(app){

  app.post("/api/translate", async function(req, res){
    const { source_lang, target_lang, source_text } = req.body;
    let success = false;
    let output = "";

    const cache_type = "translate-"+source_lang+"-"+target_lang+"";
    const cached_output = cache.tryget(cache_type, source_text);
    if(cached_output){
      global.setTimeout(() => {
        res.json({success: true, output: cached_output});
      }, 1000);
      return;
    }

    const system_prompt = `
      The user will give you a text to translate from a source language into a target language.
      After you have translated it, divide both the original text and your translation into sentences
      or sentence-like segments, and align them sentence-to-sentence.
      Output each pair of original sentence and translated sentence on its own line, separated by an equals sign.
      Example (assuming the source language is English and the target language is German):
      
      Just a quick note for new parents: = Für die neuen Eltern noch zur Info:
      There is a WhatsApp group for the Blue Group. = Es gibt eine WhatsApp-Gruppe der blauen Gruppe.
      Its primary purpose is to organize matters related to the group. = Diese dient in erster Linie dazu, Dinge rund um die Gruppe zu organisieren.

      Output the aligned sentences only.
    `;
    const user_prompt = `
      Source language: ${langs.getName(source_lang)}
      Target language: ${langs.getName(target_lang)}
      Text to translate:

      ${source_text}
    `;

    const params = {
      model: "gpt-6-luna",
      service_tier: "default",
      input: [{
        role: "developer",
        content: [{type: "input_text", text: system_prompt}]
      }, {
        role: "user",
        content: [{type: "input_text", text: user_prompt}]
      }],
      text: {
        format: {type: "text",},
        verbosity: "medium"
      },
      reasoning: {effort: "low", mode: "standard", summary: null},
      store: true,
    };

    const response = await openai.responses.create(params);
    if(response.error){
      console.log(response.error);
    } else {
      success = true;
      output = response.output_text;
    }

    res.json({success, output});
    cache.save(cache_type, source_text, output);
  });
  
}