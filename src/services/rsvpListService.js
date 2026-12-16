import { supabase } from "./supabaseClient";


const RsvpListService = {
    async searchRsvp(req) {
        const { data, error } = await supabase.rpc('search_rsvp',
            {
                p_name: req.name,
                p_relationship: req.relationship,
                p_page_index: req.pageIndex,
                p_page_size: req.pageSize
            }
        );
        
        if (error) throw error;
        return data;
    },

    async rsvpOverview() {
        const { data, error } = await supabase.rpc('rsvp_overview');
        
        if (error) throw error;
        return data;
    },
}

export default RsvpListService;