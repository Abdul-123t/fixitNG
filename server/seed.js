const supabase = require('./supabase');

const workers = [
    {
        name: 'Musa Abubakar',
        service: 'Generator Repair',
        location: 'Surulere, Lagos',
        experience: 8,
        phone_number: '08012345678',
        rating: 4.9,
        review_count: 42
    },
    {
        name: 'Emeka Okafor',
        service: 'Plumbing',
        location: 'Yaba, Lagos',
        experience: 12,
        phone_number: '08087654321',
        rating: 4.8,
        review_count: 28
    },
    {
        name: 'Amina Bello',
        service: 'Electrical',
        location: 'Ikeja, Lagos',
        experience: 5,
        phone_number: '09011223344',
        rating: 4.7,
        review_count: 15
    }
];

const seedDB = async () => {
    try {
        console.log('Seeding Supabase...');
        // Delete existing records
        const { error: deleteError } = await supabase.from('workers').delete().neq('id', 0);
        if (deleteError) throw deleteError;

        // Insert new workers
        const { error: insertError } = await supabase.from('workers').insert(workers);
        if (insertError) throw insertError;

        console.log('Supabase seeded with initial workers!');
    } catch (err) {
        console.error('Error seeding:', err.message);
    }
};

seedDB();
