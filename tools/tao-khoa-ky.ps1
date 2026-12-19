# Tạo khóa ký (upload key) cho bản phát hành CH Play. Chạy MỘT lần, rồi SAO LƯU 2 tệp:
#   android\upload-key.jks  và  android\keystore.properties
# Mất khóa này thì không cập nhật được app (phải nhờ Google đổi khóa tải lên).
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$jks = Join-Path $root 'android\upload-key.jks'
$props = Join-Path $root 'android\keystore.properties'
if (Test-Path $jks) { Write-Host "Đã có khóa: $jks  (không tạo lại)"; exit 0 }
$keytool = 'C:\Android\jdk21\bin\keytool.exe'
$p1 = Read-Host 'Đặt mật khẩu khóa (ít nhất 6 ký tự)' -AsSecureString
$p2 = Read-Host 'Nhập lại mật khẩu' -AsSecureString
$a = [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToBSTR($p1))
$b = [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToBSTR($p2))
if ($a -ne $b) { Write-Host 'Hai lần nhập không khớp.'; exit 1 }
if ($a.Length -lt 6) { Write-Host 'Mật khẩu quá ngắn.'; exit 1 }
& $keytool -genkeypair -keystore $jks -alias upload -keyalg RSA -keysize 2048 -validity 10000 `
  -storepass $a -keypass $a -dname 'CN=Nguyen Hai Duy, OU=duy.luma, O=LUMA Lab, C=VN'
if (-not (Test-Path $jks)) { Write-Host 'Tạo khóa thất bại.'; exit 1 }
"storeFile=upload-key.jks`nstorePassword=$a`nkeyAlias=upload`nkeyPassword=$a`n" | Out-File -Encoding ascii $props
Write-Host ''
Write-Host "Xong. Hãy sao lưu 2 tệp này ra USB/Drive riêng và ghi nhớ mật khẩu:"
Write-Host "  $jks"
Write-Host "  $props"
