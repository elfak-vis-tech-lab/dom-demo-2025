/**
 * Klasa HTMLCounter omogućava kreiranje jednostavnog brojača (counter) u HTML dokumentu.
 * Brojač se sastoji od dve dugmadi (+ i -) i trenutne vrednosti.
 * Omogućava povećavanje i smanjivanje vrednosti i automatsko ažuriranje prikaza.
 */
class HTMLCounter {
	/**
	 * Kreira instancu brojača.
	 * @param {HTMLElement} container - HTML element u koji će brojač biti ubačen.
	 * @param {number} [startValue=0] - Početna vrednost brojača (podrazumevano 0).
	 */
	constructor(container, startValue = 0) {
		/** @type {HTMLElement} - Kontejner u koji će brojač biti renderovan */
		this.container = container;

		/** @type {number} - Trenutna vrednost brojača */
		this.value = startValue;

		/** @type {HTMLElement|null} - Element koji prikazuje trenutnu vrednost brojača */
		this.counterDisplay = null;

		/** @type {HTMLElement|null} - Glavni div element koji sadrži ceo brojač */
		this.counterDiv = null;
	}

	/**
	 * Povećava vrednost brojača za 1 i ažurira prikaz.
	 */
	increment() {
		this.value += 1;
		this.update();
	}

	/**
	 * Smanjuje vrednost brojača za 1 i ažurira prikaz.
	 */
	decrement() {
		this.value -= 1;
		this.update();
	}

	/**
	 * Renderuje brojač u zadati kontejner.
	 * - Kreira glavni div (`counterDiv`) sa klasom "counter".
	 * - Kreira dugmad za povećanje i smanjenje vrednosti.
	 * - Kreira element koji prikazuje trenutnu vrednost (`h4`).
	 * - Postavlja event handlere za klik na dugmad.
	 * - Ako je prethodni brojač postojao, uklanja ga pre renderovanja novog.
	 */
	render() {
		// Ako već postoji prethodni brojač, ukloni ga iz DOM-a
		if (this.counterDiv) {
			this.counterDiv.remove();
		}

		// Kreiranje glavnog div elementa za brojač
		const counterDiv = document.createElement('div');
		counterDiv.classList.add('counter');

		// Kreiranje dugmeta za povećanje
		const incBtn = document.createElement('button');
		incBtn.classList.add('counter-button');
		incBtn.textContent = '+';
		// bind(this) osigurava da "this" unutar increment() pokazuje na instancu klase
		incBtn.onclick = this.increment.bind(this);

		// Kreiranje dugmeta za smanjenje
		const decBtn = document.createElement('button');
		decBtn.classList.add('counter-button');
		decBtn.textContent = '-';
		// Drugi način: koristimo arrow funkciju da zadrži "this" ovog scope-a
		decBtn.onclick = () => {
			this.decrement();
		};

		// Kreiranje prikaza trenutne vrednosti
		this.counterDisplay = document.createElement('h4');
		this.counterDisplay.textContent = this.value;

		// Sastavljanje strukture brojača
		counterDiv.appendChild(decBtn);
		counterDiv.appendChild(this.counterDisplay);
		counterDiv.appendChild(incBtn);

		// Dodavanje brojača u zadati kontejner
		this.container.appendChild(counterDiv);

		// Čuvanje reference na trenutni div brojača
		this.counterDiv = counterDiv;
	}

	/**
	 * Ažurira prikaz brojača postavljanjem nove vrednosti u `counterDisplay`.
	 */
	update() {
		this.counterDisplay.textContent = this.value;
	}
}

export default HTMLCounter;
