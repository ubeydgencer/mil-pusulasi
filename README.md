# Mil Pusulası

Miles&Smiles üyeleri için bağımsız, açık kaynak mil ve statü planlayıcısı. THY'nin renklerinden esinlenen mobil uyumlu arayüz; Türkçe ve İngilizce. MIT lisanslı kod, derleme ve üçüncü taraf çalışma zamanı bağımlılığı gerektirmez.

## Çalıştırma

Node.js 22 veya üstü:

```sh
git clone https://github.com/ubeydgencer/mil-pusulasi.git
cd mil-pusulasi
npm run dev
```

[Yerel uygulama](http://127.0.0.1:4173). Başka port için `PORT=4180 npm run dev`. Kurulum veya `npm install` gerekmez. `dist/` herhangi bir statik HTTPS sunucusunda doğrudan yayımlanabilir; göreli adresler alt dizin dağıtımını destekler. Dosyayı `file://` ile açmak yerine bir HTTP sunucusu kullanın.

## Özellikler (v1.1)

- **Millerimle keşfet:** Türkiye çıkışlı tek segment için 12 THY ödül bölgesi, promosyon/standart Economy ve Business, ülke araması ve bakiye filtresi.
- **Mil mi, nakit mi?:** Aynı yolculuk için nakit fiyatı, ödül biletin nakit ücretlerini ve kullanılan mili karşılaştırma. TRY/EUR/USD/GBP desteklenir; kur dönüşümü yapılmaz.
- **Mil kazanımı:** THY, Lufthansa ve United tarafından işletilen uçuşlarda rezervasyon sınıfı ve IATA mesafesine göre tahmin. THY için iç hat sabit tutarları, dış hat minimumları ve Business statü oranları; Lufthansa için kendi minimumları; United için yayımlanan mesafe oranları uygulanır. Mil kazandırmayan partner sınıfları açıkça gösterilir.
- **Statü planı:** İşlenmiş ve planlanan kayıtlar; son 12 ayda yükseltme; üyelik dönemi boyunca ilk yıl veya tüm iki yıl koruma; Elite için Türkiye/yurt dışı ikamet; Classic Plus uygun uçuş sayısı alternatifi. Gelecek tarih projeksiyonunda eski kayıtlar pencereden düşer.
- **Yolculuk hedefim:** Yetişkin/çocuk sayısı, kabin, yön ve ödül türüne göre ihtiyaç ve kalan bakiye.

Kazanım ekranındaki varsayılan hesap resmi **Elite / IST–LAX / K sınıfı / 6.855 TPM → 10.968 mil** örneğidir. Diğer başlangıç bakiyeleri ve fiyatlar örnek olarak etiketlenir. Statü kayıtları başlangıçta boştur.

## Hesaplama kapsamı

Ödül tutarı, seçilen tarihte koltuk bulunduğu veya bölgedeki her ülkeye direkt hat olduğu anlamına gelmez. Vergi/harçlar ayrı kontrol edilir. Aktarmalı THY yolculuklarda segmentler ayrı hesaplanır; keşif ekranı Türkiye ile bölge arasındaki bir segmenti kapsar. Gidiş–dönüş hedefi aynı ödül türünde iki tek segment varsayar. Bebek fiyatlaması kapsam dışıdır.

Mil/nakit ölçüsü `(nakit bilet toplamı - ödül bilet nakit ödemesi) / kullanılan mil`dir. Millerin sabit piyasa değeri veya otomatik satın alma tavsiyesi değildir. Bagaj ve değişiklik koşulları ile nakit bilet kazanımı kullanıcı tarafından değerlendirilir.

Mil kazanımı için biletin tek harfli **rezervasyon sınıfı** gereklidir; kabin veya EcoFly gibi paket adı yeterli değildir. Dış hat mesafesi kullanıcı tarafından girilen IATA TPM olmalıdır. Harita/büyük çember mesafesi TPM kabul edilmez. Kesirli kazanım tahminleri aşağı yuvarlanır; resmi yuvarlama kuralı doğrulanmadığı için hesaba işlenen tutar esas alınır. Business statü bonusu tablodaki oranlarda zaten bulunur, tekrar çarpılmaz. Kampanya bonusları dahil değildir.

Ortak uçuşlarda gerçek **işleten havayolu** ve onun rezervasyon sınıfı seçilir. Partnerler THY iç hat sabit tutarlarını veya Business statü bonusunu kullanmaz. United tablosunda minimum tutar belirtilmediğinden tahmin yalnız yayımlanan mesafe oranıdır; `minimumMiles: null`, minimumun yayımlanmadığı anlamına gelir. United Express veya farklı bölgesel işletenler UA/LH olarak otomatik değerlendirilmez. Partnerin bazı uçuşları ayrıca kapsam dışında olabilir. Partner charter ve Cash&Miles kazanımı bu sürümde hesaplanmaz.

Partner uçuşları planlanırken tahmini statü mili eklenir; Classic Plus'ın uygun uçuş sayısı alternatifi otomatik artırılmaz. Hesabınızda doğrulanan uygun uçuş sayısını daha sonra manuel kaydedin; yalnız sayıyı düzeltirken statü milini tekrar eklememek için mil tutarını 0 girin. Havayolu değişince rezervasyon sınıfı yeniden seçilir ve plan eklemek için hesaplama yenilenir. Mevcut tarayıcı kayıtları korunur.

Statü için kullanıcı, hesabındaki statü dönem başlangıcını, ilk yıl sonunu ve mevcut bitişini girer. İlk yıl tutarı son gününden sonra sabit kalır; iki yıl hesabı her iki yılın tamamını içerir. Kayan yükseltme penceresi `(hesap tarihi - 12 takvim ayı, hesap tarihi]` olarak uygulanır. Kesin sınır günleri ve geriye dönük işlemler hesap toplamıyla doğrulanmalıdır. 29 Şubat için düşme tarihi, bu pencere kuralına göre takip eden yılda 1 Marttır.

Mevcut statü, düşük kayan toplam nedeniyle otomatik düşürülmez. Tahmini eşik sağlanması, statünün THY tarafından verildiği anlamına gelmez. İşlenmiş tutarlar kullanıcı beyanıdır; uygun uçuş sayısını hesapta görünen değerle girin. Normal bonus/kart milleri statü değildir.

## Çok etaplı kazanım

Mil kazanımı ekranında **Çok etaplı yolculuk** seçeneğiyle en fazla 12 etap eklenebilir. Her etapta uçuş adı, tarihi, gerçek işleten, rezervasyon sınıfı ve bilet türü ayrıdır. Gereken etapta biletin IATA TPM mesafesini girin; uygulama haritadan mesafe üretmez. İşleten değişirse sınıf ve mesafe yeniden girilir.

**Etapları hesapla** her uçuşu kendi tablosuyla hesaplar. Etap başına yuvarlanan tutarlar bir kez toplanır; Statü Mili ve harcanabilir mil aynı kazanımın ayrı sayaçlarıdır. Ödül, charter veya kazanım dışı etaplar sıfır gösterilir. Sıfır kazanımlı etaplar statü planına aktarılmaz. Pozitif etaplar kendi tarihleriyle planlanır; partnerler uygun uçuş sayısını artırmaz. Projeksiyon seçtiğiniz tarihe kadar olan kayıtları içerir.

Taslak yalnız tarayıcıda saklanır. Her değişiklikten sonra yeniden hesaplama gerekir. Aktarım tamamlanınca taslak temizlenir; mevcut tek uçuş ve statü kayıtları korunur.

## Kaynaklar ve güncelleme

Hesaplama verisi tarihi: **9 Ekim 2026**. İlk sürümlü tablo alanı incelemesi: **30 Ekim 2026** (7 kaynak, 198 alan; fark yok). Güncel tarih arayüzde kayıt üzerinden hesaplanır.

[İnceleme yöntemi, kapsamı ve komutu](docs/reviews/README.md), [tarihli gözlemler](docs/reviews/2026-10-30-observations.json) ve [karşılaştırma raporu](docs/reviews/2026-10-30-report.json) depoda tutulur. Eksik/okunamayan kaynak başarılı sayılmaz; uygulama hesaplama verisini otomatik değiştirmez.

- [THY ödül bilet tablosu](https://www.turkishairlines.com/tr-tr/miles-and-smiles/mil-harcama/ucusta-mil-harcama/odul-bilet/)
- [THY uçuş mil kazanımı](https://www.turkishairlines.com/en-int/miles-and-smiles/program-partners/airlines/turkish-airlines/)
- [Lufthansa mil kazanımı](https://www.turkishairlines.com/tr-tr/miles-and-smiles/program-ortaklari/havayolu/lufthansa/)
- [United mil kazanımı](https://www.turkishairlines.com/en-int/miles-and-smiles/program-partners/airlines/united-airlines/)
- [Miles&Smiles statü kuralları](https://www.turkishairlines.com/tr-tr/miles-and-smiles/uyelik-statuleri/)

`dist/data/` içindeki JSON dosyaları kaynak adresi ve doğrulama tarihini taşır. Otomatik veri güncellemesi yoktur. MIT lisansı uygulama koduna aittir; THY markaları ve kaynak içeriklerinin hakları ilgili sahiplerine aittir. Yeni veri değişikliklerini resmi kaynak bağlantısı ve hesaplama örneğiyle gönderin.

## Gizlilik ve erişim

THY şifresi, üyelik numarası veya PNR istenmez. Bakiye, kayıtlar ve hedefler cihazın `localStorage` alanında saklanır; sunucuya iletilmez. Tarayıcı verileri silinirse kayıtlar kaybolur. Cihazlar arasında senkronizasyon yoktur. Uygulamanın kendi kullanıcı hesabı, takip/analitik servisi ve dış font isteği yoktur. Dağıtıldığı barındırma hizmeti ayrıca erişim politikası uygulayabilir.

Canlı ödül koltuğu, THY hesap bakiyesi ve otomatik mil işleme doğrulanmış entegrasyonlar değildir. İlk sürüm THY hesaplarıyla bağlantı kurmaz. [Resmi geliştirici portalı](https://developer.apim.turkishairlines.com/) bağlantıları gelecekte ayrı modüller olarak eklenebilir.

## Kontrol ve test

```sh
npm ci
npm run check
npm test
```

[GitHub Actions](https://github.com/ubeydgencer/mil-pusulasi/actions/workflows/ci.yml) bu komutları pull request açıldığında veya güncellendiğinde ve `main` dalına değişiklik geldiğinde Node.js 24 ile çalıştırır. `npm test`, geçerli statü kayıtlarının hatalı ayarlarla açılıp yeniden kaydedildiğinde korunduğunu doğrulayan entegrasyon testini içerir.

15 anlamlı hesaplama senaryosu: resmi THY örneği, Lufthansa minimumları ve sıfır kazanım sınıfları, United oranları, partner statü bonusunun eklenmemesi, uygun uçuş sayısının otomatik varsayılmaması, kişi/yön çarpımı, kayan ileri dönem, koruma dönemleri, ikamet farkı ve artık yıl sınırı.

`dist/lib/miles.js` bağımsız hesaplama motorudur. Tarayıcı arayüzü `dist/app.js` ve `dist/styles.css` içindedir. Destekleyen tarayıcılarda iki WebMCP aracı aynı görünen hesaplayıcılara veri girer; rezervasyon veya hesap işlemi yapmaz.

## Katkı

[Katkı rehberi](CONTRIBUTING.md). Sonraki kapsam: diğer program ortaklarının kazanım tabloları, partnerlerin **ayrı** ödül tabloları, hesap verisi içe/dışa aktarma ve doğrulanmış API entegrasyonları. Bu özellikler mevcut sürümde etkin değildir.
