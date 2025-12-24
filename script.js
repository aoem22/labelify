// labelDefinitions is now global from labels.js

// --- Localization ---
const translations = {
    en: {
        section_upload: "Data Source",
        upload_text: "Drag & drop Shopify CSV",
        section_config: "Label Format",
        label_manufacturer: "Manufacturer",
        label_type: "Label Type",
        select_placeholder: "Select...",
        section_designer: "Design Options",
        font_family: "Font",
        font_size: "Font Size",
        font_bold: "Bold Text",
        text_align: "Text Alignment",
        align_left: "Left",
        align_center: "Center",
        align_right: "Right",
        show_versand_an: 'Show "Ship To:"',
        include_country: "Include Country",
        show_sender: "Sender Address",
        select_mode: "Label Selection",
        mode_sequential: "Sequential (set start)",
        mode_manual: "Manual (click to toggle)",
        btn_generate: "Export PDF",
        btn_print: "Print",
        section_preview: "Preview",
        preview_hint: "Click label to set start position",
        preview_hint_manual: "Click labels to select/deselect",
        preview_placeholder: "Upload CSV & select label type to begin",
        preview_info: "{count} labels | Page {page} | Start: #{start}",
        preview_info_manual: "{selected}/{count} labels selected",
        skipped: "Skip",
        error_csv: "Error parsing CSV file.",
        versand_an: "Ship To:",
        data_source_type: "Source Type",
        source_csv: "CSV Upload",
        source_sample: "Sample Data",
        source_manual: "Manual Entry",
        load_sample: "Load Sample Data",
        manual_name: "Name",
        manual_address1: "Address Line 1",
        manual_address2: "Address Line 2",
        manual_zip: "ZIP",
        manual_city: "City",
        manual_country: "Country",
        manual_quantity: "Quantity",
        add_address: "Add Address",
        clear_all: "Clear All",
        sample_loaded: "Sample data loaded ({count} addresses)"
    },
    de: {
        section_upload: "Datenquelle",
        upload_text: "Shopify CSV hier ablegen",
        section_config: "Etikettenformat",
        label_manufacturer: "Hersteller",
        label_type: "Etikettentyp",
        select_placeholder: "Auswählen...",
        section_designer: "Gestaltung",
        font_family: "Schriftart",
        font_size: "Schriftgröße",
        font_bold: "Fettgedruckt",
        text_align: "Textausrichtung",
        align_left: "Links",
        align_center: "Zentriert",
        align_right: "Rechts",
        show_versand_an: '"Versand An:" anzeigen',
        include_country: "Land anzeigen",
        show_sender: "Absenderadresse",
        select_mode: "Etikettenauswahl",
        mode_sequential: "Fortlaufend (Startposition)",
        mode_manual: "Manuell (einzeln auswählen)",
        btn_generate: "PDF Export",
        btn_print: "Drucken",
        section_preview: "Vorschau",
        preview_hint: "Etikett anklicken für Startposition",
        preview_hint_manual: "Etiketten anklicken zum Auswählen",
        preview_placeholder: "CSV hochladen & Etikettentyp wählen",
        preview_info: "{count} Etiketten | Seite {page} | Start: #{start}",
        preview_info_manual: "{selected}/{count} Etiketten ausgewählt",
        skipped: "Leer",
        error_csv: "Fehler beim Lesen der CSV.",
        versand_an: "Versand An:",
        data_source_type: "Quellentyp",
        source_csv: "CSV-Upload",
        source_sample: "Beispieldaten",
        source_manual: "Manuelle Eingabe",
        load_sample: "Beispieldaten laden",
        manual_name: "Name",
        manual_address1: "Adresszeile 1",
        manual_address2: "Adresszeile 2",
        manual_zip: "PLZ",
        manual_city: "Stadt",
        manual_country: "Land",
        manual_quantity: "Anzahl",
        add_address: "Adresse hinzufügen",
        clear_all: "Alle löschen",
        sample_loaded: "Beispieldaten geladen ({count} Adressen)"
    }
};

let currentLang = 'en';

// --- State ---
let currentCSVData = [];
let selectedManufacturer = '';
let selectedLabelType = null;
let startPosition = 0;
let selectMode = 'sequential';
let selectedSlots = new Set();

