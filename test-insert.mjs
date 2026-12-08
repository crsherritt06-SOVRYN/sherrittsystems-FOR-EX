import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://crdxvofgvlswdzngseuc.supabase.co';
const supabaseAnonKey = 'sb_publishable_GpG9TUA4_9XaICLYUNftjw_mP74O6EE';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function testInsert() {
  console.log('Testing anonymous INSERT with custom UUID...');
  const customId = crypto.randomUUID();
  const { data, error } = await supabase
    .from('leads')
    .insert([{ 
      id: customId,
      full_name: 'Test Custom ID', 
      email: 'testcustom@example.com', 
      company: 'Test Co',
      source: 'website_build',
      status: 'new'
    }]);

  if (error) {
    console.error('ERROR:', error.message);
  } else {
    console.log('SUCCESS: Inserted successfully! data is null because no select().');
  }
}

testInsert();
