// ShopNexa seed check — validates the local demo data and prints a summary.
// Usage: npm run seed  (from the repo root)
// To load this data into Supabase, run packages/db/schema.sql in the SQL editor,
// then insert the rows from seed.json into the products and coupons tables.
const fs = require("fs");
const path = require("path");

const seed = JSON.parse(fs.readFileSync(path.join(__dirname, "seed.json"), "utf8"));

console.log(`ShopNexa seed data OK`);
console.log(`  products: ${seed.products.length}`);
console.log(`  coupons:  ${seed.coupons.map((c) => c.code).join(", ")}`);
const lowStock = seed.products.filter((p) => p.stock <= 10).map((p) => p.name);
console.log(`  low stock (<=10): ${lowStock.length ? lowStock.join("; ") : "none"}`);
