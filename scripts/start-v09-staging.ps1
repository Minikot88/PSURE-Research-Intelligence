$ErrorActionPreference='Stop'
$projectRoot = Split-Path $PSScriptRoot -Parent
$env:PSURE_POPULATION_STAGE='v09'
$env:PSURE_PRESENTATION_EDITION='committee'
$env:PSURE_INTERNAL_PRESENTATION='1'
$env:VERCEL='0'
$env:PSURE_DEPLOYMENT='0'
Set-Location -LiteralPath $projectRoot
node --import ./staging/v09/register.mjs ./staging/v09/run.mjs
