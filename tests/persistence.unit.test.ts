import { it, expect } from "vitest";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { execFileSync } from "node:child_process";
it("conserva un lead entre procesos y restaura un respaldo en base aislada", () => {
  const folder = mkdtempSync(join(tmpdir(), "kantati-persist-"));
  const file = join(folder, "leads.sqlite"),
    copy = join(folder, "restored.sqlite");
  const moduleUrl = new URL("../src/lib/db.ts", import.meta.url).href;
  const env = { ...process.env, DATABASE_PATH: file };
  try {
    execFileSync(
      process.execPath,
      [
        "--input-type=module",
        "-e",
        "import {database} from " +
          JSON.stringify(moduleUrl) +
          ';const d=database();d.prepare("INSERT INTO leads(id,name,phone,zone,email,bill,channel,comments,consent_at,created_at,idempotency) VALUES (?,?,?,?,?,?,?,?,?,?,?)").run("test-persist","Ensayo persistencia","70000000","Prueba","",null,"Llamada","","2026-11-11","2026-11-11","test-idempotency");d.close();',
      ],
      { env },
    );
    const output = execFileSync(
      process.execPath,
      [
        "--input-type=module",
        "-e",
        "import {database} from " +
          JSON.stringify(moduleUrl) +
          ';import {backup,DatabaseSync} from "node:sqlite";const d=database();await backup(d,' +
          JSON.stringify(copy) +
          ");d.close();const r=new DatabaseSync(" +
          JSON.stringify(copy) +
          ');console.log(r.prepare("SELECT name FROM leads").get().name);r.close();',
      ],
      { env, encoding: "utf8" },
    );
    expect(output.trim()).toBe("Ensayo persistencia");
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
});

it('rechaza SQLite efímero al ejecutar en Vercel',()=>{
 const moduleUrl=new URL('../src/lib/db.ts',import.meta.url).href;
 expect(()=>execFileSync(process.execPath,['--input-type=module','-e',`import {query} from ${JSON.stringify(moduleUrl)}; await query('SELECT 1');`],{env:{...process.env,VERCEL:'1',DATABASE_URL:''},stdio:'pipe'})).toThrow();
});
