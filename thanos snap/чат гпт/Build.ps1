$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$cache = Join-Path $PSScriptRoot '.cache'
[void][IO.Directory]::CreateDirectory($cache)

function Get-VerifiedAsset($Name, $Url, $Hash) {
    $file = Join-Path $cache $Name
    if ([IO.File]::Exists($file) -and (Get-FileHash -LiteralPath $file).Hash -eq $Hash) {
        Write-Host "Verified $Name"
        return $file
    }
    $temp = "$file.$PID.tmp"
    try {
        Write-Host "Downloading $Name ..."
        Invoke-WebRequest -UseBasicParsing -Uri $Url -OutFile $temp -TimeoutSec 180
        if ((Get-FileHash -LiteralPath $temp).Hash -ne $Hash) { throw "SHA-256 mismatch for $Name" }
        Move-Item -LiteralPath $temp -Destination $file -Force
    } finally {
        if ([IO.File]::Exists($temp)) { [IO.File]::Delete($temp) }
    }
    return $file
}
$model = Get-VerifiedAsset 'selfie.tflite' 'https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_multiclass_256x256/float32/1/selfie_multiclass_256x256.tflite' 'C6748B1253A99067EF71F7E26CA71096CD449BAEFA8F101900EA23016507E0E0'
$vision = Get-VerifiedAsset 'vision.tgz' 'https://registry.npmjs.org/@mediapipe/tasks-vision/-/tasks-vision-0.10.22-rc.20250304.tgz' '22394F64B4AD92D1E97A586EA08002D73735A390B726AF40BEAC9BB3B0CC6563'
$mux = Get-VerifiedAsset 'mux.tgz' 'https://registry.npmjs.org/mp4-muxer/-/mp4-muxer-5.2.2.tgz' '5F6C7BAE9AD005B32F7FAB99268326FE767D7DA23E0BB03798C9139861317162'
Write-Host 'Building AshStudio.html ...'
$tar = "$env:SystemRoot\System32\tar.exe"
& $tar -xf $vision -C $cache package/vision_bundle.mjs package/wasm/vision_wasm_internal.js package/wasm/vision_wasm_internal.wasm
if ($LASTEXITCODE) { throw 'Cannot extract MediaPipe' }
& $tar -xf $mux -C $cache package/build/mp4-muxer.js
if ($LASTEXITCODE) { throw 'Cannot extract mp4-muxer' }

$files = [ordered]@{
    '@@Thunderwav@@' = "$PSScriptRoot\audio\Thunder.wav"
    '@@Thunderaac@@' = "$PSScriptRoot\audio\Thunder.aac"
    '@@Crystalwav@@' = "$PSScriptRoot\audio\Crystal.wav"
    '@@Crystalaac@@' = "$PSScriptRoot\audio\Crystal.aac"
    'BUNDLE64' = "$cache\package\vision_bundle.mjs"
    'LOADER64' = "$cache\package\wasm\vision_wasm_internal.js"
    'WASM64' = "$cache\package\wasm\vision_wasm_internal.wasm"
    'MODEL64' = $model
}
$html = [IO.File]::ReadAllText("$PSScriptRoot\studio.template.html")
$html = $html.Replace('@@MUX@@', [IO.File]::ReadAllText("$cache\package\build\mp4-muxer.js"))
foreach ($key in $files.Keys) {
    if (!$html.Contains($key)) { throw "Missing template marker $key" }
    $html = $html.Replace($key, [Convert]::ToBase64String([IO.File]::ReadAllBytes($files[$key])))
}
$out = "$PSScriptRoot\AshStudio.html"
[IO.File]::WriteAllText("$out.$PID.tmp", $html, [Text.UTF8Encoding]::new($false))
Move-Item -LiteralPath "$out.$PID.tmp" -Destination $out -Force
Write-Host 'Ready.'
