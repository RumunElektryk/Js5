//user profile
let profilUzytkownika = {
    imie: "Katarzyna",
    nazwisko: "Nowak",
    wiek: 25,
    miasto: "Kraków",
    zawod: "Programistka"
};

// wyświetlenie obiektu
console.log(profilUzytkownika);

// zmieniony wiek
profilUzytkownika.wiek = 26;

// zmienione miasto
profilUzytkownika["miasto"] = "Warszawa";

// nowy mail
profilUzytkownika.email = "katarzyna@example.com";

// wyświetlone wszystko
console.log("Imię:", profilUzytkownika.imie);
console.log("Nazwisko:", profilUzytkownika["nazwisko"]);
console.log("Wiek:", profilUzytkownika.wiek);
console.log("Miasto:", profilUzytkownika["miasto"]);
console.log("Zawód:", profilUzytkownika.zawod);
console.log("Email:", profilUzytkownika["email"]);
