const db = require('../config/database');

const saveContact = (name, email, message, callback) => {
  const sql = `INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)`;
  db.run(sql, [name, email, message], function(err) {
    callback(err, this?.lastID);
  });
};

module.exports = { saveContact };
