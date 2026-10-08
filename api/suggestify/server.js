import OpenAI from "openai";
const openai = new OpenAI({apiKey: process.env.OPENAI_APIKEY});

export default function(app){

  app.post("/api/suggestify", async function(req, res){
    const { source, target } = req.body;
    let success = false;
    let output = "";

    const system_prompt = `
      The user will give you a source text in English and its translation in German. Use square brackets to mark up individual words in the source text and the translation, and add indexes to them to align them across the two languages, like in the following example.

      Example source text: [Once]:1 [recovered]:2 [from]:3 [COVID-19]:4, [can]:5 [you]:6 be [infected]:7 [again]:8?
      Example translation: [Können]:5 [Sie]:6 [nach]:1 der [Genesung]:2 [von]:3 [COVID-19]:4 [erneut]:8 [infiziert]:7 werden?

      It's OK to leave some words unmarked and unaligned if there is no obvious equivalent for them in the other language.

      Then, take a look at each word you have marked in the source text and suggest up to five alternative translations for it, like in the following example:

      2: Erholung, genesen, sich erholen
      7: sich anstecken
      8: wieder, noch mal, noch einmal
    `;
    const user_prompt = `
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
  });
  
}