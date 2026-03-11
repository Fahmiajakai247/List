let data = JSON.parse(localStorage.getItem("koleksi")) || [];

function tampilkan(kategori="Semua"){

let list = document.getElementById("list");
list.innerHTML="";

data.forEach((item,index)=>{

if(kategori==="Semua" || item.kategori===kategori){

list.innerHTML += `
<div class="card">
<a href="${item.link}" target="_blank">${item.judul}</a>
<div class="kategori">${item.kategori}</div>
</div>
`;

}

});

}

function tambahFavorit(){

let judul = document.getElementById("judul").value;
let kategori = document.getElementById("kategori").value;
let link = document.getElementById("link").value;

if(judul==="" || link===""){
alert("Isi semua data");
return;
}

data.push({
judul:judul,
kategori:kategori,
link:link
});

localStorage.setItem("koleksi",JSON.stringify(data));

document.getElementById("judul").value="";
document.getElementById("link").value="";

tampilkan();
}

function filterKategori(kategori){
tampilkan(kategori);
}

tampilkan();
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js")
  .then(() => console.log("Service Worker Aktif"));
}