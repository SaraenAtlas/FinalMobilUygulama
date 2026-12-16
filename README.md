# Kahraman Takım Kurucu

DOT311 Mobil Uygulama Geliştirme I dersi final projesi. Oyuncunun karakterleri inceleyip kendi takımını kurabildiği bir mobil uygulama.

- **Ad Soyad:** Öykü EFE
- **Öğrenci No:** .........261
- **Figma:** [eklenecek]

## Kişisel Kural

Öğrenci numaramın son hanesine göre:

- **Son hane:** 1
- **Kapasite:** 3
- **Ağırlıklı stat:** Power

Takım puanı = takımın dört stat toplamı + ağırlıklı statın toplamı

Bu değerler `src/sabitler/takimKurali.js` dosyasında tutulur.

## Kullanılan Teknolojiler

- React Native ve Expo
- React Navigation (Stack ve Tab)

## Klasör Yapısı

```text
App.js           Ana Stack: Karşılama ve Sekmeler
src/
  ekranlar/      Uygulamanın ekranları
  gezinme/       Tab ve Karakterler Stack'i
  sabitler/      Renkler, API adresi, takım kuralı
```

## Çalıştırma

```bash
npm install
npx expo start
```

## Yapay Zekâdan Yararlanılan Kısımlar

Projede Claude'dan yararlanıldı.

- **1. gün:** Kurulum ve Git adımları, klasör yapısı, sabitler ve gezinme iskeletinin kodu Claude'un önerisiyle yazıldı.
