// let tutar = 45
// let kargo = 7;
// let toplam;

// if (tutar > 50) {
//     kargo = 0;
//     toplam = tutar;
// } else {
//     kargo = 7;
//     toplam = tutar + kargo;
// }

//    console.log("Alışveriş tutarı: " + tutar + " TL");
//     console.log("Kargo ücreti: " + kargo + " TL");
//     console.log("Toplam tutar: " + toplam + " TL");






// let sıcaklık = 102

// if (sıcaklık >= 100) {
//         console.log("su gaz haldedir");
// }
// if (sıcaklık  > 0 && sıcaklık < 100){
//     console.log("su sıvı haldedir");
// }

// if (sıcaklık  <=0){
//     console.log("su katı haldedir");
// }






// let tutar1 = 900;

// if(tutar1 >= 2000) {
//     console.log("100 tl hediye puanı");
// }
// else if(tutar1 > 1000 && tutar1 <2000) {
//      console.log("50 tl hediye puanı");
// }
// else if(tutar1 <= 1000) {
//     console.log("10 tl hediye puanı");
// }






// let boy = 175

// if( boy <170) {
//     console.log("Boyunuz kısa");
// }
// else if(boy > 170 && sıcaklık < 180 ) {
//     console.log("Boyunuz orta");
// }
// else if(boy >180) {
//     console.log("Boyunuz uzun");
// }






// let ortalama=67

// if(ortalama >85) {
//     console.log("5")
// }
// if(ortalama >70 && ortalama < 85) {
//     console.log("4");
// }
// if(ortalama >55 && ortalama < 70) {
//     console.log("3");
// }

// if(ortalama >45 && ortalama < 55) {
//     console.log("3");
// }

// if(ortalama >25 && ortalama < 45) {
//     console.log("2");
// }

// if(ortalama = 25) {
//     console.log("1");
// }
// if(ortalama < 25) {
//     console.log("0");
// }






// let yas = 12


// if (yas < 18) {
//     console.log("Bilet ücretiniz: 15 TL"); 
// } 
// else if (yas >= 18 && yas < 65) {
//     console.log("Bilet ücretiniz: 20 TL"); 
// } 
// else {
//     console.log("Bilet ücretiniz: 10 TL"); 
// }





// let agirlik = 7
// let birimFiyat = 0;


// if (agirlik <= 2) {
//     birimFiyat = 6; 
// } 
// else if (agirlik > 2 && agirlik <= 6) {
//     birimFiyat = 5; 
// } 
// else if (agirlik > 6 && agirlik <= 10) {
//     birimFiyat = 4; 
// } 
// else {
//     birimFiyat = 3;
// }


// let toplamFiyat = agirlik * birimFiyat;
// console.log("Kilogram fiyatı: " + birimFiyat + " TL");
// console.log("Toplam taşıma ücreti: " + toplamFiyat + " TL");


// //1 evet demek 0 hayır demek 
// let almanca = 1
// let ingilizce = 1
// let ofisProgramlari =1


// if ((almanca === "1" || ingilizce === "1") && ofisProgramlari === "0") {
//     console.log("İşe başlayabilirsiniz");
// } else {
//     console.log("üzgünüz");
// }








// let harcama = 1000
// let indirimliTutar = 0;


// if (harcama > 0 && harcama <= 200) {

//     let indirimMiktari = harcama * 0.10;
//     indirimliTutar = harcama - indirimMiktari;
//     console.log("İndirim oranı: %10");
//     console.log("İndirimli alışveriş tutarı: " + indirimliTutar + " TL");
// } 
// else if (harcama > 200 && harcama <= 400) {
   
//     let indirimMiktari = harcama * 0.15;
//     indirimliTutar = harcama - indirimMiktari;
//     console.log("İndirim oranı: %15");
//     console.log("İndirimli alışveriş tutarı: " + indirimliTutar + " TL");
// } 
// else if (harcama > 400) {
   
//     let indirimMiktari = harcama * 0.20;
//     indirimliTutar = harcama - indirimMiktari;
//     console.log("İndirim oranı: %20");
//     console.log("İndirimli alışveriş tutarı: " + indirimliTutar + " TL");
// } 
// else {
//     console.log("Geçerli bir alışveriş tutarı giriniz.");
//}


// let kullanıcıadı = ""
// let sifre = "232145123";

// if (kullanıcıadı) {
//     console.log("kullanıcı adı girilmiş,geçerli")
// } else {
//     console.log("kullanıcı adı boş bırakılamaz")
// }
 
// if (sifre) {
//     console.log("sifre mevcut")
// }
// else { 
//     console.log("sifre boş oldugu için false calıstı!")
// }






// let bakiye = 150
// let sepettutar = 0

