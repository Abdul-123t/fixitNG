const express = require('express');
const router = express.Router();
const supabase = require('../supabase');

// Get all jobs
router.get('/', async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('jobs')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) throw error;
        res.json(data);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Post a job request
router.post('/', async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('jobs')
            .insert([req.body])
            .select();

        if (error) throw error;
        res.status(201).json(data[0]);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;