// --- DOM Elements ---
const dropZone = document.getElementById('drop-zone');
const fileInput = document.getElementById('file-input');
const fileInfo = document.getElementById('file-info');
const manufacturerSelect = document.getElementById('manufacturer-select');
const labelTypeSelect = document.getElementById('label-type-select');
const generateBtn = document.getElementById('generate-btn');
const previewArea = document.getElementById('preview-area');
const langSelect = document.getElementById('lang-select');

// Designer Inputs
const fontFamilySelect = document.getElementById('font-family');
const fontSizeInput = document.getElementById('font-size');
const fontSizeVal = document.getElementById('font-size-val');
const fontBoldInput = document.getElementById('font-bold');
const textAlignSelect = document.getElementById('text-align');
const showVersandAnInput = document.getElementById('show-versand-an');
const includeCountryInput = document.getElementById('include-country');
const showSenderInput = document.getElementById('show-sender');
const senderTextInput = document.getElementById('sender-text');
const senderInputGroup = document.getElementById('sender-input-group');
const printBtn = document.getElementById('print-btn');
const previewInfo = document.getElementById('preview-info');
const selectModeSelect = document.getElementById('select-mode');

// Data source elements
const dataSourceSelect = document.getElementById('data-source-select');
const csvUploadSection = document.getElementById('csv-upload-section');
const sampleDataSection = document.getElementById('sample-data-section');
const manualEntrySection = document.getElementById('manual-entry-section');
const loadSampleBtn = document.getElementById('load-sample-btn');
const sampleInfo = document.getElementById('sample-info');
const addManualBtn = document.getElementById('add-manual-btn');
const manualList = document.getElementById('manual-list');
const manualNameInput = document.getElementById('manual-name');
const manualAddress1Input = document.getElementById('manual-address1');
const manualAddress2Input = document.getElementById('manual-address2');
const manualZipInput = document.getElementById('manual-zip');
const manualCityInput = document.getElementById('manual-city');
const manualCountryInput = document.getElementById('manual-country');
const manualQuantityInput = document.getElementById('manual-quantity');

// --- Initialization ---
function init() {
    populateManufacturers();
    setupEventListeners();
    applyLanguage(currentLang);
}

function applyLanguage(lang) {
    currentLang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });
    if (senderTextInput) senderTextInput.placeholder = lang === 'de' ? "z.B. Mein Shop, Musterstraße 1, Berlin" : "e.g. My Shop, Street 1, City";
}

function populateManufacturers() {
    Object.keys(labelDefinitions).forEach(key => {
        const option = document.createElement('option');
        option.value = key;
        option.textContent = labelDefinitions[key].name;
        manufacturerSelect.appendChild(option);
    });
}

function setupEventListeners() {
    // Language
    langSelect.addEventListener('change', (e) => applyLanguage(e.target.value));

    // File Upload
    dropZone.addEventListener('click', () => fileInput.click());
    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('drag-over');
    });
    dropZone.addEventListener('dragleave', () => dropZone.classList.remove('drag-over'));
    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.classList.remove('drag-over');
        const file = e.dataTransfer.files[0];
        if (file && (file.type === 'text/csv' || file.name.endsWith('.csv'))) handleFile(file);
    });
    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) handleFile(file);
    });

    // Configuration
    manufacturerSelect.addEventListener('change', (e) => {
        selectedManufacturer = e.target.value;
        populateLabelTypes();
        updatePreview();
    });

    labelTypeSelect.addEventListener('change', (e) => {
        const typeId = e.target.value;
        if (selectedManufacturer && typeId) {
            selectedLabelType = labelDefinitions[selectedManufacturer].formats.find(f => f.id === typeId);
            const hasData = currentCSVData.length > 0;
            generateBtn.disabled = !hasData;
            printBtn.disabled = !hasData;
            updatePreview();
        } else {
            selectedLabelType = null;
            generateBtn.disabled = true;
            printBtn.disabled = true;
        }
    });

    // Designer
    fontFamilySelect.addEventListener('change', updatePreview);
    fontSizeInput.addEventListener('input', (e) => {
        fontSizeVal.textContent = `${e.target.value}pt`;
        updatePreview();
    });
    fontBoldInput.addEventListener('change', updatePreview);
    textAlignSelect.addEventListener('change', updatePreview);
    showVersandAnInput.addEventListener('change', updatePreview);
    includeCountryInput.addEventListener('change', updatePreview);

    showSenderInput.addEventListener('change', (e) => {
        senderInputGroup.style.display = e.target.checked ? 'block' : 'none';
        updatePreview();
    });
    senderTextInput.addEventListener('input', updatePreview);

    // Select mode
    selectModeSelect.addEventListener('change', (e) => {
        selectMode = e.target.value;
        if (selectMode === 'manual') {
            initializeManualSelection();
        }
        updatePreview();
    });

    // Generate & Print
    generateBtn.addEventListener('click', generatePDF);
    printBtn.addEventListener('click', printLabels);

    // Data source switching
    dataSourceSelect.addEventListener('change', (e) => {
        const source = e.target.value;
        csvUploadSection.style.display = source === 'csv' ? 'block' : 'none';
        sampleDataSection.style.display = source === 'sample' ? 'block' : 'none';
        manualEntrySection.style.display = source === 'manual' ? 'block' : 'none';

        if (source !== 'csv') {
            fileInfo.style.display = 'none';
        }
        if (source !== 'sample') {
            sampleInfo.style.display = 'none';
        }
    });

    // Sample data
    loadSampleBtn.addEventListener('click', loadSampleData);

    // Manual entry
    addManualBtn.addEventListener('click', addManualAddress);
}

