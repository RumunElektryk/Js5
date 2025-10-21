
let produkt = {
    nazwa: "Laptop ASUS ROG Strix",
    cena: 5999,
    kategoria: "Laptopy",
    dostepnosc: true
};


function wyswietlWlasciwosc(obiekt, nazwaPola) {
    if (nazwaPola in obiekt) {
        console.log(`${nazwaPola}:`, obiekt[nazwaPola]);
    } else {
        console.warn(`❌ Właściwość "${nazwaPola}" nie istnieje w obiekcie.`);
    }
}

function aktualizujWlasciwosc(obiekt, nazwa, wartosc) {
    if (nazwa in obiekt) {
        obiekt[nazwa] = wartosc;
        console.log(`✅ Zaktualizowano "${nazwa}" na:`, wartosc);
    } else {
        console.warn(`⚠️ Nie znaleziono właściwości "${nazwa}". Dodano nową.`);
        obiekt[nazwa] = wartosc
    }
}


function generujRaport(obiekt, listaPol) {
    console.log("\n📄 RAPORT PRODUKTU:");
    listaPol.forEach(pole => {
        if (pole in obiekt) {
            console.log(`${pole}: ${obiekt[pole]}`);
        } else {
            console.warn(`(⚠️ Brak pola "${pole}")`);
        }
    });
}


console.log("=== DEMONSTRACJA SYSTEMU ZARZĄDZANIA MAGAZYNEM ===");


wyswietlWlasciwosc(produkt, "nazwa");
wyswietlWlasciwosc(produkt, "cena");
wyswietlWlasciwosc(produkt, "kolor"); 


aktualizujWlasciwosc(produkt, "cena", 5799);
aktualizujWlasciwosc(produkt, "promocja", true);


generujRaport(produkt, ["nazwa", "cena", "promocja", "dostepnosc", "waga"]);

console.log("\n🧾 Aktualny obiekt produktu:", produkt);