// if (bakiye && sepettutar) {
//     console.log("hem bakiye var hem sepet tutarı belli, alişveriş yapılabilir");
// }




// let rol = "üye";

// switch (rol) {
//     case "admin":
//         console.log("yonetici paneline yönlendiriliyorsunuz");

//     break;
//     case "üye":
//         console.log("ana sayfaya yönlendiriliyorsunuz");
//     break;
//     default:
//         console.log("yetkisiz kullanıcı!")
// }    



// let gun =  "salı"
// switch (gun){
//     case "pazartesi":
//     case "salı":
//     case "çarşamba":
//     case "perşembe":
//     case "cuma":
//          console.log("haftai içi");
//         break;
//     case "cumartesi":
//     case "pazar":
//         console.log("haftasonu");
//          break;
//     default:
//          console.log("geçersiz giriş");
""
// }

 //1 den 20 ye kadar olan çift sayılar
//    for (let i = 1; i<= 20; i++) {
//      if (i % 2 == 0){ //eğer sayı çiftse 
//          console.log(i)
//      }
//  }

 //30 a kadar olan 3 e bölünne sayılar
// for (let i = 1; i <=30 ; i++) {
//     if(i % 3 ==0) {
//         console.log(i)
//     }
// }






// //10 dan 50 ye kadar olan 5 e bölünen sayılar
// for(let i = 10; i<= 50; i++) {
//     if (i % 5 == 0) {
//         console.log(i)

//     }
// }
// //100 e kadar olan sayıların toplamı 
// let toplam = 0;
// for(let i = 1; i <= 100; i++){
//     toplam += i; // her sayıyı üst üste toplama ekler 
// }
// console.log("toplam: " + toplam); 


// //5 ile çarpım tablosu 
// let sayı= 5;
// for(let i = 1; i <= 10; i++) {
//     console.log(sayı + " x " + " = " + (sayı * i));
// }


// //faktöriyel hesaplama 
// let sayı2 = 5;
// let faktöriyel = 1;
// for (let i = 1 ; i <= sayı; i++) {
//     faktöriyel *= i;  //faktöriyel = faktöriyel * i
// }
// console.log("faktöriyel: " + faktöriyel);



// 1 den 5 e kadar olan sayıları sırala
//  let sayı = 1;
//  while (sayı <= 5) {
//     console.log("sayı: " + sayı);
//      sayı++; //bu unutulursa sonsuz döngüye girer
//  }

//  // 1 den 10 kadar olan sayıları sırala 
//  let i = 1;
//  do {
//      console.log(i);
//      i++;
//  } while (i <= 10);



//1 den 20 ye kadar olan çift sayıların toplamı
// let i = 1;
// let toplam = 0;
// do {
//     if (i % 2 == 0) {
//         toplam += i;
//     }
//     i++;
// } while (i <= 20);
// console.log("1 den 20 ye kadar olan çift sayıların toplamı: " + toplam);


// yıldızlarla üçgen oluşturma 
//  let i =1;
//  do{
//     let satır = "";
//     let j = 1;

//     do {
//         satır += "* ";
//         j++;
//     } while (j <= i);

//     console.log(satır);
//     i++;
// } while (i <=5);
    
//30 dan geriye geri sayım 3 er 3 er azaltarak
//    for( let i = 30; i >= 0; i -= 3) {
//     console.log("geri sayım:" + i);
//    }



// let sayac = 1;
// while (sayac <= 10) {
//     if (sayac % 2 !== 1) {
//         console.log("tek sayılar:" + sayac);
//     }
//     }


// let deneme = 0;
// do {
//     console.log("şifre kontrol ediliyor... Deneme: " + (deneme + 1));
//     deneme++;
// } while (deneme < 3);



//1 den 10 a kadar olan sayıları sırala
// let i =1;
// do {
//     console.log(i);
//     i++;

// } while (i <= 10);


//1 den 20 ye kadar olan çift sayıların toplamı 
// let i = 1;
// let toplam = 0;

// do {
//     if (i % 2 == 0) {
//       toplam += i;
//     }
// i++;
// }
//     while (i <= 20);
//     console.log("1 den 20 ye kadar olan çift sayıların toplamı: " + toplam);


// üçgen oluşturma 
// let i = 1;

// do {
//     let satır = "";
//     let j = 1;

//     do {
//         satır += "* ";
//         j++;
//     } while (j <= i);

//     console.log(satır);
//     i++;
// } while (i <= 5);


// let renk = "kırmızı";
// switch(renk) {
//     case "kırmızı":
//         console.log("dur!");
//         break;
//         case"sarı":
//         console.log("dikkat");
//         break;
//         case "yeşil":
//             console.log("geç");
//             break;

// }


 // ad ve soyad 
