# Project memory

## Product intent & audience

- Türkçe, mobil uyumlu, kurumsal bir filarmoni orkestrası web sitesi demosu (Vite + React).
- Referans olarak CSO (cso.ktb.gov.tr) yerleşimi ve ciddiyeti; birebir kopya değil.
- Hedef kitle: klasik müzik dinleyicileri, bilet alanlar, kurumsal paydaşlar.
- Kimlik yer tutucular: orkestra adı `[Orkestra Adı]`, şef `[Adın Soyadın]`, sezon başlığı "2026–2027 Konser Sezonu" — gerçek isimler verildiğinde güncellenmeli.
- Tek sayfalık demo; eksik verilerde gerçekçi klasik repertuvar (Beethoven, Rahmaninov, Mozart, Haydn, Strauss, Dvořák, Mahler) kullanılır, kullanıcıya soru sorulmaz.

## Brand personality & voice

- Resmi, kurumsal, klasik ve ciddiyetli ton; Türkçe içerik.
- Prestijli konser salonu kültürünü yansıtan vakur dil.

## Visual design & UX direction

- Palet: koyu antrasit/siyah zemin `#0E0E10`, sıcak krem/beyaz metin `#F5F2EB`, mat altın vurgu `#C8A45D`.
- Tipografi: serif (klasik tırnaklı) başlıklar, sade sans-serif gövde.
- Yapı: üst menüde logo/orkestra adı + 5 sekme (Konser Sezonu, Kurumsal, Medya, Duyurular, İletişim); tam genişlik hero (sahne görseli, açılış konseri, tarih-saat-salon, "Programı İncele" / "Bilet Bilgi" butonları).
- Hero arka plan görseli kullanıcı tarafından sağlanan siyah-beyaz orkestra fotoğrafıyla değiştirildi (proje içi görsel dosyasından yükleniyor); mobil ve masaüstünde tam ekran kırpma düzeni korunuyor. Kullanıcı gerçek görsel değişikliklerini bu yolla yapmayı tercih ediyor.
- Konser Sezonu: 6 konser kartı, ay ve salona göre filtreleme; kart detay penceresinde program, şef, solist ve kategori bazlı bilet fiyatları (1.–3. Kategori, Öğrenci).
- Kurumsal: tarihçe, şef biyografisi, enstrüman grubu sekmeleri (Yaylılar, Tahta, Bakır, Vurmalı), sezon kitapçığı indirme/önizleme.
- Medya: tıklayınca büyüyen (lightbox) fotoğraf/video galerisi. Duyurular: 3 örnek. İletişim: çalışan form, gönderim sonrası onay mesajı.
- Lucide ikonlar, `@/` modül importları (bkz. `.bolt/prompt`).

## Decisions, constraints & rationale

- Demo verileri veritabanında tutuluyor; iletişim formu mesajları kalıcı olarak kaydediliyor.
- Örnek bilet fiyatları statik/yapılandırılmış; gerçek ödeme entegrasyonu yok.
- Kullanıcı isteği üzerine soru sorulmadan çalışan demo üretildi; derleme ve tip kontrolü doğrulandı.

## Open questions & assumptions

- Gerçek orkestra ve şef adları bekleniyor (yer tutucu kullanılıyor).
- Gerçek logolar ve sezon kitapçığı dosyası yerine örnek/varsayılan içerik kullanıldı; hero görseli artık kullanıcı fotoğrafı.
- Gerçek bilet fiyatları, konser salonları ve duyurular demo amaçlı kurgulandı.