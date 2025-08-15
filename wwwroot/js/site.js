// Please see documentation at https://learn.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.


// Lista de 100 razas de perros con datos ficticios
const dogBreeds = [
	"Affenpinscher", "Afghan Hound", "Airedale Terrier", "Akita", "Alaskan Malamute", "American Bulldog", "American Eskimo Dog", "American Foxhound", "American Pit Bull Terrier", "American Staffordshire Terrier",
	"Anatolian Shepherd Dog", "Australian Cattle Dog", "Australian Shepherd", "Australian Terrier", "Basenji", "Basset Hound", "Beagle", "Bearded Collie", "Beauceron", "Bedlington Terrier",
	"Belgian Malinois", "Belgian Sheepdog", "Belgian Tervuren", "Bernese Mountain Dog", "Bichon Frise", "Black and Tan Coonhound", "Black Russian Terrier", "Bloodhound", "Border Collie", "Border Terrier",
	"Borzoi", "Boston Terrier", "Bouvier des Flandres", "Boxer", "Boykin Spaniel", "Briard", "Brittany", "Brussels Griffon", "Bull Terrier", "Bulldog",
	"Bullmastiff", "Cairn Terrier", "Canaan Dog", "Cane Corso", "Cardigan Welsh Corgi", "Cavalier King Charles Spaniel", "Chesapeake Bay Retriever", "Chihuahua", "Chinese Crested", "Chinese Shar-Pei",
	"Chow Chow", "Clumber Spaniel", "Cockapoo", "Cocker Spaniel", "Collie", "Coonhound", "Corgi", "Curly-Coated Retriever", "Dachshund", "Dalmatian",
	"Dandie Dinmont Terrier", "Doberman Pinscher", "Dogo Argentino", "Dogue de Bordeaux", "Dutch Shepherd", "English Bulldog", "English Cocker Spaniel", "English Foxhound", "English Setter", "English Springer Spaniel",
	"English Toy Spaniel", "Entlebucher Mountain Dog", "Eskimo Dog", "Field Spaniel", "Finnish Spitz", "Flat-Coated Retriever", "French Bulldog", "German Pinscher", "German Shepherd Dog", "German Shorthaired Pointer",
	"German Wirehaired Pointer", "Giant Schnauzer", "Glen of Imaal Terrier", "Goldador", "Golden Retriever", "Gordon Setter", "Great Dane", "Great Pyrenees", "Greater Swiss Mountain Dog", "Greyhound",
	"Harrier", "Havanese", "Irish Setter", "Irish Terrier", "Irish Water Spaniel", "Irish Wolfhound", "Italian Greyhound", "Jack Russell Terrier", "Japanese Chin", "Keeshond"
];

// Generar datos ficticios para cada raza
function getFakeDogData(name) {
		// Datos aleatorios para ejemplo
		const peso = (Math.random() * 40 + 5).toFixed(1) + ' kg';
		const tamano = (Math.random() * 50 + 20).toFixed(1) + ' cm';
		const edad = Math.floor(Math.random() * 15 + 1) + ' años';
		return { nombre: name, peso, tamano, edad };
}

const itemsPerPage = 10;
let currentPage = 1;

function renderList(page) {
	const list = document.getElementById('dog-breed-list');
	list.innerHTML = '';
	const start = (page - 1) * itemsPerPage;
	const end = start + itemsPerPage;
	const breedsToShow = dogBreeds.slice(start, end);
	breedsToShow.forEach(breed => {
		const data = getFakeDogData(breed);
		const li = document.createElement('li');
		li.className = 'list-group-item';
		li.innerHTML = `<strong>Nombre:</strong> ${data.nombre} <br>
						<strong>Peso:</strong> ${data.peso} <br>
						<strong>Tamaño:</strong> ${data.tamano} <br>
						<strong>Edad:</strong> ${data.edad}`;
		list.appendChild(li);
	});
}

function renderPagination() {
	const totalPages = Math.ceil(dogBreeds.length / itemsPerPage);
	const pagination = document.getElementById('pagination');
	pagination.innerHTML = '';
	for (let i = 1; i <= totalPages; i++) {
		const li = document.createElement('li');
		li.className = 'page-item' + (i === currentPage ? ' active' : '');
		const a = document.createElement('a');
		a.className = 'page-link';
		a.href = '#';
		a.textContent = i;
		a.addEventListener('click', function(e) {
			e.preventDefault();
			currentPage = i;
			renderList(currentPage);
			renderPagination();
		});
		li.appendChild(a);
		pagination.appendChild(li);
	}
}

document.addEventListener('DOMContentLoaded', function() {
	renderList(currentPage);
	renderPagination();
});