// let ad ="ali" 
// let soyad = "can"
// if (ad && soyad);{
//     console.log("ad ve soyad mevcut");
// }


// for (let i = 1; i <=10; i++) {
//     console.log(i);
// }

// for (let i = 1; i <=20; i++) 
//     if ( i % 2 == 0);{
//         console.log( i );
//     }

// let toplam =0;
// for(let i =1; i<=100 ; i++) {
//     toplam +=i;}
//     console.log("toplam: " + toplam);

// let sayı = 1;

// fot (let i = 1; i <=10; i++) {
//     console.log(sayı + " x " + i + " = " + (sayı * i ));
// }







// let sayı= 5
// let faktoriyel = 1;

// for (let i = 1; i <= sayi; i++) {
//     faktoriyel *= i;
// }
// console.log("faktoriyel " + faktoriyel);


// let i = 1;

// while(i <= 10) {
//     console.log(i);
//     i++;
// }



//  while (i <= 30){
//      if (i % 2 != 0) {
//          console.log(i);
//      }
//     }


// let i = 1;
// let toplam = 0;

// while (i <= 50) {
//     toplam += i;
//     i++;
// }
// console.log(  toplam);


// let sayı = 50; 
//  while (sayı >= 1) {
//     console.log(sayı);
//     sayı--;
//  }

// let sayı = 12345;

// let basamak = 0;
// while (sayı > 0) {
//     sayı = Math.floor(sayı / 10 );
//     basamak++;
// }
// console.log("basamak sayısı: " + basamak);


// do {
//     let rakam =sayı % 10;
//     toplam += rakam;
//     sayı = Math.floor(sayı/ 10);
// } while (sayı > 0);
// console.log(toplam);

// let taban = 3;
// let üs = 4;
// let sonuc = 1;
// let i = 1;

// do {
//     sonuc *= taban;
//     i++;
// } while (i <= üs);
// console.log(sonuc);


// let i = 1;
// let toplam = 0;

// for (let i = 1; i <= 100; i++) {
//     toplam += i;
// }
// console.log("1 den 100 e kadar olan sayıların toplamı:" + toplam);



// let i = 1;
// let faktoriyel = 1;

// for (let i = 1; i<= 5; i++) {
//     faktoriyel *= i;
// }
// console.log("5! = " + faktoriyel);

// for (let i = 1; i <= 20; i++) {
//     if (i % 2 == 0) {
//         console.log(i);
//     }
// }
// let i = 1;
// let toplam = 0;

// for (let i = 1; i <= 20; i++) {
//     if (i % 2 == 0) {
//         toplam += i;
//     }
// }
// console.log(" 1den 20 ye kadar olan çift sayıların toplamı: " + toplam);


// let taban = 2;
// let üs = 5;
// let sonuc = 1;
// let i2 = 1;

// for ( let i = 1; i <= üs; i++) {
//     sonuc *= taban;
    
// console.log(sonuc);

// let taban = 2;
// let üs = 5;
// let sonuc = 1;
// let i2= 1;

// do {
//     sonuc *= taban;
//     i2++;
// }while(i2 <= üs);
// console.log(sonuc);

// let i = 1;
// let toplam = 0;

// do{ 
//     if (i % 2== 0) {
//         toplam += i;
//     }
//     i++;
// }while (i <= 20);
// console.log(" 1 den 20 ye kadar olan sayıların toplamı" + toplam);


// let i2 = 1;
// let faktoriyel = 1;
// for (let i = 1; i <= 5; i++) {
//     faktoriyel *= i;
// }console.log("5! = " + faktoriyel);


// let hava = "yagmurlu";
// if (hava === "güneşli") {
//     console.log("dışarı cıkabilirsiniz");
// }else if (hava === "yagmurlu") {
//     console.log("dışarı cıkmayın");
//}

// let i = 1;

// while (i <= 10) {
//     console.log(i);
//     i++;
// }

// let renk ="sarı";

// switch (renk) {
//     case "kırmızı":
//     console.log("dur!")
//     break;
//     case "sarı":
//     console.log("dikkat!")
//     break;
//     case"yeşil":
//     console.log("geç!")
//     break;
//     default:
//     console.log("geçersiz renk");
// }



// let i2= 1;
// let faktoriyel =1;

// for (let i = 1; i <= 5; i++) {
//     faktoriyel *= i;
    
// } console.log("5! = " + faktoriyel);


// let i3 = 1;

// while ( i <= 20){
//     console.log(i);
//     i++;
// }
// // let i= 1;
// let toplam = 0;

// while (i <= 50 ){
// toplam += i;
// i++;
// if(i % 2);
// }

// console.log(toplam)


let i2= 0;

while(i2 <=30){
    if(i2 % 2 !== 0) {
console.log(i2);
    }
    i2++;
}