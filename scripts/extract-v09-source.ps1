$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression.FileSystem
$projectRoot = Split-Path $PSScriptRoot -Parent
$target = Join-Path $projectRoot 'private/source_extracted_v09'
New-Item -ItemType Directory -Path $target -Force | Out-Null
function Read-ZipText($zip, $entry) {
  $item = $zip.GetEntry($entry)
  if (!$item) { return $null }
  $reader = [System.IO.StreamReader]::new($item.Open())
  try { return $reader.ReadToEnd() } finally { $reader.Dispose() }
}
foreach ($file in Get-ChildItem -LiteralPath (Join-Path $projectRoot 'private/source') -Filter '*.xlsx') {
  $zip = [System.IO.Compression.ZipFile]::OpenRead($file.FullName)
  try {
    [xml]$shared = Read-ZipText $zip 'xl/sharedStrings.xml'
    $strings = @(); if ($shared) { $strings = @($shared.sst.si | ForEach-Object { $_.InnerText }) }
    [xml]$book = Read-ZipText $zip 'xl/workbook.xml'
    [xml]$rels = Read-ZipText $zip 'xl/_rels/workbook.xml.rels'
    $sheets = @()
    foreach ($sheet in $book.workbook.sheets.sheet) {
      $rid = $sheet.GetAttribute('id','http://schemas.openxmlformats.org/officeDocument/2006/relationships')
      $rel = @($rels.Relationships.Relationship | Where-Object { $_.Id -eq $rid })[0]
      $entry = if ($rel.Target.StartsWith('/')) { $rel.Target.TrimStart('/') } else { 'xl/' + $rel.Target }
      [xml]$xml = Read-ZipText $zip $entry
      $rows = @($xml.worksheet.sheetData.row | ForEach-Object {
        $cells = @($_.c | ForEach-Object {
          $value = if ($_.t -eq 's') { $strings[[int]$_.v] } elseif ($_.t -eq 'inlineStr') { $_.is.InnerText } else { [string]$_.v }
          @{ ref=[string]$_.r; type=[string]$_.t; style=[string]$_.s; value=[string]$value }
        })
        @{ number=[int]$_.r; cells=$cells }
      })
      $sheets += @{name=[string]$sheet.name;rows=$rows}
      [pscustomobject]@{ File=$file.Name;Sheet=$sheet.name;Rows=$rows.Count;Headers=($rows[0].cells.value -join ',') } | ConvertTo-Json -Compress
    }
    $result = @{file=$file.Name;sha256=(Get-FileHash -LiteralPath $file.FullName -Algorithm SHA256).Hash.ToLower();date1904=[string]$book.workbook.workbookPr.date1904;styles=(Read-ZipText $zip 'xl/styles.xml');sheets=$sheets}
    $result | ConvertTo-Json -Depth 12 -Compress | Set-Content -LiteralPath (Join-Path $target ($file.BaseName+'.json')) -Encoding utf8
  } finally { $zip.Dispose() }
}
