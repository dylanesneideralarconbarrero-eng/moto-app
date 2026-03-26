document.addEventListener('DOMContentLoaded', () => {
    // Modal (ventana emergente)
    const modal = document.getElementById('app-modal');
    const modalText = document.getElementById('modal-text');
    const modalClose = document.getElementById('modal-close');

    function showModal(message) {
        modalText.textContent = message;
        modal.style.display = 'block';
    }

    function hideModal() {
        modal.style.display = 'none';
    }

    modalClose.addEventListener('click', hideModal);
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            hideModal();
        }
    });

    // Tab functionality
    window.openTab = (tabName) => {
        const tabContents = document.querySelectorAll('.tab-content');
        const tabButtons = document.querySelectorAll('.tab-button');

        tabContents.forEach(content => content.classList.remove('active'));
        tabButtons.forEach(button => button.classList.remove('active'));

        document.getElementById(tabName).classList.add('active');
        event.target.classList.add('active');
    };

    // Inspección Técnica
    const inspeccionForm = document.getElementById('inspeccion-form');
    const inspeccionDate = document.getElementById('inspeccion-date');
    const inspeccionInterval = document.getElementById('inspeccion-interval');
    const inspeccionStatus = document.getElementById('inspeccion-status');

    let inspeccionData = JSON.parse(localStorage.getItem('inspeccionData')) || {};

    function saveInspeccion() {
        localStorage.setItem('inspeccionData', JSON.stringify(inspeccionData));
    }

    function checkInspeccion() {
        if (inspeccionData.date) {
            const lastDate = new Date(inspeccionData.date);
            const intervalMonths = inspeccionData.interval || 12;
            const nextDate = new Date(lastDate);
            nextDate.setMonth(nextDate.getMonth() + intervalMonths);
            const today = new Date();
            const daysUntil = Math.ceil((nextDate - today) / (1000 * 60 * 60 * 24));

            if (daysUntil < 0) {
                inspeccionStatus.innerHTML = `<p class="status-danger">¡La inspección ha vencido! Próxima: ${nextDate.toLocaleDateString()}</p>`;
            } else if (daysUntil < 30) {
                inspeccionStatus.innerHTML = `<p class="status-warning">Próxima inspección en ${daysUntil} días: ${nextDate.toLocaleDateString()}</p>`;
            } else {
                inspeccionStatus.innerHTML = `<p class="status-ok">Próxima inspección: ${nextDate.toLocaleDateString()}</p>`;
            }
        }
    }

    inspeccionForm.addEventListener('submit', (e) => {
        e.preventDefault();
        inspeccionData.date = inspeccionDate.value;
        inspeccionData.interval = parseInt(inspeccionInterval.value);
        saveInspeccion();
        checkInspeccion();
        showModal('Datos de inspección técnica guardados correctamente.');
    });

    if (inspeccionData.date) {
        inspeccionDate.value = inspeccionData.date;
        inspeccionInterval.value = inspeccionData.interval || 12;
        checkInspeccion();
    }

    // Notas inspección
    const inspeccionNoteForm = document.getElementById('inspeccion-note-form');
    const inspeccionNoteInput = document.getElementById('inspeccion-note-input');
    const inspeccionNotesList = document.getElementById('inspeccion-notes');

    let inspeccionNotes = JSON.parse(localStorage.getItem('inspeccionNotes')) || [];

    function saveInspeccionNotes() {
        localStorage.setItem('inspeccionNotes', JSON.stringify(inspeccionNotes));
    }

    function renderInspeccionNotes() {
        inspeccionNotesList.innerHTML = '';
        inspeccionNotes.forEach((note, index) => {
            const li = document.createElement('li');
            li.className = 'note-item';
            li.innerHTML = `${note} <button class="delete-btn" data-index="${index}">Eliminar</button>`;
            inspeccionNotesList.appendChild(li);
        });
        inspeccionNotesList.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.dataset.index, 10);
                inspeccionNotes.splice(idx, 1);
                saveInspeccionNotes();
                renderInspeccionNotes();
                showModal('Nota de inspección eliminada.');
            });
        });
    }

    inspeccionNoteForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const note = inspeccionNoteInput.value.trim();
        if (!note) return;
        inspeccionNotes.push(note);
        saveInspeccionNotes();
        renderInspeccionNotes();
        inspeccionNoteInput.value = '';
        showModal('Nota de inspección agregada.');
    });

    renderInspeccionNotes();

    const clearInspeccionBtn = document.getElementById('clear-inspeccion');
    clearInspeccionBtn.addEventListener('click', () => {
        inspeccionData = {};
        saveInspeccion();
        inspeccionDate.value = '';
        inspeccionInterval.value = 12;
        inspeccionStatus.innerHTML = '';
        inspeccionNotes = [];
        saveInspeccionNotes();
        renderInspeccionNotes();
        showModal('Datos de inspección borrados.');
    });

    // SOAT
    const soatForm = document.getElementById('soat-form');
    const soatExpiry = document.getElementById('soat-expiry');
    const soatStatus = document.getElementById('soat-status');

    let soatData = JSON.parse(localStorage.getItem('soatData')) || {};

    function saveSoat() {
        localStorage.setItem('soatData', JSON.stringify(soatData));
    }

    function checkSoat() {
        if (soatData.expiry) {
            const expiryDate = new Date(soatData.expiry);
            const today = new Date();
            const daysUntil = Math.ceil((expiryDate - today) / (1000 * 60 * 60 * 24));

            if (daysUntil < 0) {
                soatStatus.innerHTML = `<p class="status-danger">¡El SOAT ha vencido!</p>`;
            } else if (daysUntil < 30) {
                soatStatus.innerHTML = `<p class="status-warning">SOAT vence en ${daysUntil} días: ${expiryDate.toLocaleDateString()}</p>`;
            } else {
                soatStatus.innerHTML = `<p class="status-ok">SOAT válido hasta: ${expiryDate.toLocaleDateString()}</p>`;
            }
        }
    }

    soatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        soatData.expiry = soatExpiry.value;
        saveSoat();
        checkSoat();
        showModal('Fecha de SOAT guardada. Te avisaré cuando se esté por vencer.');
    });

    if (soatData.expiry) {
        soatExpiry.value = soatData.expiry;
        checkSoat();
    }

    // Notas SOAT
    const soatNoteForm = document.getElementById('soat-note-form');
    const soatNoteInput = document.getElementById('soat-note-input');
    const soatNotesList = document.getElementById('soat-notes');

    let soatNotes = JSON.parse(localStorage.getItem('soatNotes')) || [];

    function saveSoatNotes() {
        localStorage.setItem('soatNotes', JSON.stringify(soatNotes));
    }

    function renderSoatNotes() {
        soatNotesList.innerHTML = '';
        soatNotes.forEach((note, index) => {
            const li = document.createElement('li');
            li.className = 'note-item';
            li.innerHTML = `${note} <button class="delete-btn" data-index="${index}">Eliminar</button>`;
            soatNotesList.appendChild(li);
        });
        soatNotesList.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.dataset.index, 10);
                soatNotes.splice(idx, 1);
                saveSoatNotes();
                renderSoatNotes();
                showModal('Nota de SOAT eliminada.');
            });
        });
    }

    soatNoteForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const note = soatNoteInput.value.trim();
        if (!note) return;
        soatNotes.push(note);
        saveSoatNotes();
        renderSoatNotes();
        soatNoteInput.value = '';
        showModal('Nota de SOAT agregada.');
    });

    renderSoatNotes();

    const clearSoatBtn = document.getElementById('clear-soat');
    clearSoatBtn.addEventListener('click', () => {
        soatData = {};
        saveSoat();
        soatExpiry.value = '';
        soatStatus.innerHTML = '';
        soatNotes = [];
        saveSoatNotes();
        renderSoatNotes();
        showModal('Datos de SOAT borrados.');
    });

    // Limpiar datos de consumo de combustible
    const clearFuelBtn = document.getElementById('clear-fuel');
    clearFuelBtn.addEventListener('click', () => {
        fuelHistory = [];
        saveFuelHistory();
        renderFuelHistory();
        fuelResult.innerHTML = '';
        tripDistance.value = '';
        fuelUsed.value = '';
        fuelPrice.value = '';

        fuelNotes = [];
        saveFuelNotes();
        renderFuelNotes();

        showModal('Datos de combustible borrados.');
    });

    // Consumo de Combustible
    const fuelForm = document.getElementById('fuel-form');
    const tripDistance = document.getElementById('trip-distance');
    const fuelUsed = document.getElementById('fuel-used');
    const fuelPrice = document.getElementById('fuel-price');
    const fuelResult = document.getElementById('fuel-result');
    const fuelList = document.getElementById('fuel-list');

    let fuelHistory = JSON.parse(localStorage.getItem('fuelHistory')) || [];

    function saveFuelHistory() {
        localStorage.setItem('fuelHistory', JSON.stringify(fuelHistory));
    }

    function renderFuelHistory() {
        fuelList.innerHTML = '';
        fuelHistory.forEach((entry, index) => {
            const li = document.createElement('li');
            li.textContent = `${entry.date}: ${entry.consumption} L/100km - Distancia: ${entry.distance} km, Combustible: ${entry.fuel} L, Coste: €${entry.cost}`;
            fuelList.appendChild(li);
        });
    }

    fuelForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const distance = parseFloat(tripDistance.value);
        const fuel = parseFloat(fuelUsed.value);
        const price = parseFloat(fuelPrice.value);
        const consumption = (fuel / distance) * 100;
        const cost = fuel * price;

        fuelResult.innerHTML = `<p>Consumo: ${consumption.toFixed(2)} L/100km</p><p>Coste del recorrido: €${cost.toFixed(2)}</p>`;

        fuelHistory.push({
            date: new Date().toLocaleDateString(),
            distance,
            fuel,
            price: price.toFixed(2),
            consumption: consumption.toFixed(2),
            cost: cost.toFixed(2)
        });
        saveFuelHistory();
        renderFuelHistory();
        showModal(`Recorrido calculado: €${cost.toFixed(2)}, consumo ${consumption.toFixed(2)} L/100km`);
        tripDistance.value = '';
        fuelUsed.value = '';
        fuelPrice.value = '';
    });

    renderFuelHistory();

    // Notas de combustible
    const fuelNoteForm = document.getElementById('fuel-note-form');
    const fuelNoteInput = document.getElementById('fuel-note-input');
    const fuelNotesList = document.getElementById('fuel-notes');

    let fuelNotes = JSON.parse(localStorage.getItem('fuelNotes')) || [];

    function saveFuelNotes() {
        localStorage.setItem('fuelNotes', JSON.stringify(fuelNotes));
    }

    function renderFuelNotes() {
        fuelNotesList.innerHTML = '';
        fuelNotes.forEach((note, index) => {
            const li = document.createElement('li');
            li.className = 'note-item';
            li.innerHTML = `${note} <button class="delete-btn" data-index="${index}">Eliminar</button>`;
            fuelNotesList.appendChild(li);
        });
        fuelNotesList.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.dataset.index, 10);
                fuelNotes.splice(idx, 1);
                saveFuelNotes();
                renderFuelNotes();
                showModal('Nota de combustible eliminada.');
            });
        });
    }

    fuelNoteForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const note = fuelNoteInput.value.trim();
        if (!note) return;
        fuelNotes.push(note);
        saveFuelNotes();
        renderFuelNotes();
        fuelNoteInput.value = '';
        showModal('Nota de combustible agregada.');
    });

    renderFuelNotes();

    // Cambio de Aceite
    const oilForm = document.getElementById('oil-form');
    const lastOilChange = document.getElementById('last-oil-change');
    const currentKm = document.getElementById('current-km');
    const oilInterval = document.getElementById('oil-interval');
    const oilStatus = document.getElementById('oil-status');

    let oilData = JSON.parse(localStorage.getItem('oilData')) || {};

    function saveOil() {
        localStorage.setItem('oilData', JSON.stringify(oilData));
    }

    function checkOil() {
        if (oilData.lastChange && oilData.interval) {
            const lastKm = parseInt(oilData.lastChange);
            const currKm = parseInt(currentKm.value) || lastKm;
            const interval = parseInt(oilData.interval);
            const kmSinceChange = currKm - lastKm;
            const kmUntilChange = interval - kmSinceChange;

            if (kmUntilChange <= 0) {
                oilStatus.innerHTML = `<p class="status-danger">¡Es hora de cambiar el aceite! Han pasado ${kmSinceChange} km desde el último cambio.</p>`;
            } else if (kmUntilChange < 500) {
                oilStatus.innerHTML = `<p class="status-warning">Próximo cambio en ${kmUntilChange} km.</p>`;
            } else {
                oilStatus.innerHTML = `<p class="status-ok">Aceite OK. Próximo cambio en ${kmUntilChange} km.</p>`;
            }
        }
    }

    oilForm.addEventListener('submit', (e) => {
        e.preventDefault();
        oilData.lastChange = lastOilChange.value;
        oilData.interval = oilInterval.value;
        saveOil();
        checkOil();
        showModal('Datos de aceite guardados. Verifica el estado cuando te indique la app.');
    });

    if (oilData.lastChange) {
        lastOilChange.value = oilData.lastChange;
        oilInterval.value = oilData.interval || 5000;
        checkOil();
    }

    // Notas de aceite
    const oilNoteForm = document.getElementById('oil-note-form');
    const oilNoteInput = document.getElementById('oil-note-input');
    const oilNotesList = document.getElementById('oil-notes');

    let oilNotes = JSON.parse(localStorage.getItem('oilNotes')) || [];

    function saveOilNotes() {
        localStorage.setItem('oilNotes', JSON.stringify(oilNotes));
    }

    function renderOilNotes() {
        oilNotesList.innerHTML = '';
        oilNotes.forEach((note, index) => {
            const li = document.createElement('li');
            li.className = 'note-item';
            li.innerHTML = `${note} <button class="delete-btn" data-index="${index}">Eliminar</button>`;
            oilNotesList.appendChild(li);
        });
        oilNotesList.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.dataset.index, 10);
                oilNotes.splice(idx, 1);
                saveOilNotes();
                renderOilNotes();
                showModal('Nota de aceite eliminada.');
            });
        });
    }

    oilNoteForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const note = oilNoteInput.value.trim();
        if (!note) return;
        oilNotes.push(note);
        saveOilNotes();
        renderOilNotes();
        oilNoteInput.value = '';
        showModal('Nota de aceite agregada.');
    });

    renderOilNotes();

    const clearOilBtn = document.getElementById('clear-oil');
    clearOilBtn.addEventListener('click', () => {
        oilData = {};
        saveOil();
        lastOilChange.value = '';
        currentKm.value = '';
        oilInterval.value = '5000';
        oilStatus.innerHTML = '';

        oilNotes = [];
        saveOilNotes();
        renderOilNotes();

        showModal('Datos de aceite borrados.');
    });

    currentKm.addEventListener('input', checkOil);
});

// Registro del Service Worker para PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('Service Worker registrado con éxito:', registration);
            })
            .catch(error => {
                console.log('Error al registrar Service Worker:', error);
            });
    });
}