<?php
date_default_timezone_set('Europe/Istanbul');

// Sayfa doğrudan açılırsa (POST değilse) forma geri gönder
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: index.html#iletisim');
    exit;
}

// POST verisini alır, boşlukları kırpar, HTML karakterlerini zararsız hale getirir
function temizle($ad)
{
    $deger = $_POST[$ad] ?? '';
    if (!is_string($deger)) {
        return '';
    }
    // Satır sonlarını sil: kayıt dosyasına sahte satır eklenemesin
    $deger = str_replace(["\r", "\n"], ' ', $deger);
    return htmlspecialchars(trim($deger), ENT_QUOTES, 'UTF-8');
}

$adsoyad = temizle('adsoyad');
$telefon = temizle('telefon');
$eposta  = temizle('eposta');
$hedef   = temizle('hedef');
$seviye  = temizle('seviye');

// JavaScript kapatılabileceği için kontrolü sunucuda da yapıyoruz
$hatalar = [];
if (strlen($adsoyad) < 3) {
    $hatalar[] = 'Ad soyad en az 3 karakter olmalıdır.';
}
if (!preg_match('/^\d{10,13}$/', preg_replace('/[\s()+-]/', '', $telefon))) {
    $hatalar[] = 'Geçerli bir telefon numarası giriniz.';
}
if (!filter_var($eposta, FILTER_VALIDATE_EMAIL)) {
    $hatalar[] = 'Geçerli bir e-posta adresi giriniz.';
}
if ($hedef === '' || $seviye === '') {
    $hatalar[] = 'Hedef ve antrenman düzeni seçilmelidir.';
}

// Hata yoksa kayitlar.txt dosyasının sonuna bir satır ekle
if (empty($hatalar)) {
    $satir = implode(' | ', [date('d.m.Y H:i'), $adsoyad, $telefon, $eposta, $hedef, $seviye]) . PHP_EOL;
    file_put_contents('kayitlar.txt', $satir, FILE_APPEND | LOCK_EX);
}
?>
<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Başvuru Sonucu | FitAxis</title>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Vollkorn:wght@400;600;700&family=IBM+Plex+Sans+Condensed:wght@400;600&display=swap">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header class="ust-menu">
    <a class="logo" href="index.html"><img src="assets/logo.png" alt="FitAxis logosu"></a>
    <span class="marka">FitAxis</span>
  </header>

  <main class="onay">
    <?php if (empty($hatalar)): ?>
      <h1>Başvurunuz alındı</h1>
      <p>Teşekkürler <?= $adsoyad ?>. Gönderdiğiniz bilgiler:</p>
      <dl>
        <div><dt>Ad Soyad</dt><dd><?= $adsoyad ?></dd></div>
        <div><dt>Telefon</dt><dd><?= $telefon ?></dd></div>
        <div><dt>E-posta</dt><dd><?= $eposta ?></dd></div>
        <div><dt>Hedef</dt><dd><?= $hedef ?></dd></div>
        <div><dt>Antrenman Düzeni</dt><dd><?= $seviye ?></dd></div>
      </dl>
      <a class="buton" href="index.html">Anasayfaya Dön</a>
    <?php else: ?>
      <h1>Başvuru gönderilemedi</h1>
      <p>Lütfen aşağıdaki bilgileri düzeltin:</p>
      <ul>
        <?php foreach ($hatalar as $hata): ?>
          <li><?= $hata ?></li>
        <?php endforeach; ?>
      </ul>
      <a class="buton" href="index.html#iletisim">Forma Dön</a>
    <?php endif; ?>
  </main>
</body>
</html>
