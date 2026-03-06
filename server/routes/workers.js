const express = require('express');
const router = express.Router();
const supabase = require('../supabase');

// Get all workers or search
router.get('/', async (req, res) => {
    try {
        const { service, location } = req.query;
        let query = supabase.from('workers').select('*');

        if (service) query = query.ilike('service', `%${service}%`);
        if (location) query = query.ilike('location', `%${location}%`);

        const { data, error } = await query;
        if (error) throw error;

        res.json(data);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Create a worker profile
router.post('/', async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('workers')
            .insert([req.body])
            .select();

        if (error) throw error;
        res.status(201).json(data[0]);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;
