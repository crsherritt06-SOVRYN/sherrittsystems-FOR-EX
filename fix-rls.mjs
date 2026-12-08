import pkg from 'pg';
const { Client } = pkg;

const connectionString = 'postgresql://postgres:Sh3rr1tt6!Term@db.crdxvofgvlswdzngseuc.supabase.co:6543/postgres';

const client = new Client({
  connectionString: connectionString,
});

async function resetPolicies() {
  try {
    await client.connect();
    console.log('Connected to database.');

    console.log('Resetting leads policies...');
    // Drop existing anon policies
    await client.query(`DROP POLICY IF EXISTS "Allow public insert on leads" ON leads;`);
    await client.query(`DROP POLICY IF EXISTS "Enable insert for anon users" ON leads;`);
    
    // Create new clean anon policy
    await client.query(`
      CREATE POLICY "Allow public insert" ON leads
      FOR INSERT TO anon
      WITH CHECK (true);
    `);
    
    console.log('Resetting audit_submissions policies...');
    // Drop existing anon policies
    await client.query(`DROP POLICY IF EXISTS "Allow public insert on audit_submissions" ON audit_submissions;`);
    await client.query(`DROP POLICY IF EXISTS "Enable insert for anon users" ON audit_submissions;`);
    
    // Create new clean anon policy
    await client.query(`
      CREATE POLICY "Allow public insert" ON audit_submissions
      FOR INSERT TO anon
      WITH CHECK (true);
    `);

    console.log('Successfully reset policies!');
  } catch (err) {
    console.error('Error executing query', err.stack);
  } finally {
    await client.end();
    console.log('Connection closed.');
  }
}

resetPolicies();
