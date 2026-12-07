# Package the project (without node_modules) and push it to the EC2 box.
#
#   .\deploy\upload.ps1 -KeyPath C:\keys\labmate.pem -HostName 12.34.56.78
#
# Add -Release to also run the build/restart on the server afterwards.
param(
  [Parameter(Mandatory = $true)][string]$KeyPath,
  [Parameter(Mandatory = $true)][string]$HostName,
  [string]$User = 'ubuntu',
  [string]$AppDir = '/var/www/labmate',
  [switch]$Release
)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$archive = Join-Path $env:TEMP 'labmate-deploy.tar.gz'

# ssh/scp write ordinary notices (host-key warnings, banners) to stderr. Windows
# PowerShell turns native stderr into a terminating error under -EA Stop, so run
# every external command through here and judge it by its exit code instead.
function Invoke-Native {
  param([Parameter(Mandatory = $true)][scriptblock]$Command, [string]$What = 'command')
  $prev = $ErrorActionPreference
  $ErrorActionPreference = 'Continue'
  try { & $Command } finally { $ErrorActionPreference = $prev }
  if ($LASTEXITCODE -ne 0) { throw "$What failed (exit $LASTEXITCODE)" }
}

Write-Host "==> Packing $root" -ForegroundColor Cyan
if (Test-Path $archive) { Remove-Item $archive -Force }
Push-Location $root
try {
  # backend/data is excluded so a redeploy never clobbers live progress.json
  Invoke-Native -What 'tar' -Command {
    tar --exclude=node_modules --exclude=backend/node_modules --exclude=dist `
        --exclude=backend/data --exclude=.git --exclude=tsconfig.tsbuildinfo `
        --exclude=legacy `
        -czf $archive .
  }
} finally {
  Pop-Location
}

$target = "$User@$HostName"
Write-Host "==> Uploading to $target`:$AppDir" -ForegroundColor Cyan
Invoke-Native -What 'scp' -Command {
  scp -i $KeyPath -o StrictHostKeyChecking=accept-new $archive "$target`:/tmp/labmate-deploy.tar.gz"
}
Invoke-Native -What 'unpack' -Command {
  ssh -i $KeyPath -o StrictHostKeyChecking=accept-new $target "mkdir -p $AppDir && tar -xzf /tmp/labmate-deploy.tar.gz -C $AppDir && rm /tmp/labmate-deploy.tar.gz && chmod +x $AppDir/deploy/*.sh"
}

if ($Release) {
  Write-Host "==> Running release on the server" -ForegroundColor Cyan
  Invoke-Native -What 'release.sh' -Command {
    ssh -i $KeyPath $target "cd $AppDir && bash deploy/release.sh"
  }
}

Write-Host "Done. http://$HostName" -ForegroundColor Green
