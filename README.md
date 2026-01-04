# Account Creation és Delete QA Automation

## 📌 Projekt áttekintés

Ez a projekt a **Automation Exercise** weboldalának ([https://automationexercise.com](https://automationexercise.com)) **QA automatizált tesztjét** mutatja be.  
A teszt lefedi a teljes folyamatot:

1. Weboldal megnyitása  
2. GDPR / Consent felugró kezelése  
3. Új felhasználó regisztrálása  
4. Ellenőrzés, hogy a felhasználó be van jelentkezve  
5. A létrehozott fiók törlése  

Ez a projekt **tanulási célú**, Playwright és JavaScript használatával készült.

---

## 🧰 Használt technológiák

- **Playwright**: böngésző automatizálás  
- **Node.js**: futtatókörnyezet  
- **JavaScript (ES6+)**: teszt scripting  
- **VSCode**: fejlesztői környezet  
- **Git & GitHub**: verziókezelés  

---

## 🚀 Teszt folyamat

1. Nyisd meg a főoldalt: `https://automationexercise.com/`  
2. **Consent felugró kezelése**: ha megjelenik, kattints a “Consent” gombra  
3. Navigálj a **Signup / Login** oldalra  
4. Ellenőrizd, hogy a **New User Signup** szekció látható  
5. Töltsd ki a **felhasználói adatokat** (név, email) és kattints a Signup gombra  
6. Ellenőrizd, hogy az **Account Information** oldal megjelenik  
7. Töltsd ki az összes kötelező adatot (jelszó, születési dátum, hírlevél, stb.)  
8. Hozd létre a fiókot és ellenőrizd, hogy az **“ACCOUNT CREATED!”** üzenet látható  
9. Kattints a **Continue** gombra és ellenőrizd, hogy a felhasználó **be van jelentkezve**  
10. Töröld a fiókot és ellenőrizd, hogy az **“ACCOUNT DELETED!”** üzenet megjelenik  

---

