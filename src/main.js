import HTMLCounter from './components/counter.js'; // Importovanje HTMLCounter klase
import HTMLTrafficLight from './components/traffic-light.js';

// NAPOMENA: za importovanje je neophodno napisati type='module' u <script> tag-u u index.html

/**
 *  DOM (Document Object Model) - Osnovne operacije
 *
 *  DOM je model koji predstavlja HTML dokument kao objektnu strukturu.
 *  Svaki element, atribut i tekst u HTML dokumentu je predstavljen kao objekat.
 *  DOM omogućava dinamičko menjanje sadržaja, strukture i stilova web stranica.
 */

// DOM-u se pristupa korišćenjem ključne reči document
console.log(document.body.children); // svi direktni potomci body elementa
const paragraf = document.body.children[1]; // uzimamo drugi element (u našem primeru - to je paragraf)
console.log(paragraf.innerHTML); // innerHTML vraća HTML sadržaj elementa
console.log(paragraf.textContent); // textContent vraća tekstualni sadržaj elementa

// getElementById vraća element sa određenim ID-jem (bez #)
const inputEl = document.getElementById('primer-polja');
console.log(inputEl);

// querySelector vraća prvi element koji odgovara CSS selektoru
const myDiv = document.querySelector('.box');
console.log(myDiv);

// querySelectorAll vraća sve elemente koji odgovaraju CSS selektoru
const myDivs = document.querySelectorAll('.box');
console.log(myDivs);

// Uklanjanje elementa iz DOM-a (noviji, preporučeni način)
// myDiv.remove();

// Uklanjanje elementa iz DOM-a (stari način)
//document.body.removeChild(myDiv);

// Kreiranje novog elementa i dodavanje u DOM
const newDiv = document.createElement('div');
myDiv.appendChild(newDiv);

// Dodeljivanje klase elementu (način 1)
// newDiv.className='mini-box';

// Dodeljivanje klase elementu (način 2, preporučeno)
newDiv.classList.add('mini-box');
newDiv.classList.add('rounded');
newDiv.classList.remove('rounded');

// Definisanje event handler-a za klik na dugme
/**
 * Event handler je funkcija koja se izvršava kada se dogodi određeni događaj (npr. klik na dugme).
 * U ovom slučaju, onButtonClick se izvršava kada korisnik klikne na dugme.
 * Event objekat sadrži informacije o događaju, kao što su tip događaja, meta podaci i target element.
 * target element je element na kojem je događaj nastao (u ovom slučaju, dugme koje je korisnik kliknuo).
 *
 * Event handleri se često nazivaju onSendButtonClick, onEmailChange, onImageHover itd.
 */
function onButtonClick(event) {
	console.log(`Button ${event.target.textContent} clicked`);
	console.log(event);
}

const myButton = document.getElementById('my-button');

// Dodeljivanje event handler-a dugmetu (način 1 - postavljanje onclick svojstva)
myButton.onclick = onButtonClick;

// Dodeljivanje event handler-a dugmetu (način 2 - addEventListener)
// myButton.addEventListener('click',onButtonClick);

// Dodeljivanje event handler-a dugmetu (način 3 - inline event handler, ne preporučuje se)
// Pogledati html fajl index.html (dugme my-button-2)

// Kako uzeti input od korisnika
inputEl.onchange = function () {
	console.log(parseFloat(inputEl.value));
};

// ############################################################################

/**
 * PRIMER 1: Iscrtavanje tačkica na klik korisnika
 *
 * Kada korisnik klikne na bilo koji deo stranice, kreira se nova tačkica na mestu klika.
 * Ideja je da se kreira novi element (div) koji predstavlja tačkicu i doda u body.
 * Tačkica će biti mala i kružnog oblika, a pozicija će biti određena koordinatama klika.
 * Koristi se event objekat da bi se dobile koordinate klika (event.x i event.y).
 * Klasa small-dot postavlja position: fixed; da bi tačkica ostala na mestu klika.
 *
 */
function onUserClick(event) {
	const dot = document.createElement('div');
	dot.classList.add('small-dot');
	dot.style.top = `${event.y}px`;
	dot.style.left = `${event.x}px`;
	document.body.appendChild(dot);
}

// document.body.addEventListener('click', onUserClick);

// #############################################################################

/**
 * PRIMER 2: Brojač 
 * 
 * Pogledati fajl src/components/counter.js
 */

const cnt = new HTMLCounter(document.body, 3);
cnt.render();
// Višestruko pozivanje render metode će ponovo iscrtati isti brojač
// bez izazivanja grešaka ili nepredvidjenog ponašanja
cnt.render();
cnt.render();

// Kreiranje klase smo napravili reusable komponentu koja može da se koristi više puta
const cnt2 = new HTMLCounter(document.body, 3);
cnt2.render();

// Može se dodavati unutar proizvoljnog kontejnera
const cnt3 = new HTMLCounter(myDiv, 3);
cnt3.render();

// #############################################################################

/**
 * PRIMER 3: Semafor
 *
 * Pogledati fajl src/components/traffic-light.js
 */

// Semafor za vozila
const trafficLight = new HTMLTrafficLight(document.body);
trafficLight.render();

// Semafor za pešake (samo dva stanja, početno stanje je zeleno)
const pedestrianLight = new HTMLTrafficLight(document.body, ['green', 'red']);
pedestrianLight.render();
