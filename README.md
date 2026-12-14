# 34-MAKTAB | Smart Campus OS (Enterprise ERP & LMS)

34-sonli Umumiy O'rta Ta'lim Maktabi uchun yaratilgan eng zamonaviy, ko'p funksiyali va real vaqt rejimida ishlovchi maktab boshqaruv tizimi.

## Asosiy Imkoniyatlar:
1. **Kirish va Avtomatik Ro'yxatdan O'tish:**
   - **Direktor:** Login `MAKTAB-34`, Parol `MAKTAB-34_ffkc`
   - **O'quvchi:** Ism, familiya, sinf (1-A dan 11-G gacha) va telefon raqam kiritilganda avtomatik unikal login (`34M-XXXX`), maxfiy parol va QR-kodli raqamli **O'quvchi ID Kartasi** yaratiladi.
   - **Yashirin Super-Admin (`Ctrl + S`):** Klaviaturada `Ctrl + S` bosilganda yoki telefonda maktab gerbiga 5 marta ketma-ket bosilganda tizimni to'liq boshqaruvchi Root Admin paneli ochiladi.
2. **Direktor Boshqaruv Markazi:**
   - Real vaqtda davomat, o'zlashtirish va fanlar kesimidagi interaktiv diagrammalar.
   - Kunlik avtomatik hisobot va istalgan sinfni yoki butun maktabni **Excel (.csv)** formatida yuklab olish.
   - O'qituvchilarni qo'shish (login/parol generatsiya qilish), sinflar kesimida dars jadvallarini (matn, rasm yoki PDF) yuklash.
   - Maktab e'lonlari, olimpiadalar va tadbirlar taqvimi, ota-onalar murojaatlari va xabarlari.
3. **O'qituvchi Kabineti:**
   - Elektron jurnal: 2–5 baholash, izoh yozish va "Keldi / Sababli / Sababsiz" davomat belgilash.
   - Onlayn nazorat ishi va test konstruktori (vaqt limiti va avtomatik natija hisoblash bilan).
   - Uy vazifalari berish va tekshirish.
   - Ustozlar ommaviy real-vaqt chati.
   - **AI Metodist Yordamchi:** Bugungi dars jadvalini tekshirib beradi, metodik yordam beradi va savollarga javob qaytaradi.
4. **O'quvchi Kabineti:**
   - Raqamli QR-kodli ID karta va shaxsiy profil.
   - Elektron kundalik (barcha fanlardan baholar va o'rtacha ball).
   - Butun 34-MAKTAB bo'yicha jonli reyting jadvali (Top o'quvchilar va sinflar).
   - Sinfga biriktirilgan dars jadvali, uy vazifalari va taymerli onlayn nazorat ishlari.
   - Elektron kutubxona va maktab yangiliklari.
5. **Dizayn va Texnologiyalar:**
   - **Kun / Tun (Oq / Qora)** rejimlari.
   - **3 Tilli Interfeys:** O'zbekcha (`UZ`), Русский (`RU`), English (`EN`).
   - Toshkent ob-havosi va real vaqt soati.
   - Vercelga to'g'ridan-to'g'ri joylash uchun tayyor (`index.html` + `vercel.json`).

## Vercelga joylash tartibi:
1. Ushbu ZIP arxivni oching.
2. GitHubga yuklang yoki `vercel deploy` buyrug'i orqali to'g'ridan-to'g'ri Vercelga joylang.
3. Barcha ma'lumotlar avtomatik saqlanadi va real vaqtda sinxronlanadi.
