


// //SADECE RAKAMDAN OLUŞAN PİN KONTROLÜ 
// while (true) {
//   let pinDeseni = /^\d{4}$/;
//   let girilenPin = prompt("4 haneli PIN kodunuzu giriniz:");
//   let pinKontrol = pindeseni.test(girilenPin);

//   if (pinKontrol) {
//     console.log("Pin Doğru");
//     break;
//   } else {
//     console.log("Pin Hatalı");
//   }
// }

// //TC KİMLİK NUMARASI KONTROLÜ
// while (true) {
//   let tcDeseni = /^\d{11}$/;
//   let girilenTc = prompt("11 haneli TC Kimlik Numaranızı giriniz:");
//   let tcKontrol = tcDeseni.test(girilenTc);

//   if (tcKontrol) {
//     console.log("TC Kimlik formatı doğru.");
//     break;
//   } else {
//     console.log("Hata! TC Kimlik numarası yanlış");
//   }
// }



// //TELEFON NUMARASI KONTROLU 
// while (true) {
//   let telDeseni = /^05\d{9}$/;
//   let girilenTel = prompt("Telefon numaranızı bitişik giriniz (Örn: 05551234567):");
//   let telKontrol = telDeseni.test(girilenTel);

//   if (telKontrol) {
//     console.log("Telefon numarası kaydedildi.");
//     break;
//   } else {
//     console.log("Geçersiz numara");
//   }




// //PLAKA KODU TÜRKİYE 
//   while (true) {
//   let plakaDeseni = /^\d{2}[A-Z]{1,3}\d{2,4}$/;
//   let girilenPlaka = prompt("Araç plakasını bitişik ve büyük harfle giriniz (Örn: 55ABC123):");
//   let plakaKontrol = plakaDeseni.test(girilenPlaka);

//   if (plakaKontrol) {
//     console.log("Plaka sistemde doğrulandı.");
//     break;
//   } else {
//     console.log("Hatalı plaka formatı");
//   }
// }


// //KULLANICI ADI KONTROLÜ (EN AZ 5 AN FAZLA 12 KARAKTER)
// while (true) {
//   let kAdiDeseni = /^\w{5,12}$/;
//   let girilenKAdi = prompt("Kullanıcı adı giriniz (5-12 karakter, harf/rakam/altçizgi):");
//   let kAdiKontrol = kAdiDeseni.test(girilenKAdi);

//   if (kAdiKontrol) {
//     console.log("Kullanıcı adı uygun");
//     break;
//   } else {
//     console.log("Kullanıcı adı yanlış");
//   }
// }



// //DOĞUM YILI KONTROLÜ (1900 VE 2000 ARASI)
// while (true) {
//   let yilDeseni = /^(19|20)\d{2}$/;
//   let girilenYil = prompt("Doğum yılınızı giriniz (Örn: 2008):");
//   let yilKontrol = yilDeseni.test(girilenYil);

//   if (yilKontrol) {
//     console.log("Doğum yılı kabul edildi.");
//     break;
//   } else {
//     console.log("Geçersiz doğum yılı");
//   }
// }

// //TARİH FORMATI KONTROLÜ  (GÜN,AY,YIL)
// while (true) {
//   let tarihDeseni = /^\d{2}\.\d{2}\.\d{4}$/;
//   let girilenTarih = prompt("Tarihi GG.AA.YYYY formatında giriniz (Örn: 29.10.2026):");
//   let tarihKontrol = tarihDeseni.test(girilenTarih);

//   if (tarihKontrol) {
//     console.log("Tarih formatı doğru.");
//     break;
//   } else {
//     console.log("Tarih yanlış");
//   }
// }



// //SAAT KONTROLÜ (SAAT,DAKİKA)
// while (true) {
//   let saatDeseni = /^\d{2}:\d{2}$/;
//   let girilenSaat = prompt("Randevu saatini giriniz (Örn: 14:30):");
//   let saatKontrol = saatDeseni.test(girilenSaat);

//   if (saatKontrol) {
//     console.log("Saat kaydedildi.");
//     break;
//   } else {
//     console.log("Hatalı saat");
//   }
// }


// //POSTA KODU DOGRULAMA KODU(5 HANELİ)
// while (true) {
//   let postaKoduDeseni = /^\d{5}$/;
//   let girilenKod = prompt("5 haneli posta kodunuzu giriniz (Örn: 55000):");
//   let kodKontrol = postaKoduDeseni.test(girilenKod);

//   if (kodKontrol) {
//     console.log("Posta kodu geçerli.");
//     break;
//   } else {
//     console.log("Posta kodu yanlış");
//   }
// }



// //KREDİ KARTI KONTROLÜ (16 HANELİ)
// while (true) {
//   let kartDeseni = /^\d{16}$/;
//   let girilenKart = prompt("16 haneli kart numaranızı boşluksuz giriniz:");
//   let kartKontrol = kartDeseni.test(girilenKart);

