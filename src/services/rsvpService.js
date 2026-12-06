import { supabase } from "./supabaseClient";


const RsvpService = {
    async insertRsvp(req) {
        const { data, error } = await supabase
            .from('guest_rsvp')
            .insert([req])
            .select('id')
            .single();
        
        if (error) throw error;
        return data.id;
    },
}

export default RsvpService