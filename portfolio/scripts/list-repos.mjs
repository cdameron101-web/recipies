const res = await fetch(
  "https://api.github.com/users/cdameron101/repos?sort=updated&per_page=100"
);
const repos = await res.json();
for (const r of repos) {
  console.log(
    `${r.pushed_at.slice(0, 10)} | ${r.language ?? "-"} | ${r.name} | ${r.description ?? ""}`
  );
}
