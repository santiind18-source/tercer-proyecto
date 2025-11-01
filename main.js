// main.js

document.addEventListener('DOMContentLoaded', () => {
    // 1. Array de datos propios (temática de One Piece)
    const onePieceData = [
        "Luffy", "Zoro", "Nami", "Usopp", "Sanji", "Chopper", "Robin", "Franky", "Brook", "Jinbe",
        "Going Merry", "Thousand Sunny", "Grand Line", "Red Line", "East Blue", "West Blue", "North Blue", "South Blue",
        "Fruta Gomu Gomu", "Fruta Mera Mera", "Fruta Hito Hito", "Fruta Yami Yami", "Fruta Ope Ope",
        "Shanks", "Gol D. Roger", "Barbanegra", "Kaido", "Big Mom", "Akainu", "Kizaru", "Aokiji",
        "Marineford", "Dressrosa", "Wano", "Enies Lobby", "Alabasta", "Impel Down",
        "Nakama", "Pirata", "Marina", "Yonko", "Shichibukai", "Revolucionario",
        "Haki", "Raftel", "Tesoro", "One Piece"
    ];

    // 2. Capturar elementos del DOM
    const searchInput = document.querySelector('.search-bar input[type="text"]');
    const searchButton = document.querySelector('.search-button');
    const searchContainer = document.querySelector('.search-container'); // Para añadir los resultados

    // Crear un contenedor para los resultados de búsqueda
    const searchResultsDiv = document.createElement('div');
    searchResultsDiv.classList.add('search-results');
    searchResultsDiv.style.marginTop = '20px';
    searchResultsDiv.style.backgroundColor = 'rgba(0, 0, 0, 0.7)';
    searchResultsDiv.style.padding = '15px 25px';
    searchResultsDiv.style.borderRadius = '15px';
    searchResultsDiv.style.width = '90%';
    searchResultsDiv.style.maxWidth = '600px';
    searchResultsDiv.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.4)';
    searchResultsDiv.style.color = '#fff';
    searchResultsDiv.style.textAlign = 'center';
    searchResultsDiv.style.display = 'none'; // Oculto por defecto
    searchContainer.appendChild(searchResultsDiv);

    // Función para realizar la búsqueda
    const performSearch = () => {
        const searchTerm = searchInput.value.toLowerCase().trim();
        searchResultsDiv.innerHTML = ''; // Limpiar resultados anteriores

        if (searchTerm === '') {
            searchResultsDiv.style.display = 'none';
            return;
        }

        const filteredResults = onePieceData.filter(item =>
            item.toLowerCase().includes(searchTerm)
        );

        if (filteredResults.length > 0) {
            const resultList = document.createElement('ul');
            resultList.style.listStyle = 'none';
            resultList.style.padding = '0';
            resultList.style.margin = '0';

            filteredResults.forEach(result => {
                const listItem = document.createElement('li');
                listItem.textContent = result;
                listItem.style.padding = '8px 0';
                listItem.style.borderBottom = '1px solid rgba(255, 255, 255, 0.2)';
                listItem.style.fontSize = '1.1em';
                listItem.style.color = '#ffc107'; // Amarillo para los resultados
                resultList.appendChild(listItem);
            });
            searchResultsDiv.appendChild(resultList);
            searchResultsDiv.style.display = 'block';
        } else {
            const noResults = document.createElement('p');
            noResults.textContent = `No se encontraron resultados para "${searchTerm}". ¡Intenta con otra cosa, nakama!`;
            noResults.style.color = '#dc3545'; // Rojo para mensaje de no resultados
            noResults.style.fontWeight = 'bold';
            searchResultsDiv.appendChild(noResults);
            searchResultsDiv.style.display = 'block';
        }
    };

    // 3. Manejar el evento clic en el botón de búsqueda
    searchButton.addEventListener('click', performSearch);

    // Opcional: Permitir búsqueda al presionar Enter en el input
    searchInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            performSearch();
        }
    });

    // Opcional: Vaciar resultados cuando el input está vacío
    searchInput.addEventListener('input', () => {
        if (searchInput.value.trim() === '') {
            searchResultsDiv.style.display = 'none';
        }
    });

    // Deshabilita el botón de micro (no hay funcionalidad de voz implementada)
    const micButton = document.querySelector('.mic-button');
    if (micButton) {
        micButton.addEventListener('click', () => {
            alert('¡La búsqueda por voz aún está en el Grand Line! Prueba escribiendo tu búsqueda.');
        });
    }

});