const { saveContact } = require('../models/contactModel');

const handleContactForm = (req, res) => {
  const { name, email, message } = req.body;
  saveContact(name, email, message, (err, id) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Contact saved', id });
  });
};

module.exports = { handleContactForm };
