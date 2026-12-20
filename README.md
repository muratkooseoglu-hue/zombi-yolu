# Son İnsan: Son Direniş

Yol boyunca koşan asker ordunu yönettiğin 3B zombi oyunu. Önüne çıkan kapıları vurarak ordunu büyütüyor ya da silahını güçlendiriyorsun; kalabalık zombi sürülerini, tuzakları ve bölüm sonlarındaki boss'ları geçmeye çalışıyorsun. Three.js ile yapıldı, Vite ile derleniyor.

- Oyna: https://muratkooseoglu-hue.github.io/zombi-yolu/

## Neler var?

- 12 bölüm ("Salgın"dan "Son Direniş"e) ve sonsuz mod
- Kapılar: asker ekleyen/çıkaran duvarlar, kilitli silahlar, asker karşılığı silah takası, yıkılabilir duvarlar, patlayan variller, testere geçitleri, gizemli kapılar
- Dört kahraman (Tüfekçi, Pompalıcı, Keskin Nişancı ve diğerleri), her birinin farklı atışı
- Altınla alınan kalıcı yükseltmeler, silah seviyeleri
- Zombi türleri: yürüyen, koşucu, iri (brute) ve isimli boss'lar
- İlerleme tarayıcıda saklanıyor (`localStorage`); ses ve titreşim ayarları da orada
- Telefonda sürükleyerek, bilgisayarda A / D veya ok tuşlarıyla oynanır; `Esc` duraklatır

## Geliştirme

```bash
npm install
npm run dev       # http://127.0.0.1:5173
npm run build     # dist/ klasörüne üretim çıktısı
npm run preview   # üretim çıktısını dene
```

`main` dalına her gönderimde GitHub Actions oyunu derleyip GitHub Pages'e koyuyor (`.github/workflows/deploy.yml`).

## Dosyalar

- `src/main.js` – giriş noktası, oyun döngüsü
- `src/core/` – `Game`, `Input`, `Audio`, `Save` (kayıt)
- `src/world/` – `Squad`, `Enemies`, `Boss`, `Gates`, `Hazards`, `Bullets`, `Effects`, `Road`
- `src/render/` – `Scene` (sahne ve ışık) ve `Models` (modeller)
- `src/ui/` – menü, HUD ve stiller
- `src/data/` – `levels`, `heroes`, `weapons`, `endless` verileri

## Lisans

MIT. Ayrıntılar için [LICENSE](./LICENSE) dosyasına bakabilirsin.
