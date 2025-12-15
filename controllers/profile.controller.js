const db = require('../config/db');

exports.updateProfile = async (req, res) => {
    try {
        const { full_name, address, phone } = req.body;
        
        
         console.log(full_name, address, phone);
        if (!full_name || !address || !phone) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        db.query(
            'UPDATE users SET full_name = ?, address = ?, phone = ? WHERE id = ?',
            [full_name, address, phone, req.user.id],
            (err, result) => {
                if (err) {
                    console.error(err);
                    return res.status(500).json({ message: 'Internal server error' });
                }
                res.status(200).json({ message: 'Profile updated successfully' });
            }
        );
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

exports.uploadDocument = async (req, res) => {
    try {
      
     const { document_type, document_number } = req.body;
     console.log(req.user.id);
     console.log(document_type, document_number);


        const allowedTypes = ['PAN', 'AADHAAR', 'DL'];
        if (!document_type || !document_number) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        if (!allowedTypes.includes(document_type)) {
            return res.status(400).json({ message: `document_type must be one of: ${allowedTypes.join(', ')}` });
        }

        if (!req.file) {
            return res.status(400).json({ message: 'File is required and must be a supported type' });
        }
        console.log(req.file.filename);

        db.query(
            'INSERT INTO documents (user_id, document_type, document_number, file) VALUES (?, ?, ?, ?)',
            [req.user.id, document_type, document_number, req.file.filename],
            (err, result) => {
                if (err) {
                    console.error(err);
                    return res.status(500).json({ message: 'Internal server error' });
                }
                res.status(201).json({ message: 'Document uploaded successfully', documentId: result.insertId });
            }
        );
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
};