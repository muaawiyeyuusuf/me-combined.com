// scripts/createAdminUser.js
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcrypt');

const db = new sqlite3.Database('./database.db');

// Bedel email iyo password haddii aad rabto
const email = 'admin@mecombined.com';
const password = 'admin123';

bcrypt.hash(password, 10, (err, hash) => {
  if (err) {
    console.error('Error hashing password:', err);
    return;
  }

  const insert = `INSERT INTO admin_users (email, password) VALUES (?, ?)`;

  db.run(insert, [email, hash], function(err) {
    if (err) {
      console.error('Error inserting admin user:', err.message);
    } else {
      console.log(`✅ Admin user created with ID: ${this.lastID}`);
    }
    db.close();
  });
});