function initializeManualSelection() {
    if (!selectedLabelType || !currentCSVData.length) return;

    const { cols, rows } = selectedLabelType;
    const totalSlots = cols * rows;

    selectedSlots.clear();
    for (let i = 0; i < Math.min(currentCSVData.length, totalSlots); i++) {
        selectedSlots.add(i);
    }
}

function populateLabelTypes() {
    labelTypeSelect.innerHTML = `<option value="">${translations[currentLang].select_placeholder}</option>`;
    labelTypeSelect.disabled = !selectedManufacturer;

    if (selectedManufacturer) {
        labelDefinitions[selectedManufacturer].formats.forEach(format => {
            const option = document.createElement('option');
            option.value = format.id;
            option.textContent = format.name;
            labelTypeSelect.appendChild(option);
        });
    }
}

function handleFile(file) {
    fileInfo.textContent = `Loaded: ${file.name}`;
    fileInfo.style.display = 'block';

    Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
            currentCSVData = results.data.filter(row => {
                const shippingName = row['Shipping Name'] || '';
                const shippingAddress = row['Shipping Address1'] || '';
                return shippingName.trim() !== '' && shippingAddress.trim() !== '';
            });

            fileInfo.textContent = `${file.name} (${currentCSVData.length} orders)`;

            if (selectedLabelType) {
                generateBtn.disabled = false;
                printBtn.disabled = false;
                updatePreview();
            }
        },
        error: (err) => {
            console.error("CSV Error:", err);
            alert(translations[currentLang].error_csv);
        }
    });
}

