// console.log("Harici dosyadan merhaba!");
// if (true) {
//     let x=10;
//     var y=20;
// }
//let x=15;
//console.log(x); //x block içerisinde tanımlandığı için burada erişilemez ve hata verir.
//console.log(y); //y var ile tanımlandığı için burada erişilebilir.

// console.log(x);
// var x=10;

// var x;
// console.log(x); //undefined
// x=10;

// console.log(y);
// let y=20; //let ile tanımlanan değişkenler hoisting ile yukarı taşınmaz ve tanımlanmadan önce erişilemez. Bu yüzden hata verir.

// selamVer();
// function selamVer() {
//     console.log("Merhaba!");
// }

// console.log("Merhaba!");

// let ad= "Ali";
// console.log(ad)

//let sayi1=5;
//let sayi2=3;
//let sonuc1= sayi1 + sayi2;
//console.log("sayi1 ile sayi2 toplamı: " + sonuc1);

//let sonuc2=("5"==5);
//console.log("5==5: " + sonuc2);

//let a=5;
//3let b=3;

//console.log(a&b); //1
// console.log(a|b); //7
// console.log(a^b); //6
// console.log(~a); //-6

// let x = 15;

// x += 5;
// // console.log("x+=5: "  + x);

// x -=2;
// console.log(x);

// x *=5;
// console.log(x);

// x /=2;
// console.log(x); 

// x %=3;
// console.log(x); 

// let x =5;
// console.log("x: " + x)

// x+=2;
// console.log("x+=2: " + x)

// if (x==0)
// {console.log("sayı çifttir.")}

//let yas=18;
//let mesaj=(yas >=18)? "reşit":"reşit değil";
//console.log (mesaj);

// let a= (1,2,3);
// console.log(a);

// let ogrenci ={ad: "ali" , yas: 20 };
// delete ogrenci.yas;
// console.log(ogrenci); //{ad:"ali"}

//let araba = {marka: "bmw", model: "320i"};
//console.log("marka" in araba); //true 
//console.log("renk" in araba); // false

// let sonuc;
// sonuc= typeof "ali";
// console.log ("ali'nin tipi:" + sonuc );

// let sonuc1;
// sonuc= typeof 42;
// console.log("42'nin tipi " + sonuc);

// let sonuc2;
// sonuc= typeof true;
// console.log("true'nun tipi" + sonuc)

// let sonuc3;
// sonuc= typeof {};
// console.log("{}nin tipi"+ sonuc)

// let sonuc4;
// sonuc= typeof "function";
// console.log("function(){}" + sonuc)

// let sonuc5;
// sonuc= typeof x;
// console.log("x'nin tipi" + sonuc)

// let yas=18 

// if(yas=18) {
//       console.log ("reşitsiniz.");
// }

// if (koşul) { 
//     // koşul dogru ise çalışacak kodlar 
// } else {
//        //oşul yanlıs ise çalışacak kodlar
// }


// let hava="yağmurlu";

// if(hava=="güneşli"){
//     console.log ("dışarı cıkabilirsin");

// } {console.log("dışarı çıkmayın")
// }


// var ortalama=75;
// if(ortalama >=90){
//     console.log("AA aldınız");
// }  else if (ortalama >=80) {
//     console.log("BA aldınız")
// }
//  else {
//     console.log("diğerleri");
//  }


//  let ortalama2=90;
// if(ortalama >=90){
//     console.log("AA aldınız");}
// else if (ortalama>=80){
//     console.log("BA aldınız")
// }
// else {
//     console.log("diğerleri")
// }


// let ortalama3=70 
// if (ortalama >=70){
//     console.log("AA aldınız");
// } else if (ortalam >=70)
// { 
//     console.log("CC aldınız");
// }
// else{ console.log("diğerleri")}



// let ortalama4=60 
// if (ortalama >=90){
//     console.log("AA aldınız")
// }
// else if (ortalama >=60){
//     console.log("DC aldınız")
// }
//else {console.log(diğerleri)}




// let tutar = Number(prompt("Alışveriş tutarını giriniz:"));
// let kargo;
// let toplam;

// if (tutar > 50) {
//     kargo = 0;
//     toplam = tutar;
// } else {
//     kargo = 7;
//     toplam = tutar + kargo;
// }

