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
      The user will give you a source text in a source language and its translation in a target language.
      Use square brackets to mark up individual words in the source text and the translation,
      and add indexes to them to align them across the two languages,
      like in the following example (assuming the source language is English and the target language is German).

      [Once]:1 [recovered]:2 [from]:3 [COVID-19]:4, [can]:5 [you]:6 be [infected]:7 [again]:8?
      [Können]:5 [Sie]:6 [nach]:1 der [Genesung]:2 [von]:3 [COVID-19]:4 [erneut]:8 [infiziert]:7 werden?

      It's OK to leave some words unmarked and unaligned if there is no obvious equivalent for them in the other language.

      Then, take a look at each word you have marked in the source text
      and suggest up to three alternative translations for it,
      like in the following example (assuming the source language is English and the target language is German):

      2: Erholung, genesen, sich erholen
      7: sich anstecken
      8: wieder, noch mal, noch einmal

      Your output should look just like this example:
      
      [Once]:1 [recovered]:2 [from]:3 [COVID-19]:4, [can]:5 [you]:6 be [infected]:7 [again]:8?
      [Können]:5 [Sie]:6 [nach]:1 der [Genesung]:2 [von]:3 [COVID-19]:4 [erneut]:8 [infiziert]:7 werden?
      2: Erholung, genesen, sich erholen
      7: sich anstecken
      8: wieder, noch mal, noch einmal
      
      Do not add any formatting, commentary or explanations to your output.

      Do make any changes to the source text and the translation except for the square brackets and the indexes. 
      The source text and the tranlation as you output them must byte-identical to the user's input, except the square brackets and the indexes.
    `;
    const user_prompt = `
      Source language: ${langs.getName(source_lang)}
      Target language: ${langs.getName(target_lang)}

      Source text: ${source}
      Translation: ${target}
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

    res.json({success, output});
    cache.save(cache_type, cache_input, output);
  });
  
}