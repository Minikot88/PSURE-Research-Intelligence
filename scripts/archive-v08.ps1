$ErrorActionPreference = 'Stop'
$psureRoot = (Resolve-Path -LiteralPath 'D:\docker-projects\PSURE-Research-Intelligence').Path
$psureReview = Join-Path $psureRoot 'output\classification_concepts_v08_review'
$psureZip = Join-Path $psureRoot 'PSURE_Classification_Concepts_v08_Review.zip'
$psureManifestPath = Join-Path $psureReview 'package-manifest.json'
$psureManifest = Get-Content -LiteralPath $psureManifestPath -Raw | ConvertFrom-Json
$psureFiles = @($psureManifest.files) + @([pscustomobject]@{path='package-manifest.json';sha256=(Get-FileHash -LiteralPath $psureManifestPath -Algorithm SHA256).Hash.ToLowerInvariant()})
Add-Type -AssemblyName System.IO.Compression
$psureStream = [System.IO.File]::Open($psureZip,[System.IO.FileMode]::Create)
$psureArchive = [System.IO.Compression.ZipArchive]::new($psureStream,[System.IO.Compression.ZipArchiveMode]::Create)
try {
  foreach ($psureFile in $psureFiles) {
    if ($psureFile.path -match '(?i)(^|/)(private|rollback|\.env)(/|$)|INTERNAL_ONLY|browser-profile|credentials|(^|/)\.\.') { throw 'Forbidden package path' }
    $psurePath = [System.IO.Path]::GetFullPath((Join-Path $psureReview $psureFile.path))
    if (-not $psurePath.StartsWith($psureReview+[System.IO.Path]::DirectorySeparatorChar,[System.StringComparison]::OrdinalIgnoreCase)) { throw 'Package path outside review directory' }
    if ((Get-FileHash -LiteralPath $psurePath -Algorithm SHA256).Hash.ToLowerInvariant() -ne $psureFile.sha256) { throw 'Manifest source hash mismatch' }
    $psureEntry = $psureArchive.CreateEntry('classification_concepts_v08_review/'+$psureFile.path,[System.IO.Compression.CompressionLevel]::Optimal)
    $psureEntryStream = $psureEntry.Open()
    $psureInput = [System.IO.File]::OpenRead($psurePath)
    try { $psureInput.CopyTo($psureEntryStream) } finally { $psureInput.Dispose(); $psureEntryStream.Dispose() }
  }
} finally { $psureArchive.Dispose(); $psureStream.Dispose() }
$psureReadStream = [System.IO.File]::OpenRead($psureZip)
$psureRead = [System.IO.Compression.ZipArchive]::new($psureReadStream,[System.IO.Compression.ZipArchiveMode]::Read)
$psureChecked = 0
try {
  if ($psureRead.Entries.Count -ne $psureFiles.Count) { throw 'Archive entry count mismatch' }
  foreach ($psureFile in $psureFiles) {
    $psureEntry = $psureRead.GetEntry('classification_concepts_v08_review/'+$psureFile.path)
    if ($null -eq $psureEntry) { throw 'Missing archive entry' }
    $psureEntryStream = $psureEntry.Open()
    $psureSHA = [System.Security.Cryptography.SHA256]::Create()
    try { $psureEntryHash = [System.BitConverter]::ToString($psureSHA.ComputeHash($psureEntryStream)).Replace('-','').ToLowerInvariant() } finally { $psureEntryStream.Dispose(); $psureSHA.Dispose() }
    if ($psureEntryHash -ne $psureFile.sha256) { throw 'Archive hash mismatch' }
    $psureChecked++
  }
} finally { $psureRead.Dispose(); $psureReadStream.Dispose() }
$psureAudit = [ordered]@{at=[DateTime]::UtcNow.ToString('o');status='PASS';zip=$psureZip;entries=$psureChecked;bytes=(Get-Item -LiteralPath $psureZip).Length;sha256=(Get-FileHash -LiteralPath $psureZip -Algorithm SHA256).Hash.ToLowerInvariant();allEntryHashesMatched=$true;excluded='Raw data/private, source rollback, real-name affiliation screenshots, browser profiles, credentials and .env'}
$psureAudit | ConvertTo-Json -Depth 5 | Set-Content -LiteralPath (Join-Path $psureRoot 'output\classification-v08-archive-verification.json') -Encoding utf8
$psureAudit | ConvertTo-Json -Depth 5