function cleanZip(zip) {
    if (!zip) return '';
    return zip.toString().replace(/^'/, '');
}

const countryNames = {
    'DE': 'GERMANY',
    'AT': 'AUSTRIA',
    'CH': 'SWITZERLAND',
    'NL': 'NETHERLANDS',
    'BE': 'BELGIUM',
    'FR': 'FRANCE',
    'IT': 'ITALY',
    'ES': 'SPAIN',
    'PL': 'POLAND',
    'CZ': 'CZECH REPUBLIC',
    'DK': 'DENMARK',
    'SE': 'SWEDEN',
    'NO': 'NORWAY',
    'FI': 'FINLAND',
    'GB': 'UNITED KINGDOM',
    'UK': 'UNITED KINGDOM',
    'US': 'UNITED STATES',
    'LU': 'LUXEMBOURG'
};

function getAddressFromRow(row) {
    const name = row['Shipping Name'] || row['Name'] || '';
    const address1 = row['Shipping Address1'] || row['Address1'] || '';
    const address2 = row['Shipping Address2'] || row['Address2'] || '';
    const city = row['Shipping City'] || row['City'] || '';
    const zip = cleanZip(row['Shipping Zip'] || row['Zip'] || '');
    const province = row['Shipping Province'] || row['Province'] || '';
    const country = row['Shipping Country'] || row['Country'] || '';

    const lines = [
        name,
        address1,
        address2,
        `${zip} ${city}`.trim(),
        province
    ];

    if (includeCountryInput.checked && country) {
        lines.push(countryNames[country.toUpperCase()] || country.toUpperCase());
    }

    return lines.filter(line => line && line.trim() !== '');
}

function updatePreviewInfo() {
    if (!selectedLabelType || !currentCSVData.length) {
        previewInfo.textContent = selectMode === 'manual'
            ? translations[currentLang].preview_hint_manual
            : translations[currentLang].preview_hint;
        return;
    }

    if (selectMode === 'manual') {
        let info = translations[currentLang].preview_info_manual
            .replace('{selected}', selectedSlots.size)
            .replace('{count}', currentCSVData.length);
        previewInfo.textContent = info;
    } else {
        const { cols, rows } = selectedLabelType;
        const labelsPerPage = cols * rows;
        const totalPages = Math.ceil((currentCSVData.length + startPosition) / labelsPerPage);

        let info = translations[currentLang].preview_info
            .replace('{count}', currentCSVData.length)
            .replace('{page}', totalPages)
            .replace('{start}', startPosition + 1);

        previewInfo.textContent = info;
    }
}

function updatePreview() {
    if (!selectedLabelType) {
        previewArea.innerHTML = `<div class="preview-placeholder"><p>${translations[currentLang].preview_placeholder}</p></div>`;
        previewInfo.textContent = translations[currentLang].preview_hint;
        return;
    }

    const { width, height, cols, rows, sheetSize, marginTop = 0, marginLeft = 0 } = selectedLabelType;
    const sheetWidth = sheetSize[0];
    const sheetHeight = sheetSize[1];

    const scale = 2.2;

    previewArea.innerHTML = '';

    const sheet = document.createElement('div');
    sheet.className = 'sheet-preview';
    sheet.style.width = `${sheetWidth * scale}px`;
    sheet.style.height = `${sheetHeight * scale}px`;

    const totalLabels = cols * rows;

    updatePreviewInfo();

    const senderText = showSenderInput.checked ? senderTextInput.value : '';
    const textAlign = textAlignSelect.value;
    const showVersandAn = showVersandAnInput.checked;
    const fontFamily = fontFamilySelect.value;

    const fontFamilyCSS = {
        'helvetica': 'Helvetica, Arial, sans-serif',
        'times': 'Times New Roman, Times, serif',
        'courier': 'Courier New, Courier, monospace',
        'arial': 'Arial, Helvetica, sans-serif',
        'georgia': 'Georgia, serif',
        'verdana': 'Verdana, Geneva, sans-serif',
        'tahoma': 'Tahoma, Geneva, sans-serif',
        'trebuchet': 'Trebuchet MS, sans-serif'
    };

    for (let i = 0; i < totalLabels; i++) {
        const col = i % cols;
        const row = Math.floor(i / cols);

        const x = marginLeft + (col * width);
        const y = marginTop + (row * height);

        const labelDiv = document.createElement('div');
        labelDiv.className = 'label-preview';
        labelDiv.style.left = `${x * scale}px`;
        labelDiv.style.top = `${y * scale}px`;
        labelDiv.style.width = `${width * scale}px`;
        labelDiv.style.height = `${height * scale}px`;

        labelDiv.style.fontSize = `${fontSizeInput.value * 0.8}px`;
        labelDiv.style.fontWeight = fontBoldInput.checked ? 'bold' : 'normal';
        labelDiv.style.fontFamily = fontFamilyCSS[fontFamily];
        labelDiv.style.textAlign = textAlign;

        if (selectMode === 'manual') {
            labelDiv.addEventListener('click', () => {
                if (selectedSlots.has(i)) {
                    selectedSlots.delete(i);
                } else if (selectedSlots.size < currentCSVData.length) {
                    selectedSlots.add(i);
                }
                updatePreview();
            });

            if (selectedSlots.has(i)) {
                const selectedBefore = Array.from(selectedSlots).filter(s => s < i).length;
                if (selectedBefore < currentCSVData.length) {
                    const addressLines = getAddressFromRow(currentCSVData[selectedBefore]);
                    let html = '';
                    if (senderText) {
                        html += `<div style="font-size: 8px; text-decoration: underline; margin-bottom: 4px;">${senderText}</div>`;
                    }
                    if (showVersandAn) {
                        html += `<div style="font-size: 8px; margin-bottom: 2px;">${translations[currentLang].versand_an}</div>`;
                    }
                    html += addressLines.join('<br>');
                    labelDiv.innerHTML = html;
                    labelDiv.classList.add('active');
                } else {
                    labelDiv.classList.add('empty');
                }
            } else {
                labelDiv.classList.add('skipped');
                labelDiv.innerHTML = `<span style="font-size:10px">${translations[currentLang].skipped}</span>`;
            }
        } else {
            labelDiv.addEventListener('click', () => {
                startPosition = i;
                updatePreview();
            });

            const dataIndex = i - startPosition;
            if (i < startPosition) {
                labelDiv.classList.add('skipped');
                labelDiv.innerHTML = `<span style="font-size:10px">${translations[currentLang].skipped}</span>`;
            } else if (dataIndex >= 0 && dataIndex < currentCSVData.length) {
                const addressLines = getAddressFromRow(currentCSVData[dataIndex]);
                let html = '';
                if (senderText) {
                    html += `<div style="font-size: 8px; text-decoration: underline; margin-bottom: 4px;">${senderText}</div>`;
                }
                if (showVersandAn) {
                    html += `<div style="font-size: 8px; margin-bottom: 2px;">${translations[currentLang].versand_an}</div>`;
                }
                html += addressLines.join('<br>');
                labelDiv.innerHTML = html;
                labelDiv.classList.add('active');
            } else {
                labelDiv.classList.add('empty');
            }
        }

        sheet.appendChild(labelDiv);
    }

    previewArea.appendChild(sheet);
}

function generatePDF() {
    if (!selectedLabelType || !currentCSVData.length) return;

    const { jsPDF } = window.jspdf;
    const { width, height, cols, rows, sheetSize, marginTop = 0, marginLeft = 0 } = selectedLabelType;

    const doc = new jsPDF({
        orientation: sheetSize[0] > sheetSize[1] ? 'landscape' : 'portrait',
        unit: 'mm',
        format: sheetSize
    });

    const fontSize = parseInt(fontSizeInput.value);
    const isBold = fontBoldInput.checked;
    const fontFamily = fontFamilySelect.value;
    const textAlign = textAlignSelect.value;
    const senderText = showSenderInput.checked ? senderTextInput.value : '';
    const showVersandAn = showVersandAnInput.checked;

    function renderLabel(doc, row, slotIndex) {
        const positionOnPage = slotIndex % (cols * rows);
        const col = positionOnPage % cols;
        const rowNum = Math.floor(positionOnPage / cols);

        let x;
        const padding = 5;
        if (textAlign === 'left') {
            x = marginLeft + (col * width) + padding;
        } else if (textAlign === 'center') {
            x = marginLeft + (col * width) + (width / 2);
        } else {
            x = marginLeft + (col * width) + width - padding;
        }

        let y = marginTop + (rowNum * height) + 8;

        if (senderText) {
            doc.setFontSize(6);
            doc.setFont(fontFamily, "normal");
            doc.text(senderText, x, y, { align: textAlign });
            y += 2;
            const senderWidth = doc.getTextWidth(senderText);
            let lineX = x;
            if (textAlign === 'center') lineX = x - senderWidth / 2;
            else if (textAlign === 'right') lineX = x - senderWidth;
            doc.line(lineX, y, lineX + senderWidth, y);
            y += 3;
        }

        if (showVersandAn) {
            doc.setFontSize(7);
            doc.setFont(fontFamily, "normal");
            doc.text(translations[currentLang].versand_an, x, y, { align: textAlign });
            y += 4;
        }

        const addressLines = getAddressFromRow(row);
        doc.setFontSize(fontSize);
        doc.setFont(fontFamily, isBold ? "bold" : "normal");

        addressLines.forEach(line => {
            doc.text(line, x, y, { align: textAlign });
            y += fontSize * 0.4;
        });
    }

    if (selectMode === 'manual') {
        const sortedSlots = Array.from(selectedSlots).sort((a, b) => a - b);
        sortedSlots.forEach((slotIndex, dataIndex) => {
            if (dataIndex >= currentCSVData.length) return;

            if (dataIndex > 0) {
                const prevSlot = sortedSlots[dataIndex - 1];
                const prevPage = Math.floor(prevSlot / (cols * rows));
                const currPage = Math.floor(slotIndex / (cols * rows));
                if (currPage > prevPage) {
                    for (let p = prevPage + 1; p <= currPage; p++) {
                        doc.addPage(sheetSize);
                    }
                }
            }

            renderLabel(doc, currentCSVData[dataIndex], slotIndex);
        });
    } else {
        let currentLabelIndex = startPosition;

        currentCSVData.forEach((row, index) => {
            if (index > 0 && currentLabelIndex % (cols * rows) === 0) {
                doc.addPage(sheetSize);
            }

            renderLabel(doc, row, currentLabelIndex);
            currentLabelIndex++;
        });
    }

    doc.save('labels.pdf');
}

function printLabels() {
    if (!selectedLabelType || !currentCSVData.length) return;

    const { jsPDF } = window.jspdf;
    const { width, height, cols, rows, sheetSize, marginTop = 0, marginLeft = 0 } = selectedLabelType;

    const doc = new jsPDF({
        orientation: sheetSize[0] > sheetSize[1] ? 'landscape' : 'portrait',
        unit: 'mm',
        format: sheetSize
    });

    const fontSize = parseInt(fontSizeInput.value);
    const isBold = fontBoldInput.checked;
    const fontFamily = fontFamilySelect.value;
    const textAlign = textAlignSelect.value;
    const senderText = showSenderInput.checked ? senderTextInput.value : '';
    const showVersandAn = showVersandAnInput.checked;

    function renderLabel(doc, row, slotIndex) {
        const positionOnPage = slotIndex % (cols * rows);
        const col = positionOnPage % cols;
        const rowNum = Math.floor(positionOnPage / cols);

        let x;
        const padding = 5;
        if (textAlign === 'left') {
            x = marginLeft + (col * width) + padding;
        } else if (textAlign === 'center') {
            x = marginLeft + (col * width) + (width / 2);
        } else {
            x = marginLeft + (col * width) + width - padding;
        }

        let y = marginTop + (rowNum * height) + 8;

        if (senderText) {
            doc.setFontSize(6);
            doc.setFont(fontFamily, "normal");
            doc.text(senderText, x, y, { align: textAlign });
            y += 2;
            const senderWidth = doc.getTextWidth(senderText);
            let lineX = x;
            if (textAlign === 'center') lineX = x - senderWidth / 2;
            else if (textAlign === 'right') lineX = x - senderWidth;
            doc.line(lineX, y, lineX + senderWidth, y);
            y += 3;
        }

        if (showVersandAn) {
            doc.setFontSize(7);
            doc.setFont(fontFamily, "normal");
            doc.text(translations[currentLang].versand_an, x, y, { align: textAlign });
            y += 4;
        }

        const addressLines = getAddressFromRow(row);
        doc.setFontSize(fontSize);
        doc.setFont(fontFamily, isBold ? "bold" : "normal");

        addressLines.forEach(line => {
            doc.text(line, x, y, { align: textAlign });
            y += fontSize * 0.4;
        });
    }

    if (selectMode === 'manual') {
        const sortedSlots = Array.from(selectedSlots).sort((a, b) => a - b);
        sortedSlots.forEach((slotIndex, dataIndex) => {
            if (dataIndex >= currentCSVData.length) return;

            if (dataIndex > 0) {
                const prevSlot = sortedSlots[dataIndex - 1];
                const prevPage = Math.floor(prevSlot / (cols * rows));
                const currPage = Math.floor(slotIndex / (cols * rows));
                if (currPage > prevPage) {
                    for (let p = prevPage + 1; p <= currPage; p++) {
                        doc.addPage(sheetSize);
                    }
                }
            }

            renderLabel(doc, currentCSVData[dataIndex], slotIndex);
        });
    } else {
        let currentLabelIndex = startPosition;

        currentCSVData.forEach((row, index) => {
            if (index > 0 && currentLabelIndex % (cols * rows) === 0) {
                doc.addPage(sheetSize);
            }

            renderLabel(doc, row, currentLabelIndex);
            currentLabelIndex++;
        });
    }

    const pdfBlob = doc.output('blob');
    const pdfUrl = URL.createObjectURL(pdfBlob);
    const printWindow = window.open(pdfUrl, '_blank');

    if (printWindow) {
        printWindow.addEventListener('load', () => {
            printWindow.print();
        });
    }
}

// --- Sample Data ---
const sampleAddresses = [
    { 'Shipping Name': 'Maria Schmidt', 'Shipping Address1': 'Hauptstraße 42', 'Shipping Address2': '', 'Shipping City': 'Berlin', 'Shipping Zip': '10115', 'Shipping Province': '', 'Shipping Country': 'DE' },
    { 'Shipping Name': 'Thomas Müller', 'Shipping Address1': 'Bahnhofstraße 15', 'Shipping Address2': 'Wohnung 3', 'Shipping City': 'München', 'Shipping Zip': '80331', 'Shipping Province': '', 'Shipping Country': 'DE' },
    { 'Shipping Name': 'Anna Weber', 'Shipping Address1': 'Gartenweg 8', 'Shipping Address2': '', 'Shipping City': 'Hamburg', 'Shipping Zip': '20095', 'Shipping Province': '', 'Shipping Country': 'DE' },
    { 'Shipping Name': 'Michael Fischer', 'Shipping Address1': 'Lindenallee 23', 'Shipping Address2': '', 'Shipping City': 'Frankfurt', 'Shipping Zip': '60311', 'Shipping Province': '', 'Shipping Country': 'DE' },
    { 'Shipping Name': 'Sophie Bauer', 'Shipping Address1': 'Mozartstraße 7', 'Shipping Address2': '', 'Shipping City': 'Wien', 'Shipping Zip': '1010', 'Shipping Province': '', 'Shipping Country': 'AT' },
    { 'Shipping Name': 'Lukas Schneider', 'Shipping Address1': 'Seestraße 12', 'Shipping Address2': '', 'Shipping City': 'Zürich', 'Shipping Zip': '8001', 'Shipping Province': '', 'Shipping Country': 'CH' },
    { 'Shipping Name': 'Emma Hoffmann', 'Shipping Address1': 'Blumenweg 5', 'Shipping Address2': '', 'Shipping City': 'Köln', 'Shipping Zip': '50667', 'Shipping Province': '', 'Shipping Country': 'DE' },
    { 'Shipping Name': 'Felix Wagner', 'Shipping Address1': 'Kirchplatz 1', 'Shipping Address2': '', 'Shipping City': 'Stuttgart', 'Shipping Zip': '70173', 'Shipping Province': '', 'Shipping Country': 'DE' },
];

function loadSampleData() {
    currentCSVData = [...sampleAddresses];
    sampleInfo.textContent = translations[currentLang].sample_loaded.replace('{count}', currentCSVData.length);
    sampleInfo.style.display = 'block';

    if (selectedLabelType) {
        generateBtn.disabled = false;
        printBtn.disabled = false;
        updatePreview();
    }
}

function addManualAddress() {
    const name = manualNameInput.value.trim();
    const address1 = manualAddress1Input.value.trim();
    const zip = manualZipInput.value.trim();
    const city = manualCityInput.value.trim();

    if (!name || !address1 || !zip || !city) {
        alert(currentLang === 'de' ? 'Bitte füllen Sie alle Pflichtfelder aus.' : 'Please fill in all required fields.');
        return;
    }

    const quantity = parseInt(manualQuantityInput.value) || 1;

    const newAddress = {
        'Shipping Name': name,
        'Shipping Address1': address1,
        'Shipping Address2': manualAddress2Input.value.trim(),
        'Shipping City': city,
        'Shipping Zip': zip,
        'Shipping Province': '',
        'Shipping Country': manualCountryInput.value.trim() || 'DE'
    };

    for (let i = 0; i < quantity; i++) {
        currentCSVData.push({ ...newAddress });
    }

    manualNameInput.value = '';
    manualAddress1Input.value = '';
    manualAddress2Input.value = '';
    manualZipInput.value = '';
    manualCityInput.value = '';
    manualCountryInput.value = '';
    manualQuantityInput.value = '1';

    updateManualList();

    if (selectedLabelType) {
        generateBtn.disabled = false;
        printBtn.disabled = false;
        updatePreview();
    }
}

function updateManualList() {
    if (currentCSVData.length === 0) {
        manualList.innerHTML = '';
        return;
    }

    let html = `<div class="file-info">${currentCSVData.length} ${currentLang === 'de' ? 'Adressen' : 'addresses'}</div>`;
    html += `<button class="btn btn-secondary" style="margin-top: 0.5rem; font-size: 0.7rem; padding: 0.4rem;" onclick="clearManualAddresses()">${translations[currentLang].clear_all}</button>`;
    manualList.innerHTML = html;
}

function clearManualAddresses() {
    currentCSVData = [];
    updateManualList();
    generateBtn.disabled = true;
    printBtn.disabled = true;
    updatePreview();
}

window.clearManualAddresses = clearManualAddresses;

// Start
init();
