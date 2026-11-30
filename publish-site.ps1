param(
  [Parameter(Mandatory = $true)]
  [string]$Message
)

$Key = "$HOME\.ssh\github-actions-kusonin.pem"
$HostName = "www1173.conoha.ne.jp"
$UserName = "c2828124"
$RemoteHome = "/home/c2828124"
$Archive = "$env:TEMP\yuznoki-deploy.tar.gz"
$RemoteScript = "$env:TEMP\yuznoki-deploy.sh"

npm run build
if ($LASTEXITCODE -ne 0) {
  Write-Host "Build failed. Aborting."
  exit $LASTEXITCODE
}

git add .
git diff --cached --quiet
if ($LASTEXITCODE -ne 0) {
  git commit -m $Message
  if ($LASTEXITCODE -ne 0) {
    Write-Host "Git commit failed."
    exit $LASTEXITCODE
  }
}

git push
if ($LASTEXITCODE -ne 0) {
  Write-Host "GitHub push failed."
  exit $LASTEXITCODE
}

Remove-Item $Archive -Force -ErrorAction SilentlyContinue
Remove-Item $RemoteScript -Force -ErrorAction SilentlyContinue

tar -czf $Archive -C out .
if ($LASTEXITCODE -ne 0) {
  Write-Host "Archive creation failed."
  exit $LASTEXITCODE
}

$BashScript = @"
set -e
ROOT="/home/c2828124/public_html/yuznoki.jp"
STAGE="/home/c2828124/yuznoki-deploy-stage"
ARCHIVE="/home/c2828124/yuznoki-deploy.tar.gz"
rm -rf "`$STAGE"
mkdir -p "`$STAGE"
tar -xzf "`$ARCHIVE" -C "`$STAGE"
find "`$STAGE" -type d -exec chmod 755 {} \;
find "`$STAGE" -type f -exec chmod 644 {} \;
mkdir -p "`$ROOT/_next"
if [ -d "`$STAGE/_next" ]; then
  cp -a "`$STAGE/_next/." "`$ROOT/_next/"
fi
cd "`$STAGE"
find . -type f ! -name "*.html" ! -path "./_next/*" -print0 |
while IFS= read -r -d '' file; do
  rel="`${file#./}"
  mkdir -p "`$ROOT/`$(dirname "`$rel")"
  cp -p "`$file" "`$ROOT/`$rel"
done
find . -type f -name "*.html" -print0 |
while IFS= read -r -d '' file; do
  rel="`${file#./}"
  mkdir -p "`$ROOT/`$(dirname "`$rel")"
  cp -p "`$file" "`$ROOT/`$rel"
done
rm -rf "`$STAGE" "`$ARCHIVE" "/home/c2828124/yuznoki-deploy.sh"
"@

$BashScript | Set-Content -Encoding UTF8 $RemoteScript

scp -o IdentitiesOnly=yes -i $Key -P 8022 `
  $Archive `
  $RemoteScript `
  "${UserName}@${HostName}:${RemoteHome}/"
if ($LASTEXITCODE -ne 0) {
  Write-Host "Upload to ConoHa failed."
  exit $LASTEXITCODE
}

ssh -o IdentitiesOnly=yes -i $Key -p 8022 `
  "${UserName}@${HostName}" `
  "bash /home/c2828124/yuznoki-deploy.sh"
if ($LASTEXITCODE -ne 0) {
  Write-Host "Remote deploy on ConoHa failed."
  exit $LASTEXITCODE
}

Remove-Item $Archive -Force -ErrorAction SilentlyContinue
Remove-Item $RemoteScript -Force -ErrorAction SilentlyContinue
Write-Host "GitHub push and ConoHa deployment completed."
