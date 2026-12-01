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




for(let i = 2; i <=10; i++){
    for(let j = 1; i <= 7 ; j++){
        console.log()
    }

}
]