// alert("Kargo ücreti: " + kargo + " TL");
// alert("Toplam tutar: " + toplam + " TL");





























//vizeden sonra 



























// for(let i = 0; i < 10; i++) {
// if (i % 2 == 0){
// console.log(i + "çift sayılar.");}
// }

// let sayı = 0
// while (sayi <= 10){
//     if(sayi % 2 == 0){
//         console.log(sayi + "çift sayilar.");
//     }
//     sayi++;
// }

// let ogrenci = {ad:"ali",yas:"21",bolum:"Bilgisayar"};

// for (let ozellik in ogrenci){
//     console.log(ozellik +":"+ ogrenci[ozellik]);
// }

// let sayilar =[10,20,30];
// for (let S of sayilar){
//     console.log(S);
// }

// for (let i = 1; i <=10; i++){
//     if (i === 5 ) break;
//     console.log(i);
// }

// for (let i = 1; i <= 5; i++) {
//     if (i === 3) continue;
//     console.log(i);
// }

// for (let i= 1;i <= 10; i++){
//     if (i === 4) {
//         console.log("4 atlandı")
//         continue;
//     }
//     if (i === 8){
//         console.log("8 e ulaşıldı, döngü sonlandırılıyor");
//     }
// }

// for(let i = 0; i < 10; i++) {
// if (i % 2 == 0){
// console.log(i + "çift sayılar.");}
// }

// let sayı = 0
// while (sayi <= 10){
//     if(sayi % 2 == 0){
//         console.log(sayi + "çift sayilar.");
//     }
//     sayi++;
// }

// let ogrenci = {ad:"ali",yas:"21",bolum:"Bilgisayar"};

// for (let ozellik in ogrenci){
//     console.log(ozellik +":"+ ogrenci[ozellik]);
// }

// let sayilar =[10,20,30];
// for (let S of sayilar){
//     console.log(S);
// }

// for (let i = 1; i <=10; i++){
//     if (i === 5 ) break;
//     console.log(i);
// }

// for (let i = 1; i <= 5; i++) {
//     if (i === 3) continue;
//     console.log(i);
// }

// for(let i = 0; i < 10; i++) {
// if (i % 2 == 0){
// console.log(i + "çift sayılar.");}
// }

// let sayı = 0
// while (sayi <= 10){
//     if(sayi % 2 == 0){
//         console.log(sayi + "çift sayilar.");
//     }
//     sayi++;
// }

// let ogrenci = {ad:"ali",yas:"21",bolum:"Bilgisayar"};

// for (let ozellik in ogrenci){
//     console.log(ozellik +":"+ ogrenci[ozellik]);
// }

// let sayilar =[10,20,30];
// for (let S of sayilar){
//     console.log(S);
// }

// for (let i = 1; i <=10; i++){
//     if (i === 5 ) break;
//     console.log(i);
// }

// for (let i = 1; i <= 5; i++) {
//     if (i === 3) continue;
//     console.log(i);
// }



// for( let i = 1; i <=3; i++) {
//     for (let j = 1; j <= 2 ; j++) {
//         console.log('i=${i}, j=${j}');
// }
// }


// ÇARPIM TABLOSU
// for(let i=1; i<=10 ; i++){
//     for(let j = 1; j <=10 ; j++){
//         console.log(i + " x " + j + " = " + (i*j));
//     }
// }


// let satir = "";
// for (let i=1; i <=6 ; i++){
//     satir += "";
//     for(let k=1; k<=6; k++){
//         satir += " ";
//     }

//     for(let j=1 ; j<=i*2-1; j++){
//         satir += "*";
//     }
//     console.log(satir);
// }
 
//YILDIZ OLUŞTURMA 
//  let satir = "";

//  for (let i = 1; i <= 6; i++) {
//    satir = ""; // Her satırda değişkeni sıfırlıyoruz

//    // Boşluklar için (k değişkeni)
//    for (let k = 1; k <= 6 - i; k++) {
//      satir += " ";
//    }

//    // Yıldızlar için (j değişkeni)
//    for (let j = 1; j <= i * 2 - 1; j++) {
//      satir += "*";
//    }

//    console.log(satir);
//  }
    

