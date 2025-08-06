
# DOM Demonstracija

Ovaj projekat prikazuje osnovne manipulacije **DOM-om (Document Object Model)** u JavaScript-u kroz nekoliko primera:  
1. Kreiranje i uklanjanje HTML elemenata.  
2. Upravljanje klasama i stilovima elemenata.  
3. Dodavanje **event handler-a** za interakciju korisnika.  
4. Kreiranje **reusable komponenti** pomoću klasa u JavaScript-u.  


## Funkcionalnosti

- **Manipulacija DOM-a**:  
  - Dodavanje i uklanjanje elemenata (`createElement`, `appendChild`, `remove`)  
  - Pristupanje elementima preko `getElementById`, `querySelector`, `querySelectorAll`  
  - Menjanje sadržaja (`innerHTML`, `textContent`)  
  - Rad sa klasama (`classList.add`, `classList.remove`)  

- **Event handling**:  
  - Klik na dugme (`onclick`, `addEventListener`)  
  - Klik na stranicu za kreiranje tačkica (`small-dot`)  
  - Promena vrednosti u `<input>` polju (`onchange`)  

- **Komponente**:
  1. **HTMLCounter**  
     - Brojač sa dugmadima `+` i `-`  
     - Dinamičko renderovanje i ažuriranje vrednosti  
  2. **HTMLTrafficLight**  
     - Simulacija semafora koji menja boje na klik  
     - Moguće definisati proizvoljan redosled boja  
