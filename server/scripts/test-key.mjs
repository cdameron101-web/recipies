import "dotenv/config";

const key = process.env.MEALDB_API_KEY ?? "1";

for (const version of ["v1", "v2"]) {
  const url = `https://www.themealdb.com/api/json/${version}/${key}/categories.php`;
  const res = await fetch(url);
  console.log(`${version}: ${res.status}`);
}
