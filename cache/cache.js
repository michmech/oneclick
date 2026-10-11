import sqlite from "better-sqlite3";

export default {

  tryget: (type, input) => {
    let output = null;
    const db=new sqlite("./cache/cache.sqlite", {fileMustExist: true});
    try{
      const sql=`select output from cache where type=$type and input=$input`;
      const stmt=db.prepare(sql);
      stmt.all({type, input}).map(row => {
        output = row["output"];
      });
    } catch(e){
      console.log(e);
    } finally {
      db.close();
    }
    return output;
  },

  save: (type, input, output) => {
    const db=new sqlite("./cache/cache.sqlite", {fileMustExist: true});
    try{
      const sql=`insert into cache(type, input, output) values ($type, $input, $output)`;
      const stmt=db.prepare(sql);
      stmt.run({type, input, output});
    } catch(e){
      console.log(e);
    } finally {
      db.close();
    }
  },

}