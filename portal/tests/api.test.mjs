import test from "node:test";
import assert from "node:assert/strict";
import { clean, validSlug, validateContent, safeHttpUrl, authorized } from "../functions/_lib/http.js";
import { onRequestPost as submitInquiry } from "../functions/api/public/inquiries.js";
import { onRequestGet as adminClients } from "../functions/api/admin/clients.js";

test("clean trims, strips control characters and enforces a length bound", () => {
  assert.equal(clean("  Clinic\u0000 Name  ", 20), "Clinic Name");
  assert.equal(clean("long-name", 4), "long");
});

test("slug validation rejects malformed or short slugs", () => {
  assert.equal(validSlug("sunrise-clinic"), true);
  assert.equal(validSlug("Sunrise Clinic"), false);
  assert.equal(validSlug("ab"), false);
  assert.equal(validSlug("-clinic"), false);
});

test("profile content validation bounds services and rejects invalid prices", () => {
  assert.equal(validateContent({services:[{name:"Consultation",price:500}]}), null);
  assert.match(validateContent({services:[{name:"Consultation",price:-1}]}), /valid non-negative price/);
  assert.match(validateContent({services:"not-an-array"}), /array/);
  assert.match(validateContent({doctors:[{}]}), /needs a name/);
});

test("external facility links only allow HTTP(S) without embedded credentials", () => {
  assert.equal(safeHttpUrl("https://example.com/maps"), "https://example.com/maps");
  assert.equal(safeHttpUrl("javascript:alert(1)"), null);
  assert.equal(safeHttpUrl("https://user:pass@example.com"), null);
  assert.equal(safeHttpUrl("not a url"), null);
});

test("admin token check is false without a configured secret", async () => {
  assert.equal(await authorized(new Request("https://example.test"), {}), false);
});

function makeDb() {
  const statements=[];
  const db={
    statements,
    prepare(sql) {
      return {
        bind(...values) {
          return {
            async first() { statements.push({sql,values,kind:"first"}); return {n:0}; },
            async all() { statements.push({sql,values,kind:"all"}); return {results:[]}; },
            async run() { statements.push({sql,values,kind:"run"}); return {meta:{changes:1,last_row_id:12}}; }
          };
        }
      };
    }
  };
  return db;
}

const validInquiry={
  clinicName:"Sunrise Clinic",
  contactName:"A Person",
  phone:"+91 98765 43210",
  facilityType:"clinic",
  language:"English",
  message:"Please share the website plan.",
  plan:"clinic",
  consent:true
};

test("public enquiry requires explicit consent", async () => {
  const db=makeDb();
  const request=new Request("https://example.test/api/public/inquiries",{
    method:"POST",
    headers:{"content-type":"application/json","CF-Connecting-IP":"127.0.0.1"},
    body:JSON.stringify({...validInquiry,consent:false})
  });
  const response=await submitInquiry({request,env:{DB:db}});
  assert.equal(response.status,400);
  assert.equal(db.statements.some(x=>x.sql.includes("INSERT INTO inquiries")),false);
});

test("public enquiry accepts valid business enquiry and persists it", async () => {
  const db=makeDb();
  const request=new Request("https://example.test/api/public/inquiries",{
    method:"POST",
    headers:{"content-type":"application/json","CF-Connecting-IP":"127.0.0.1"},
    body:JSON.stringify(validInquiry)
  });
  const response=await submitInquiry({request,env:{DB:db}});
  assert.equal(response.status,201);
  assert.equal(db.statements.some(x=>x.sql.includes("INSERT INTO inquiries")),true);
});

test("public enquiry rejects oversized payloads before database access", async () => {
  const db=makeDb();
  const request=new Request("https://example.test/api/public/inquiries",{
    method:"POST",
    headers:{"content-type":"application/json","CF-Connecting-IP":"127.0.0.1"},
    body:JSON.stringify({...validInquiry,message:"x".repeat(17000)})
  });
  const response=await submitInquiry({request,env:{DB:db}});
  assert.equal(response.status,413);
  assert.equal(db.statements.length,0);
});

test("admin routes reject missing bearer token", async () => {
  const db=makeDb();
  const request=new Request("https://example.test/api/admin/clients");
  const response=await adminClients({request,env:{DB:db,ADMIN_API_TOKEN:"secret"}});
  assert.equal(response.status,401);
  assert.equal(db.statements.length,0);
});
