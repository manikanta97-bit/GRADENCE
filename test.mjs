import assert from "node:assert/strict";
import { score, day, kinds } from "./client/model.ts";
import { DatabaseSync } from "node:sqlite";
const base = "http://127.0.0.1:5173/api/";
let cookie = "";
async function post(a, b = {}, status = 200) {
  const res = await fetch(base + a, {
    method: "POST",
    headers: { cookie, "Content-Type": "application/json" },
    body: JSON.stringify(b),
  });
  assert.equal(res.status, status, a);
  cookie = res.headers.get("set-cookie")?.split(";")[0] ?? cookie;
  if (status === 200) return res.json();
}
const credentials = {
  email: crypto.randomUUID() + "@example.com",
  password: crypto.randomUUID(),
};
let u = await post("register", credentials);
u.state.profile.Name = "Test";
u.state.records = kinds.map((kind, i) => ({
  name: "Entry " + i,
  kind,
  date: day(),
  ...[
    { Credits: 3, Grade: 8, Attendance: 80 },
    { Type: "Technical", Level: 3 },
    { Done: true },
    { Done: true },
    {
      Certificate:
        "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=",
    },
  ][i],
}));
u.state.settings = { Name: true, live: true, readTest: true };
let saved = await post("save", u);
assert(score(saved.state).total > 0);
assert.equal(score(saved.state).xp, 100);
await post("save", u, 409);
let dupe = structuredClone(saved);
dupe.state.records.push(dupe.state.records[0]);
await post("save", dupe, 400);
await post("logout");
assert.equal(await post("me"), null);
let publicView = () => fetch(base + "public/" + u.id).then((r) => r.json());
assert.deepEqual((await publicView()).entries, [["Name", "Test"]]);
let demo = await post("demo");
assert.equal(score(demo.state).total, 72);
assert.notEqual(demo.id, u.id);
if (!demo.ai)
  assert.match(await post("ask", { q: "roadmap" }), /Offline guidance/);
await post("login", { ...credentials, password: "wrongpass" }, 401);
let again = await post("login", credentials);
assert.deepEqual(again, saved);
again.state.settings.live = false;
await post("save", again);
assert.equal(await publicView(), null);
let db = new DatabaseSync("gradence.db", { readOnly: true });
assert.equal(
  db.prepare("select version from users where id=?").get(u.id).version,
  2,
);
console.log("API, database and scoring checks passed");
