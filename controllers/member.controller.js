const db = require('../config/db');

const addMember = async (req, res) => {
    console.log('CONTROLLER HIT');

    try {
        console.log('BODY:', req.body);
        console.log('FILE:', req.file);

        const { first_name, last_name, contact, address } = req.body;

        if (!first_name || !last_name || !contact || !address) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        if (!req.file) {
            return res.status(400).json({ message: 'Image is required' });
        }

        db.query(
            'INSERT INTO members (first_name, last_name, contact, address, image) VALUES (?, ?, ?, ?, ?)',
            [first_name, last_name, contact, address, req.file.filename],
            (err, result) => {
                if (err) {
                    console.error('DB ERROR:', err);
                    return res.status(500).json({ message: 'DB error' });
                }

                res.status(201).json({
                    message: 'Member added successfully',
                    id: result.insertId,
                    first_name,
                    last_name,
                    contact,
                    address,
                    image: req.file.filename
                });
            }
        );

    } catch (err) {
        console.error('CATCH ERROR:', err);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = { addMember };

