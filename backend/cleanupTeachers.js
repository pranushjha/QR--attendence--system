const db = require("./db");

db.run("DELETE FROM teachers", () => {
  console.log("All teachers deleted");
});
