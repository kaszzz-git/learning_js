// alert("Halo saya dari main.js")

// prompt("Masukkan Nama anda")

// console.log("Saya adalah console.log")

// var Nama = "Azka" 

// alert(Nama)

// var usia = prompt("Masukkan usia anda")
// alert(usia)

// var angka1 = 4
// var angka2 = 5
// alert(angka1 + angka2)

// var angka1 =prompt("masukkan angka pertama")
// var angka2 =prompt("masukkan angka kedua")

// alert(angka1 + angka2)

// var Hobby =[
//     "bola"
//     "basket"
//     "boxing"
// ]

// var nama = prompt ("MASUKKAN NAMA")
// var usia = prompt ("MASUKKAN USIA SAYA")
// var telp = prompt ("MASUKKAN NO TELPON")

// alert("Hai nama saya " + nama + " usia saya " + usia + " Ini no telp saya " + telp)

// var hari =[
//     " Senin ",
//     " Selasa ",
//     " Rabu ",
//     " Kamis ",
//     " Jumat ",
//     " Sabtu ",
//     "  Ahad ",
// ]

// alert(hari)

// var nilai = 50;

//  if(nilai > 80){
//     alert("selamat anda lulus")
//  }else{
//     alert("maaf anda belum lulus")
//  }

// var kelas = "kelas 9"
// if(kelas == "kelas 9"){
//     alert(" Sebentar lagi anda lulus")
// }else if(kelas == "kelas 8"){
//     alert(" 1 Tahun lagi anda lulus")
// }else{
//     alert("anda masih lama lulus")
// }

// console.log(document)
// document.title = 'Belajar DOM'
// console.log(document.body)

// const body = document.body
// body.append('Hello World')

// const h1 = document.createElement('h1')
// h1.innerHTML = 'INI H1'
// body.append(h1)

const tombol = document.getElementById('tombol')
tombol.style.background = 'red'
tombol.style.color = 'white'
tombol.style.border = 'none'
tombol.style.padding = '8px'

// funtion
const body = document.body
const namaSaya = document.createElement('h1')
namaSaya.innerHTML = 'Boa Salosa'

const namaTugas = document.createElement('h2')
namaTugas.innerHTML = "Timnas Indonesia"

function ubahWarna(){
    body.append(namaSaya)
    tombol.style.background = 'blue'
    tombol.style.color = 'red'
}
function warnaH1(){
    namaSaya.style.color = 'red'
}
function tugas(){
    body.append(namaTugas)

}

function reset(){
    tombol.style.background = 'red'
    tombol.style.color = 'white'
}