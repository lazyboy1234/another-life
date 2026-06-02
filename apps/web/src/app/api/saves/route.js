import sql from '../utils/sql.js';

// Initialize table on first call
let initialized = false;
async function ensureTable() {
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

// GET /api/saves?id=<saveId>
export async function GET(request) {
  try {
    await ensureTable();
    const url = new URL(request.url);
    const id = url.searchParams.get('id');
    if (!id) {
      return new Response(JSON.stringify({ error: 'Missing id' }), { status: 400 });
    }
    const rows = await sql`SELECT game_state FROM game_saves WHERE id = ${id}`;
    if (rows.length === 0) {
      return new Response(JSON.stringify({ error: 'Save not found' }), { status: 404 });
    }
    return new Response(JSON.stringify(rows[0].game_state), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500 });
  }
}

// POST /api/saves — body: { id, gameState }
export async function POST(request) {
  try {
    await ensureTable();
    const { id, gameState } = await request.json();
    if (!id || !gameState) {
      return new Response(JSON.stringify({ error: 'Missing id or gameState' }), { status: 400 });
    }
    await sql`
      INSERT INTO game_saves (id, game_state, updated_at)
      VALUES (${id}, ${JSON.stringify(gameState)}, NOW())
      ON CONFLICT (id) DO UPDATE SET game_state = ${JSON.stringify(gameState)}, updated_at = NOW()
    `;
    return new Response(JSON.stringify({ success: true }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500 });
  }
}
