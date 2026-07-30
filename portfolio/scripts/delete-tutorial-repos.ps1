# Deletes Codefinity / Codecademy tutorial repos from GitHub.
# Requires: gh auth login (with delete_repo scope)
$ErrorActionPreference = "Stop"

$owners = @("cdameron101", "cdameron101-web")
$pattern = "codefinity|codecademy|codacademy"

gh auth status | Out-Null

$repos = @()
foreach ($owner in $owners) {
  $names = gh repo list $owner --limit 200 --json name `
    --jq ".[] | select(.name | test(`"$pattern`"; `"i`")) | .name"
  foreach ($name in $names) {
    if ($name) { $repos += "$owner/$name" }
  }
}

if ($repos.Count -eq 0) {
  Write-Host "No matching repos found."
  exit 0
}

Write-Host "Will delete $($repos.Count) repos:"
$repos | ForEach-Object { Write-Host "  - $_" }

foreach ($repo in $repos) {
  Write-Host "Deleting $repo..."
  gh repo delete $repo --yes
}

Write-Host "Done."
