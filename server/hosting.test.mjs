import { test } from "node:test";
import assert from "node:assert/strict";
import { app } from "../server-dist/app.js";

test("Hostinger server serves website and validates forms without sending email", async () => {
  const server = app.listen(0, "127.0.0.1");
  await new Promise(resolve => server.once("listening", resolve));
  const base = "http://127.0.0.1:" + server.address().port;
  try {
    const page = await fetch(base);
    assert.equal(page.status, 200);
    assert.match(await page.text(), /Kagum/);
    assert.equal((await fetch(base + "/api/applications")).status, 405);
    const invalid = await fetch(base + "/api/applications", {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({topic:"Contact enquiry",fields:{name:"Test",email:"invalid"}})});
    assert.equal(invalid.status, 400);
    const previous = process.env.SMTP_HOST;
    delete process.env.SMTP_HOST;
    try {
      const missing = await fetch(base + "/api/applications", {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({topic:"Contact enquiry",fields:{name:"Test",email:"test@example.com"}})});
      assert.equal(missing.status, 503);
    } finally { if (previous !== undefined) process.env.SMTP_HOST = previous; }
  } finally { await new Promise(resolve => server.close(resolve)); }
});
