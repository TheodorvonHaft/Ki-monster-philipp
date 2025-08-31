const { Client } = require('pg');

async function testDatabase() {
  let client;
  try {
    client = new Client({
      host: '/tmp', // Use the new socket directory
      user: 'postgres',
      password: '', // No password needed for local socket connection
      database: 'postgres'
    });

    await client.connect();

    // Create a table
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username VARCHAR(50) NOT NULL
      );
    `);

    // Insert a user
    await client.query("INSERT INTO users (username) VALUES ('testuser')");

    // Query for users
    const res = await client.query('SELECT * FROM users');
    console.log('Users:', res.rows);

  } catch (err) {
    console.error('Database connection error:', err.stack);
  } finally {
    if (client) {
      await client.end();
    }
  }
}

testDatabase();
