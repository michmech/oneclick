import OpenAI from "openai";
const openai = new OpenAI({apiKey: process.env.OPENAI_APIKEY});
import cache from '../../cache/cache.js'; 
import {langs} from "../../components/langs.js"; 

export default function(app){

  app.post("/api/suggestify", async function(req, res){
    const { source_lang, target_lang, source, target } = req.body;
    let success = false;
    let output = "";

    const cache_type = "suggestify-"+source_lang+"-"+target_lang+"";
    const cache_input = source + "=" + target;
    const cached_output = cache.tryget(cache_type, cache_input);
    if(cached_output){
      global.setTimeout(() => {
        res.json({success: true, output: cached_output});
      }, 1000);
      return;
    }

    const system_prompt = `
      The user will give you a source text in ${langs.getName(source_lang)} and its translation in ${langs.getName(target_lang)}.
      Use square brackets to mark up individual words in the source text and the translation,
      and add indexes to them to align them across the two languages, like in the following example:

      ${langs.getLang(source_lang).targets[target_lang].promptExample2.trim()}

      It's OK to leave some words unmarked and unaligned if there is no obvious equivalent for them in the other language.

      Then, take a look at each word you have marked in the ${langs.getName(source_lang)} text
      and suggest up to three alternative ${langs.getName(target_lang)} translations for it, like in the following example:

      ${langs.getLang(source_lang).targets[target_lang].promptExample3.trim()}

      Your output should look like this example:
      
      ${langs.getLang(source_lang).targets[target_lang].promptExample2.trim()}
      ${langs.getLang(source_lang).targets[target_lang].promptExample3.trim()}
      
      Do not add any formatting, commentary or explanations to your output.

      Do make any changes to the source text and the translation except for the square brackets and the indexes. 
      The source text and the translation as you output them must byte-identical to the user's input, except the square brackets and the indexes.
    `.replace(/\n[ \t]*/g, "\n").trim();
    const user_prompt = `
      Source text: ${source}
      Translation: ${target}
    `.replace(/\n[ \t]*/g, "\n").trim();

    const params = {
      model: "gpt-6.1-terra",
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
      reasoning: {effort: "medium", mode: "standard", summary: null},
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
    cache.save(cache_type, cache_input, output);
  });
  
}