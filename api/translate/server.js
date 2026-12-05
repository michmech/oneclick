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
      The user will give you a text to translate from ${langs.getName(source_lang)} into ${langs.getName(target_lang)}.
      After you have translated it, divide both the original text and your translation into sentences
      or sentence-like segments, and align them sentence-to-sentence.
      Output each pair of ${langs.getName(source_lang)} sentence and ${langs.getName(target_lang)} sentence on its own line, separated by an equals sign.
      Example:
      
      ${langs.getLang(source_lang).targets[target_lang].promptExample1.trim()}

      Make sure that the sentence before the equals sign is in ${langs.getName(source_lang)}
      and the sentence after the equals sign in ${langs.getName(target_lang)}.

      Output the aligned sentences only.
    `.replace(/\n[ \t]*/g, "\n").trim();
    const user_prompt = source_text;
    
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

    console.log();
    console.log("===");
    console.log("SYSTEM PROMPT:");
    console.log(system_prompt);
    console.log("---");
    console.log("USER PROMPT:");
    console.log(user_prompt);
    console.log("---");
    console.log("RESPONSE:");
    console.log(output);

    res.json({success, output});
    cache.save(cache_type, source_text, output);
  });
  
}