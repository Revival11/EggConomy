import { supabase } from './player.js'; // import client Supabase

export default async function handler(req, res) {
    try {
        // contoh ambil semua pemain
        const { data, error } = await supabase
            .from('players')
            .select('*');

        if (error) throw error;

        res.status(200).json({ players: data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}
