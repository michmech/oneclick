export const langs = {
  list: [
    {code: "en", name: "English"},
    {code: "de", name: "German"},
    {code: "ro", name: "Romanian"},
    {code: "fr", name: "French"},
  ],
  getName: (code) => {
    return langs.list.filter(x => x.code==code)[0].name;
  },
}