//İ DEN 15 E KADAR SATIR 
//  let satır= ""
//  for (let i= 1; i<=15; i++){
//    for(let k= 1; k <=i ; k++)
//      console.log(i);

//  } 



// let kullaniciadi= "admin"
// let şifre = "1234"



// while(true){
//     kullaniciadi="admin"
//     şifre="1234"
//     if(kullaniciadi === "admin" && şifre === "1234"){
//         console.log("giriş başarılı");
//         break;
//     } else{
//         console.log("hatalı kullanıcı adı veya şifre ")
//     }
// }

//TEK VE ÇİFT SAYILAR
// for(let i = 1; i <=10; i++) {
//     if(i % 2 === 0) console.log(i + "çift");
//     else console.log(i + "tek");
// }

 
// renkler = ["kırmızı","yeşil","mavi",];

// renkler[3]="turuncu";//3 e turuncu ekledi

// console.log(renkler.lenght);

// renkler.push("sarı");//sona sarı ekledi

// console.log(renkler);

// renkler.shift();
// console.log("shift calıstı",renkler);//ilk dizeyi siliyo

// renkler.unshift("mor");//başa mor ekledi

// console.log("unshift calıstı:",renkler)

// renkler.reverse();

// console.log("reverse kullanıldı:",renkler);






// let sayılar = [2,5,1,3,4]

// console.log(sayılar)

// sayılar.reverse();

// console.log("reverse calıstı", sayılar);

// sayılar.sort();

// console.log("sort calıstı",sayılar);


// let notlar = [45,90,65,30,100,75];
// notlar.splice(2,3,80,155);
// console.log("splice calıstı", notlar)


// let meyveler = ["elma","armut","muz","elma","kiraz"];

// console.log("meyveler dizisi:",meyveler);

// let sonuc = meyveler.indexOf("elma");
// console.log("sonuç elma :",sonuc);


// let sayilar =[1,2,3];
// sayilar.forEach(function(sayi){
//     console.log(sayi * 2);

// });




//verilen değerleri yazdırma consola
// let sayilar = [];

// for (let i = 1; i <= 5; i++) {
//     let girilenDeger =(prompt(i + ". sayıyı giriniz:"));
//     sayilar.push(girilenDeger);
// }
// sayilar.sort(function(a, b) {
//     return b - a;
// });

// console.log("Büyükten küçüğe sıralanmış sayılar:", sayilar);
// alert("Büyükten küçüğe sıralanmış sayılar: " + sayilar.join(", "));





// let sayılar = [];
// for (let i=0;i<5; i++){
//     let sayi =prompt("sayı girin:");
//     sayılar[i]=sayi        
// }



// //every kullanımı
// sayilar = [10,20,30,40,50];
// let sonuc = sayilar.every(x => x > 5);
// console.log("every sonucu:",sonuc);


// //some kulanımı 
// sayilar = [10,20,30,40,50];
// let sonuc1 = sayilar.some(x => x < 20);
// console.log("every sonucu:",sonuc1);


// sayilar = [10,20,30,40,50];
// let sonuc3 = sayilar.every(x => x > 15);
// console.log("every sonucu:",sonuc3);


//FİLTER VE MAP KULLANIMI 

// sayilar = [1,2,3,4];
// let sonuc = sayilar.filter(x => x < 5);
// console.log("every sonucu:",sonuc);

// sonuc = sayilar.map(x => x * 2);
// console.log("every sonucu:",sonuc);



//CONCAT/JOİN/SLİCE/TOSTRİNG KULLANMA ÖRNEKLERİ

// let sayılar = [1,2];

// let sayılar2 = [3,4];

// let sayılar3= [1,2,3,4,5,6]

// let ifadeler = ["a","b"];

// let sonuc = sayılar.concat(sayılar2);{
//     console.log(sonuc);
// }

// sonuc2 = ifadeler.join("-");{
//     console.log(sonuc2);
// }

// sonuc3 = sayılar3.slice(1,3);{
//     console.log(sonuc3)
// }

// sonuc4 = sayılar3.toString();{
//     console.log(sonuc4)
// }



// let fer0 = [1,2,3];
// let fer1 = [1,2,3];
// let fer2 = [1,2,3];

// let matris = [fer0,fer1,fer2];



