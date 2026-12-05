const { test } = require('node:test');
const assert = require('node:assert/strict');
const Hapi = require('@hapi/hapi');
const routes = require('../src/routes');
const notes = require('../src/notes');

test('notes require a bearer token for reads and writes', async () => {
  process.env.API_TOKEN = 'test-only-token';
  const server = Hapi.server();
  server.route(routes);
  await server.initialize();
  const payload = { title: 'private', tags: [], body: 'secret' };
  try {
    for (const method of ['GET', 'POST', 'PUT', 'DELETE']) {
      const res = await server.inject({ method, url: method === 'GET' || method === 'POST' ? '/notes' : '/notes/id', payload: method === 'POST' || method === 'PUT' ? payload : undefined });
      assert.equal(res.statusCode, 401, method);
    }
    const headers = { authorization: 'Bearer test-only-token' };
    const created = await server.inject({ method: 'POST', url: '/notes', headers, payload });
    assert.equal(created.statusCode, 201);
    const id = created.result.data.noteId;
    assert.equal((await server.inject({ method: 'GET', url: `/notes/${id}`, headers })).statusCode, 200);
    assert.equal((await server.inject({ method: 'PUT', url: `/notes/${id}`, headers, payload })).statusCode, 200);
    assert.equal((await server.inject({ method: 'DELETE', url: `/notes/${id}`, headers })).statusCode, 200);
    delete process.env.API_TOKEN;
    assert.equal((await server.inject({ method: 'GET', url: '/notes', headers })).statusCode, 401);
  } finally { notes.length = 0; delete process.env.API_TOKEN; await server.stop(); }
});
