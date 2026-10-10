export default function(app){

  app.get("/test", function(req, res){
    res.render("test/view.ejs", {});
  });
  
}