// let matris1 = [
// [1,2,3],
// [4,5,6],
// [7,8,9]
// ];

// console.log(matris[1][2]); 



// for (let i = 0;i < matris.lenght; i++) {
// for (let j = 0;j <matris[1].lenght; j++) {
// console.log('matris[${i}][${j}] = $(matris[i][j]}');
// }}



// let metin = "ben javascript ögreniyorum";
// let pattern =/javascript/;

// console.log(pattern.test(metin)); //true
// console.log(metin.match(pattern)); //["javascript"]





// let r = /abc/gi;

// console.log(r.global); //true
// console.log(r.ignoreCase); //true


// /js/.test("js ögreniyorum"); //true

// /MYC/.test("Mustafa Yiğithan Celepoğlu");

// let regex = /e/
// let isim = "ferhat"

// console.log(regex.test(isim)); //true 

// let regex2 = /A/

// console.log(regex2.test(isim)); //false 

// let regex3 = /A/i

// console.log(regex3.test(isim)); //true 

// let regex4 = /hat/

// console.log(regex4.exec(isim));    

// let yaş = "ali 24 yaşında "
// let yaş1 = /\d+/;

// console.log(yaş1.exec(yaş));

// "ali 24 yaşında".match(/\d+/);  //["24"]


// let regex5 = /a/

// console.log(isim.search(regex5));


// let regex6 = /t/                           //değiştirme 
// let isimdegisen=isim.replace(regex6, "T")

// console.log(isimdegisen);

// let isim2= "ferhaT"
// let isimdegisen2=isim2.replace(regex6, "T")

// console.log(isimdegisen2);

//EPOSTA DOGRULAMA SİSTEMİ
// let eposta = /^\w+@\w+\.\w+$/ ;
// let Kullanicimaili= prompt("Eposta Giriniz");
// let emailkontrol=eposta.test(Kullanicimaili);

// if(emailkontrol){
//     console.log("Giriş Başarılı");

// }
// else{console.log("Giriş Başarısız");
  
// }

//KULLANICI ADI DOGRULAMA SİSTEMİ
// while(true){

// let kullanıcıadı=/^[a-zA-Z]+$/
// let kullanıcıeposta=prompt("kullanıcı adı giriniz sadece harflerle")
// let kullanıcıdogrulama=kullanıcıadı.test(kullanıcıeposta)

// if(kullanıcıdogrulama){
//     console.log("giriş başarılı")
//     break;
// }else{(console.log("giriş başarısız"))
// }
// }



// function selamVer (){
// console.log("merhaba");
// }

// selamVer();


// function selamVer2(isim){
//     console.log("Merhaba "   +  isim);

// }
// selamVer2("ali");



// function topla(a,b){
// console.log(a + b);
// }
// topla(5,3);



// function kare(x){
//     return x * x;
// }

// let sonuc = kare(4);
// console.log(sonuc); 



// function yazdir(x){
//     console.log(x);
// }

// function topla(){
//     let toplam = 0;
//     for(let i = 0;i  < arguments.length ; i++){
//         toplam += arguments[i];
//        }
//        return toplam;
// }
// topla (1,2,3,4);


// function a(){
//     b();
// }
// function b(){
//     console.log(b.caller);
// }
// a();



// function carp(a,b,c) {}
//     console.log(carp.length);

// eval("2+3")
// console.log(eval("2+3")); //5


// let kod = "let a = 10; let b = 20; a + b;";
// console.log(eval(kod)); //30

//değerlerin sayı olup olmadığını kontrol etme
// isFinite(10);
// isFinite(Infinity);
// console.log(isFinite(10)); //true
// console.log(isFinite(Infinity)); //false


// isNaN(10);
// isNaN("abc");
// console.log(isNaN(10)); //false
// console.log(isNaN("abc")); //true


// escape("merhaba Dünya");
// unescape("merhaba Dünya");
// console.log(escape("merhaba dünya")); //merhaba%20dünya
// console.log(unescape("merhaba Dünya")); //İstanbul              


// let url ="https://site.com/arama?q=javascript ders";
// let encoded = encodeURI(url);

// console.log(encoded);



// let decoded = decodeURI(encoded);
// console.log(decoded);


for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}

