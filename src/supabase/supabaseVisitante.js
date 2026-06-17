import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL ="https://ihdkrhapyccdtmedomon.supabase.co";
const SUPABASE_KEY ="sb_publishable_g4N141Pxri97xoCKZ4JQzQ_dfhywTVk";

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);