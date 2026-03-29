import { createClient } from '@supabase/supabase-js';

// pake environment variable Vercel
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

export const supabase = createClient(supabaseUrl, supabaseKey);

// helper function misal tambah player baru
export async function addPlayer(username) {
    const { data, error } = await supabase
        .from('players')
        .insert([{ username, coins: 0 }]);

    if (error) throw error;
    return data;
}

// helper function update coins pemain
export async function updateCoins(id, coins) {
    const { data, error } = await supabase
        .from('players')
        .update({ coins })
        .eq('id', id);

    if (error) throw error;
    return data;
}
