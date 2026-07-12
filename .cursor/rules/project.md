Bu proje mahremiyet odaklı kitap takip ve AI kitap öneri mobil uygulamasıdır.

Stack:
- Expo + React Native
- TypeScript
- Expo Router
- Supabase Auth + PostgreSQL + RLS
- Supabase Edge Functions
- Open Library API

MVP:
- Email/password auth
- Home, Library, Stats, Discover, Profile tabları
- Kitap arama
- Kitabı kütüphaneye ekleme
- Status: want_to_read, reading, finished, dnf
- Sayfa ilerleme güncelleme
- Timer/manual reading session
- Temel istatistikler
- AI öneri ekranı

MVP dışı:
- Sosyal feed
- Takipçi
- Yorum
- Mesajlaşma
- Public profil
- Kitap kulübü

Teknik kurallar:
- service_role key client içinde asla kullanılmayacak.
- Kullanıcı verisi RLS ile korunacak.
- Tek books tablosu yapılmayacak; works ve editions ayrımı korunacak.
- reading_sessions olmadan istatistik hesaplanmayacak.
- AI client içinde çağrılmayacak, Edge Function üzerinden çağrılacak.
- AI aday kitap listesi dışından kitap uydurmayacak.
- TypeScript strict uyumlu kod yazılacak.
- Business logic component içine gömülmeyecek.
- Supabase query'leri service dosyalarında tutulacak.
- Tarih ve süre hesapları src/lib/dates.ts içinde tutulacak.

Dil desteği:
- Uygulama Türkçe ve İngilizce desteklemelidir.
- Kullanıcıya görünen hiçbir metin hardcoded yazılmamalıdır.
- Tüm UI metinleri src/i18n/locales/tr.json ve en.json üzerinden gelmelidir.
- Componentlerde useTranslation kullanılmalıdır.
- Database enum değerleri İngilizce kalmalıdır: want_to_read, reading, finished, dnf.
- Enum değerlerinin kullanıcıya görünen karşılığı i18n üzerinden çevrilmelidir.
- Kitap başlığı, yazar adı ve harici metadata çevrilmeye çalışılmamalıdır.
- AI cevap dili ileride seçili uygulama diline göre ayarlanacaktır.

Tasarım:
- Figma prototipi görsel referans kabul edilecektir.
- Pixel-perfect zorunlu değil ama renk, spacing, kart yapısı, tab yapısı ve genel his Figma’ya yakın olmalıdır.
- Ortak tasarım değerleri src/lib/theme.ts içinde tutulmalıdır.
- Reusable component sistemi bozulmamalıdır.
Figma Make kodu sadece referans olarak kullanılacaktır.
docs/figma-make içindeki kodlar doğrudan src içine kopyalanmayacaktır.
Web componentleri React Native componentlerine dönüştürülecektir.
className, CSS, Tailwind, div, button, input kullanılmayacaktır.
Tüm kullanıcıya görünen metinler i18n üzerinden gelecektir.
