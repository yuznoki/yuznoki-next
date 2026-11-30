npm run build
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
scp -o IdentitiesOnly=yes -i "$HOME\.ssh\github-actions-kusonin.pem" -P 8022 -r .\out\* c2828124@www1173.conoha.ne.jp:/home/c2828124/public_html/yuznoki.jp/
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
Write-Host "公開完了"
