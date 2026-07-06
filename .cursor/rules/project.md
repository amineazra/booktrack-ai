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
