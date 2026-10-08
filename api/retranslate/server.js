import OpenAI from "openai";
const openai = new OpenAI({apiKey: process.env.OPENAI_APIKEY});

export default function(app){

  app.post("/api/retranslate", async function(req, res){
    const { source, target, source_word, target_word_from, target_word_into } = req.body;
    let success = false;
    let output = "";

    const system_prompt = `
      You are post-editing a translation from English to German.
      Please look at the source text and its translation the user will give you,
      and change the translation as requested by the user.
      Output the changed translation only.
    `;
    const user_prompt = `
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
  });
  
}