//   if (kartKontrol) {
//     console.log("Kart numarası formatı doğru.");
//     break;
//   } else {
//     console.log("Hatalı kart numarası.");
//   }
// }


// //KREDİ KARTI SON KULANMA TARİHİ (AY,YIL)
// while (true) {
//   let sktDeseni = /^\d{2}\/\d{2}$/;
//   let girilenSkt = prompt("Son kullanma tarihini AA/YY olarak giriniz (Örn: 08/29):");
//   let sktKontrol = sktDeseni.test(girilenSkt);

//   if (sktKontrol) {
//     console.log("Son kullanma tarihi onaylandı.");
//     break;
//   } else {
//     console.log("Hatalı giriş);
//   }



//   //CVV KODU KONTROLÜ
//   while (true) {
//   let cvvDeseni = /^\d{3}$/;
//   let girilenCvv = prompt("Kartın arkasındaki 3 haneli CVV kodunu giriniz:");
//   let cvvKontrol = cvvDeseni.test(girilenCvv);

//   if (cvvKontrol) {
//     console.log("CVV doğrulandı.");
//     break;
//   } else {
//     console.log("CVV kodu yanlış");
//   }
// }


// //İBAN NUMARASI (TR+ 24 RAKAM)
// while (true) {
//   let ibanDeseni = /^TR\d{24}$/;
//   let girilenIban = prompt("IBAN numaranızı boşluksuz giriniz (TR ile başlamalı):");
//   let ibanKontrol = ibanDeseni.test(girilenIban);

//   if (ibanKontrol) {
//     console.log("IBAN formatı geçerli.");
//     break;
//   } else {
//     console.log("Hatalı IBAN.");
//   }
// }

// //ÖGRENCİ NUMARASI KONTROLÜ (26 İLE BAŞLAYACAK)
// while (true) {
//   let ogrNoDeseni = /^26\d{6}$/;
//   let girilenOgrNo = prompt("2026 girişli 8 haneli öğrenci numaranızı giriniz:");
//   let ogrNoKontrol = ogrNoDeseni.test(girilenOgrNo);

//   if (ogrNoKontrol) {
//     console.log("Öğrenci girişi başarılı.");
//     break;
//   } else {
//     console.log("Öğrenci girişi başarısız");
//   }
// }




// //# İLE BAŞLAYACAK KODU
// while (true) {
//   let hashtagDeseni = /^#\w+$/;
//   let girilenEtiket = prompt("Bir hashtag giriniz (Örn: #yazilim):");
//   let etiketKontrol = hashtagDeseni.test(girilenEtiket);

//   if (etiketKontrol) {
//     console.log("Hashtag paylaşıldı!");
//     break;
//   } else {
//     console.log("hatalı giriş");
//   }
// }



// //SADECE BÜYÜK HARFLERDEN OLUŞAN ÜRÜN KODU 
// while (true) {
//   let urunKoduDeseni = /^[A-Z]{3}-\d{3}$/;
//   let girilenUrun = prompt("Ürün kodunu giriniz (Örn: ABC-123):");
//   let urunKontrol = urunKoduDeseni.test(girilenUrun);

//   if (urunKontrol) {
//     console.log("Ürün stokta bulundu.");
//     break;
//   } else {
//     console.log("Yanlış ürün kodu");
//   }
// }



// //WEB SİTESİ ADRESİ KONTROLÜ (HTTPS://WWW.İLE BAŞLAYACAK)
// while (true) {
//   let siteDeseni = /^https?:\/\/www\.\w+\.\w+$/;
//   let girilenSite = prompt("Web sitesi adresini giriniz (Örn: https://www.google.com):");
//   let siteKontrol = siteDeseni.test(girilenSite);

//   if (siteKontrol) {
//     console.log("Site adresi doğrulandı.");
//     break;
//   } else {
//     console.log("yanlış site adresi");
//   }
// }


// //EVET HAYIR ONAY KODU (BÜYÜK KÜÇÜK HARF DUYARSIZ)

// while (true) {
//   let onayDeseni = /^(evet|hayir)$/i;
//   let girilenCevap = prompt("Sözleşmeyi onaylıyor musunuz? (evet / hayir):");
//   let cevapKontrol = onayDeseni.test(girilenCevap);

//   if (cevapKontrol) {
//     console.log("Cevabınız kaydedildi");
//     break;
//   } else {
//     console.log("sadece evet veya hayır yazınız");
//   }
// }

// //AD SOYAD KONTROLÜ 
// while (true) {
//   let adSoyadDeseni = /^[a-zA-ZçğıöşüÇĞİÖŞÜ]+\s[a-zA-ZçğıöşüÇĞİÖŞÜ]+$/;
//   let girilenAdSoyad = prompt("Adınızı ve Soyadınızı giriniz (Örn: Mustafa Celepoglu):");
//   let adSoyadKontrol = adSoyadDeseni.test(girilenAdSoyad);

//   if (adSoyadKontrol) {
//     console.log("Hoş geldin "");
//     break;
//   } else {
//     console.log("hatalı giriş");
//   }
// }
