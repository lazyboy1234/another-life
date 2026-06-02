import { neon } from '@neondatabase/serverless';

let initialized = false;

async function ensureTable(sql) {
  if (initialized) return;
  await sql`
    CREATE TABLE IF NOT EXISTS game_saves (
      id TEXT PRIMARY KEY,
      game_state JSONB NOT NULL,
      created_at TIMESTAMP DEFAULT NOW(),
      updated_at TIMESTAMP DEFAULT NOW()
    )
  `;
  initialized = true;
}

export async function onRequest(context) {
  const { request, env } = context;
  const sql = neon(env.DATABASE_URL);
  await ensureTable(sql);

  const headers = { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' };

  if (request.method === 'OPTIONS') {
    return new Response(null, { headers: { ...headers, 'Access-Control-Allow-Methods': 'GET,POST', 'Access-Control-Allow-Headers': 'Content-Type' } });
  }

  if (request.method === 'GET') {
    const url = new URL(request.url);
    const id = url.searchParams.get('id');
    if (!id) return new Response(JSON.stringify({ error: 'Missing id' }), { status: 400, headers });
    const rows = await sql`SELECT game_state FROM game_saves WHERE id = ${id}`;
    if (rows.length === 0) return new Response(JSON.stringify({ error: 'Not found' }), { status: 404, headers });
    return new Response(JSON.stringify(rows[0].game_state), { headers });
  }

  if (request.method === 'POST') {
    const { id, gameState } = await request.json();
    if (!id || !gameState) return new Response(JSON.stringify({ error: 'Missing id or gameState' }), { status: 400, headers });
    await sql`
      INSERT INTO game_saves (id, game_state, updated_at)
      VALUES (${id}, ${JSON.stringify(gameState)}, NOW())
      ON CONFLICT (id) DO UPDATE SET game_state = ${JSON.stringify(gameState)}, updated_at = NOW()
    `;
    return new Response(JSON.stringify({ success: true }), { headers });
  }

  return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405, headers });
}
