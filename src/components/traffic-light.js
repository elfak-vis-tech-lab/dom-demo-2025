/**
 * Klasa HTMLTrafficLight omogućava kreiranje jednostavnog "semafora" u HTML-u.
 * - Semafor je predstavljen kao jedan div element kojem se menja boja pozadine.
 * - Klikom na semafor prelazi se na sledeću boju, u definisanom redosledu.
 */
class HTMLTrafficLight {
	/**
	 * Kreira instancu semafora.
	 * @param {HTMLElement} container - HTML element u koji će semafor biti ubačen.
	 * @param {string[]} [order=['red','yellow','green']] - Redosled boja semafora.
	 */
	constructor(container, order = ['red', 'yellow', 'green']) {
		/** @type {HTMLElement} - Kontejner u koji se renderuje semafor */
		this.container = container;

		/** @type {HTMLElement|null} - Glavni div element koji predstavlja semafor */
		this.light = null;

		/** @type {string[]} - Redosled boja kroz koje semafor prolazi */
		this.order = order;

		/** @type {number} - Trenutni indeks stanja semafora (početno 0) */
		this.state = 0;
	}

	/**
	 * Renderuje semafor u zadati kontejner.
	 * - Ako već postoji prethodni semafor, uklanja ga.
	 * - Kreira novi div sa klasom "traffic-light".
	 * - Dodaje event handler na klik (prelazak u sledeće stanje).
	 * - Ažurira izgled semafora pozivanjem metode `update()`.
	 */
	render() {
		// Ako postoji prethodni semafor, ukloni ga iz DOM-a
		if (this.light) {
			this.light.remove();
		}

		// Kreiranje glavnog div elementa za semafor
		this.light = document.createElement('div');
		this.light.classList.add('traffic-light');

		// Klik na semafor menja njegovo stanje
		this.light.onclick = this.nextState.bind(this);

		// Ubacivanje semafora u kontejner
		this.container.appendChild(this.light);

		// Prvo ažuriranje prikaza
		this.update();
	}

	/**
	 * Ažurira izgled semafora prema trenutnom stanju.
	 * - Boja pozadine div-a postavlja se na boju koja odgovara trenutnom indeksu u `order`.
	 */
	update() {
		const bgColor = this.order[this.state];
		this.light.style.backgroundColor = bgColor;
	}

	/**
	 * Prelazi na sledeće stanje semafora.
	 * - Inkrementira indeks stanja (`state`).
	 * - Ako je indeks veći od poslednjeg, vraća se na 0 (moduo operacija).
	 * - Nakon promene stanja, osvežava prikaz.
	 */
	nextState() {
		this.state += 1;
		this.state = this.state % this.order.length;
		this.update();
	}
}

export default HTMLTrafficLight;
