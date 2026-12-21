# FitAxis

Spor ve beslenme rehberi sunan, tek sayfalık duyarlı (responsive) web sitesi. İzmir Konak Meslek Yüksekokulu Bilgisayar Programcılığı Programı, Web Tasarımı dersi projesidir.

- **Canlı site:** https://alihaydarergun35.github.io/FitAxis/
- **Figma tasarımı:** https://www.figma.com/design/HPzg5roglfowIscKIafLFK/Untitled--Copy-?node-id=0-1
- **Hazırlayan:** Ali Haydar Ergun

## Ekran görüntüleri

| Masaüstü | Mobil |
| --- | --- |
| ![Masaüstü görünüm](screenshots/masaustu.png) | ![Mobil görünüm](screenshots/mobil.png) |

## Kullanılan teknolojiler

- **Figma:** masaüstü ve mobil wireframe
- **HTML5:** semantik sayfa yapısı
- **CSS3:** Flexbox, Grid ve Media Queries (hazır şablon veya Bootstrap kullanılmadı)
- **JavaScript:** DOM işlemleri ve form doğrulama
- **PHP:** form verisini işleme
- **Git / GitHub:** versiyon kontrolü

## Özellikler

- Kategoriye göre kart filtreleme
- Detay penceresi (modal)
- SSS akordeonu
- Mobil açılır menü
- Sayfa yenilenmeden hata gösteren form doğrulama
- `islem.php` ile sunucu tarafı kontrol, kayıt ve onay sayfası

## Renkler ve yazı tipleri

- Ana renk `#071633`, ikincil renk `#c47833`, zemin `#e4e4e4`
- Google Fonts: Vollkorn, IBM Plex Sans Condensed

## Çalıştırma

PHP gerektirir. Proje klasöründe:

```
php -S localhost:8000
```

Ardından `http://localhost:8000` adresini açın. XAMPP kullanıyorsanız klasörü `htdocs` içine kopyalayın.

Başvurular `kayitlar.txt` dosyasına yazılır. Kişisel veri içerdiği için bu dosya `.gitignore` ile depodan, `.htaccess` ile dış erişimden korunur.
