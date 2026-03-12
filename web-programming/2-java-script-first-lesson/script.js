
let koliler = [
    { 
        ad: "40*60*40 Taşıma Kolisi", 
        stok: 100, 
        fiyat: 45, 
        kategori: "tasima",
        gorsel: "https://productimages.hepsiburada.net/s/269/375-375/110000254370851.jpg" 
    },
    { 
        ad: "40*60*30 Taşıma Kolisi", 
        stok: 150, 
        fiyat: 35, 
        kategori: "tasima",
        gorsel: "https://cdn.myikas.com/images/3d24570a-a0cc-42c3-b7f6-a0b9e1808313/ec2211e3-2ce3-497b-b2c2-80f3ac400a58/1080/tasima-kolisi-cift-oluklu-kraft-60x40x30-cm-10.jpg" 
    },
    { 
        ad: "20*1 LT Taşıma Kolisi", 
        stok: 80, 
        fiyat: 55, 
        kategori: "sivi",
        gorsel: "https://www.azizogluambalaj.com/images/e-ticaret_kutu.jpg" 
    },
    { 
        ad: "2*10 LT Taşıma Kolisi", 
        stok: 60, 
        fiyat: 40, 
        kategori: "sivi",
        gorsel: "https://www.azizogluambalaj.com/images/standart_koli.jpg" 
    },
    { 
        ad: "4*5 LT Taşıma Kolisi", 
        stok: 90, 
        fiyat: 50, 
        kategori: "sivi",
        gorsel: "https://www.azizogluambalaj.com/images/ozel_olcu_kutu.jpg" 
    }
];


function kategoriListele(secim) {
    let alan = document.getElementById("gosterim-alani");
    alan.innerHTML = ""; 

    for (let i = 0; i < koliler.length; i++) {
        
        if (secim === 'hepsi' || koliler[i].kategori === secim) {
            let urunDiv = document.createElement("div");
            
            
            urunDiv.innerHTML = "<h4>" + koliler[i].ad + "</h4>" +
                                "<img src='" + koliler[i].gorsel + "' width='150' alt='Koli'>" +
                                "<p>Stok: <b>" + koliler[i].stok + "</b> | Fiyat: <b>" + koliler[i].fiyat + " TL</b></p>" +
                                "<hr>";
            
            alan.appendChild(urunDiv);
        }
    }
}


function veriyiGuncelle(event) {
    event.preventDefault(); 
    
    
    let urunAdi = document.getElementById("guncel-ad").value;
    let yeniStok = document.getElementById("guncel-stok").value;
    let yeniFiyat = document.getElementById("guncel-fiyat").value;

    let bulundu = false;

    
    for (let i = 0; i < koliler.length; i++) {
        if (koliler[i].ad === urunAdi) {
            koliler[i].stok = yeniStok; 
            koliler[i].fiyat = yeniFiyat; 
            bulundu = true;
            break;
        }
    }

    if (bulundu) {
        alert(urunAdi + " bilgileri başarıyla güncellendi!");
        kategoriListele('hepsi'); 
    } else {
        alert("Hata: Ürün adı listedekilerle birebir aynı olmalıdır!");
    }
}