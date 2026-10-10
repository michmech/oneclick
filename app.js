import express from "express";
const app=express();

import bodyParser from "body-parser";
app.use(bodyParser.urlencoded({ extended: true, limit: '10mb' })); // for parsing application/x-www-form-urlencoded
app.use(bodyParser.json({ limit: '10mb' })); // for parsing application/json

const PORT=process.env.PORT||80;

import path from "path";
import { fileURLToPath } from 'url';
const __dirname = path.dirname(fileURLToPath(import.meta.url));

//www redirect:
function wwwRedirect(req, res, next){
  if(/^[^\.]+\.[^\.]+$/.test(req.headers.host)){
    var newHost="www."+req.headers.host;
    return res.redirect(301, req.protocol+"://"+newHost+req.originalUrl);
  }
  next();
};
app.set("trust proxy", true);
app.use(wwwRedirect);

//Our views:
app.set("views", path.join(__dirname, "pages"));
app.set("view engine", "ejs");

//404:
app.do404 = function(req, res){
  res.status(404).render("404/view.ejs", {});
}

//Hook up our webpage-serving endpoints:
import home_page from "./pages/home/server.js";
  home_page(app);
import test_page from "./pages/test/server.js";
  test_page(app);

//Hook up our API endpoints:
import translate_api from "./api/translate/server.js";
  translate_api(app);
import suggestify_api from "./api/suggestify/server.js";
  suggestify_api(app);
import retranslate_api from "./api/retranslate/server.js";
  retranslate_api(app);

//Block HTTP access to server-side code:
app.all("/*/server.js", app.do404);
app.all("/*/view.ejs", app.do404);

//Our static files and 404 page:
app.use("/", express.static(path.join(__dirname, "id")));
app.use("/", express.static(path.join(__dirname, "pages")));
app.use("/", express.static(path.join(__dirname, "icons")));
app.use("/", express.static(path.join(__dirname, "components")));
app.use(app.do404);

//Start listening:
app.listen(PORT);
console.log(`Listening on ${process.env.URLSTART}`);
