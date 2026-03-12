let parcels = [
    { 
        name: "40*60*40 Taşıma Kolisi", 
        stock: 100, 
        price: 45, 
        category: "tasima",
        image: "https://productimages.hepsiburada.net/s/269/375-375/110000254370851.jpg" 
    },
    { 
        name: "40*60*30 Taşıma Kolisi", 
        stock: 150, 
        price: 35, 
        category: "tasima",
        image: "https://cdn.myikas.com/images/3d24570a-a0cc-42c3-b7f6-a0b9e1808313/ec2211e3-2ce3-497b-b2c2-80f3ac400a58/1080/tasima-kolisi-cift-oluklu-kraft-60x40x30-cm-10.jpg" 
    },
    { 
        name: "20*1 LT Taşıma Kolisi", 
        stock: 80, 
        price: 55, 
        category: "sivi",
        image: "https://www.azizogluambalaj.com/images/e-ticaret_kutu.jpg" 
    },
    { 
        name: "2*10 LT Taşıma Kolisi", 
        stock: 60, 
        price: 40, 
        category: "sivi",
        image: "https://www.azizogluambalaj.com/images/standart_koli.jpg" 
    },
    { 
        name: "4*5 LT Taşıma Kolisi", 
        stock: 90, 
        price: 50, 
        category: "sivi",
        image: "https://www.azizogluambalaj.com/images/ozel_olcu_kutu.jpg" 
    }
];

function categoryList(vote) {
    let area = document.getElementById("display-area");
    let title = document.getElementById("main-title");
    
    area.innerHTML = ""; 
    title.style.color = "blue";

    for (let i = 0; i < parcels.length; i++) {
        if (vote === 'hepsi' || parcels[i].category === vote) {
            let urunDiv = document.createElement("div");
            
            urunDiv.innerHTML = "<h4>" + parcels[i].name + "</h4>" +
                                "<img src='" + parcels[i].image + "' width='150' alt='Koli'>" +
                                "<p>Stok: <b>" + parcels[i].stock + "</b> | Fiyat: <b>" + parcels[i].price + " TL</b></p>" +
                                "<hr>";
            
            area.appendChild(urunDiv);
        }
    }
}

function addProduct() {
    let newProduct = { name: "Özel Koli", stock: 10, price: 100, category: "tasima", image: "https://www.azizogluambalaj.com/images/ozel_olcu_kutu.jpg" };
    parcels.push(newProduct);
    categoryList('hepsi');
}

function deleteLastProduct() {
    parcels.pop();
    categoryList('hepsi');
}

function discountApply() {
    parcels = parcels.map(function(item) {
        item.price = item.price * 0.9;
        return item;
    });
    categoryList('hepsi');
}

function updateData(event) {
    event.preventDefault(); 
    
    let productName = document.getElementById("current-name").value;
    let newStock = document.getElementById("updated-stock").value;
    let newPrice = document.getElementById("updated-price").value;

    let bulundu = false;

    for (let i = 0; i < parcels.length; i++) {
        if (parcels[i].name === productName) {
            parcels[i].stock = newStock;
            parcels[i].price = newPrice;
            bulundu = true;
            break;
        }
    }

    if (bulundu) {
        alert(productName + " güncellendi!");
        categoryList('hepsi'); 
    } else {
        alert("Ürün bulunamadı!");
    }
}