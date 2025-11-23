import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://pgbiyiupwtdkxmoydzve.supabase.co";
const supabaseKey = "sb_publishable_64jTg-cD7PKGzgR-j_U0Q_ddvebHf4";

export const supabase = createClient(supabaseUrl, supabaseKey);