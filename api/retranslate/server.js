import OpenAI from "openai";
const openai = new OpenAI({apiKey: process.env.OPENAI_APIKEY});
import cache from '../../cache/cache.js'; 
import {langs} from "../../components/langs.js"; 

export default function(app){

  app.post("/api/retranslate", async function(req, res){
    const { source_lang, target_lang, source, target, source_word, target_word_from, target_word_into } = req.body;
    let success = false;
    let output = "";

    const cache_type = "retranslate-"+source_lang+"-"+target_lang+"";
    const cache_input = source + "=" + target + "=" + source_word + "=" + target_word_from + "=" + target_word_into;
    const cached_output = cache.tryget(cache_type, cache_input);
    if(cached_output){
      global.setTimeout(() => {
        res.json({success: true, output: cached_output});
      }, 1000);
      return;
    }

    const system_prompt = `
      You are post-editing a translation from a source language into a target language.
      Please look at the source text and its translation the user will give you,
      and change the translation as requested by the user.
      Output the changed translation only.
    `;
    const user_prompt = `
      Source language: ${langs.getName(source_lang)}
      Target language: ${langs.getName(target_lang)}

      Source text: ${source}
      Translation: ${target}
      Requested change: Translate “${source_word}” as “${target_word_into}” instead of “${target_word_from}”. 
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
    cache.save(cache_type, cache_input, output);
   });
  
}