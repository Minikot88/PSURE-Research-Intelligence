$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.IO.Compression.FileSystem
$projectRoot = [IO.Path]::GetFullPath((Split-Path $PSScriptRoot -Parent))
$packageRoot = [IO.Path]::GetFullPath((Join-Path $projectRoot 'output/population_v09_final_package'))
$archivePath = [IO.Path]::GetFullPath((Join-Path $projectRoot 'PSURE_v09_Final_Reconciliation_Review.zip'))
if (!$packageRoot.StartsWith($projectRoot+[IO.Path]::DirectorySeparatorChar) -or (Split-Path $archivePath -Parent) -ne $projectRoot) { throw 'Archive target outside workspace' }
$files = Get-Content -Raw -LiteralPath (Join-Path $projectRoot 'output/population-v09-final-package-files.json') | ConvertFrom-Json
if (Test-Path -LiteralPath $archivePath) { Remove-Item -LiteralPath $archivePath }
$zip = [IO.Compression.ZipFile]::Open($archivePath, [IO.Compression.ZipArchiveMode]::Create)
try {
  foreach ($relative in $files) {
    $sourcePath = [IO.Path]::GetFullPath((Join-Path $packageRoot $relative))
    if (!$sourcePath.StartsWith($packageRoot+[IO.Path]::DirectorySeparatorChar)) { throw 'Invalid allowlist path' }
    [IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip,$sourcePath,$relative,[IO.Compression.CompressionLevel]::Optimal) | Out-Null
  }
} finally { $zip.Dispose() }
$zip = [IO.Compression.ZipFile]::OpenRead($archivePath)
try {
  if ($zip.Entries.Count -ne $files.Count) { throw 'ZIP entry count mismatch' }
  $manifest = Get-Content -Raw -LiteralPath (Join-Path $packageRoot 'MANIFEST.json') | ConvertFrom-Json -AsHashtable
  foreach ($entry in $zip.Entries) {
    if ($entry.FullName -notin $files) { throw 'Unexpected ZIP entry' }
    if ($entry.FullName -eq 'MANIFEST.json') { continue }
    $stream = $entry.Open()
    try { $hasher=[Security.Cryptography.SHA256]::Create(); $actual=[Convert]::ToHexString($hasher.ComputeHash($stream)).ToLower();$hasher.Dispose() } finally { $stream.Dispose() }
    if ($actual -ne $manifest[$entry.FullName]) { throw "ZIP content hash mismatch: $($entry.FullName)" }
  }
  $result = @{at=[DateTime]::UtcNow.ToString('o');status='PASS';archive=$archivePath;entries=$zip.Entries.Count;manifestMatched=$manifest.Count;bytes=(Get-Item -LiteralPath $archivePath).Length;sha256=(Get-FileHash -LiteralPath $archivePath -Algorithm SHA256).Hash.ToLower();privacyEvidence='output/population_v09_final_reconciliation_review/evidence/package-validation.json';excluded='raw xlsx/corpus, private lookups, identity trace, person datasets, credentials, named screenshots'}
} finally { $zip.Dispose() }
$result | ConvertTo-Json -Depth 4 | Set-Content -LiteralPath (Join-Path $projectRoot 'output/population-v09-final-archive-verification.json') -Encoding utf8
$result | ConvertTo-Json -Depth 4

