param(
  [Parameter(Mandatory = $true)]
  [string]$Message
)

$Key = "$HOME\.ssh\github-actions-kusonin.pem"
$HostName = "www1173.conoha.ne.jp"
$UserName = "c2828124"
$RemoteRoot = "/home/c2828124/public_html/yuznoki.jp"

npm run build
if ($LASTEXITCODE -ne 0) { Write-Host "Build failed."; exit $LASTEXITCODE }

git add .
git diff --cached --quiet
if ($LASTEXITCODE -ne 0) {
  git commit -m $Message
  if ($LASTEXITCODE -ne 0) { Write-Host "Git commit failed."; exit $LASTEXITCODE }
}

git push
if ($LASTEXITCODE -ne 0) { Write-Host "GitHub push failed."; exit $LASTEXITCODE }

ssh -o IdentitiesOnly=yes -i $Key -p 8022 "${UserName}@${HostName}" "mkdir -p '$RemoteRoot'"
if ($LASTEXITCODE -ne 0) { Write-Host "Remote directory check failed."; exit $LASTEXITCODE }

scp -o IdentitiesOnly=yes -i $Key -P 8022 -r .\out\* "${UserName}@${HostName}:${RemoteRoot}/"
if ($LASTEXITCODE -ne 0) { Write-Host "Upload to ConoHa failed."; exit $LASTEXITCODE }

$PermissionCommand = "find '$RemoteRoot' -type d -exec chmod 755 {} + && find '$RemoteRoot' -type f -exec chmod 644 {} +"
ssh -o IdentitiesOnly=yes -i $Key -p 8022 "${UserName}@${HostName}" $PermissionCommand
if ($LASTEXITCODE -ne 0) { Write-Host "Permission update failed."; exit $LASTEXITCODE }

Write-Host "GitHub push and ConoHa deployment completed."
