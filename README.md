# Tendangan Khayla Alyssa

App kira tendangan baby (10 gerakan dalam 12 jam dari masa mula kira). Rekod disimpan dalam phone Mommy, backup ke Google Sheet, dan Daddy boleh pantau dari phone sendiri.

## 1. Google Sheet (backup + Daddy pantau)

1. Buat Google Sheet baru, nama contoh: `Rekod Tendangan Khayla`.
2. Extensions > Apps Script. Padam kod asal, tampal isi `Code.gs`.
3. Tukar `FAMILY_CODE` kepada kod rahsia korang (contoh: `khayla2027`).
4. Deploy > New deployment > jenis **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Benarkan akses bila diminta, salin link yang hujungnya `/exec`.

## 2. GitHub Pages

1. Buat repo baru (contoh `khayla-kicks`), upload semua fail dalam folder ini kecuali `Code.gs` dan `README.md` (boleh upload juga, tak apa).
2. Settings > Pages > Branch `main`, folder `/root` > Save.
3. Link app: `https://KhairilNasir.github.io/khayla-kicks/`

> Nota: repo public bermakna gambar `photo.jpg` boleh dilihat sesiapa yang ada link. Rekod tendangan tak masuk repo, cuma dalam phone dan Google Sheet korang.

## 3. Phone Mommy

1. Buka link dalam Safari (iPhone) atau Chrome (Android).
2. Pasang ke home screen: Share > Add to Home Screen (iPhone), atau ⋮ > Install app (Android).
3. Buka dari ikon home screen, pilih **Mommy (rekod)**.
4. Tetapan & backup: tampal link `/exec` dan kod keluarga > Simpan & sambung.

## 4. Phone Daddy

Sama macam Mommy, tapi pilih **Daddy (pantau)**. Data dikemas kini setiap 30 saat bila app dibuka.

## Untuk Dr

- **Muat turun untuk Dr (CSV)**: fail boleh buka dalam Excel / Google Sheets.
- **Salin ringkasan / Kongsi**: hantar terus melalui WhatsApp.
- Atau buka terus Google Sheet tab `Rekod`.

## Kalau phone hilang / tukar phone

Pasang semula app, masukkan link dan kod yang sama, rekod lama akan ditarik balik dari Google Sheet.
