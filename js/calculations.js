/**
 * Electrical Load Calculator - Core Calculations
 * Professional engineering calculations for electrical systems
 * Supports NEC and AS/NZS standards
 */

// ============================================
// AMPACITY TABLES (NEC Table 310.16)
// ============================================

const AMPACITY_75C_COPPER = {
    "14": 20, "12": 25, "10": 35, "8": 50, "6": 65, "4": 85,
    "3": 100, "2": 115, "1": 130, "1/0": 150, "2/0": 175,
    "3/0": 200, "4/0": 230, "250": 255, "300": 285, "350": 310,
    "400": 335, "500": 380, "600": 420, "750": 475
};

const AMPACITY_90C_COPPER = {
    "14": 25, "12": 30, "10": 40, "8": 55, "6": 75, "4": 95,
    "3": 115, "2": 130, "1": 145, "1/0": 170, "2/0": 195,
    "3/0": 225, "4/0": 260, "250": 290, "300": 320, "350": 350,
    "400": 380, "500": 430, "600": 475, "750": 535
};

const AMPACITY_75C_ALUMINUM = {
    "12": 20, "10": 30, "8": 40, "6": 50, "4": 65, "3": 75,
    "2": 90, "1": 100, "1/0": 120, "2/0": 135, "3/0": 155,
    "4/0": 180, "250": 205, "300": 230, "350": 250, "400": 270,
    "500": 310, "600": 340, "750": 385
};

// Wire sizes in order (AWG then kcmil)
const WIRE_SIZES = [
    "14", "12", "10", "8", "6", "4", "3", "2", "1",
    "1/0", "2/0", "3/0", "4/0", "250", "300", "350",
    "400", "500", "600", "750"
];

// Maximum breaker size for each wire (NEC 240.4)
const MAX_BREAKER = {
    "14": 15, "12": 20, "10": 30, "8": 40, "6": 55, "4": 70,
    "3": 85, "2": 95, "1": 110, "1/0": 125, "2/0": 145,
    "3/0": 165, "4/0": 195, "250": 215, "300": 240, "350": 260,
    "400": 280, "500": 320, "600": 355, "750": 400
};

// Standard breaker sizes
const STANDARD_BREAKERS = [
    15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 80, 90, 100,
    110, 125, 150, 175, 200, 225, 250, 300, 350, 400,
    450, 500, 600, 700, 800, 1000, 1200, 1600, 2000
];

// ============================================
// WIRE RESISTANCE (ohms per 1000 ft at 75°C)
// ============================================

const WIRE_RESISTANCE_COPPER = {
    "14": 3.14, "12": 1.98, "10": 1.24, "8": 0.778,
    "6": 0.491, "4": 0.308, "3": 0.245, "2": 0.194,
    "1": 0.154, "1/0": 0.122, "2/0": 0.0967, "3/0": 0.0766,
    "4/0": 0.0608, "250": 0.0515, "300": 0.0429, "350": 0.0367,
    "400": 0.0321, "500": 0.0258, "600": 0.0214, "750": 0.0171
};

const WIRE_RESISTANCE_ALUMINUM = {
    "12": 3.25, "10": 2.04, "8": 1.28, "6": 0.808,
    "4": 0.508, "3": 0.403, "2": 0.319, "1": 0.253,
    "1/0": 0.201, "2/0": 0.159, "3/0": 0.126, "4/0": 0.100,
    "250": 0.0847, "300": 0.0707, "350": 0.0605, "400": 0.0529,
    "500": 0.0424, "600": 0.0353, "750": 0.0282
};

// Wire reactance (ohms per 1000 ft, typical for PVC conduit)
const WIRE_REACTANCE_PVC = {
    "14": 0.058, "12": 0.054, "10": 0.050, "8": 0.052,
    "6": 0.051, "4": 0.048, "3": 0.047, "2": 0.045,
    "1": 0.046, "1/0": 0.044, "2/0": 0.043, "3/0": 0.042,
    "4/0": 0.041, "250": 0.041, "300": 0.040, "350": 0.039,
    "400": 0.039, "500": 0.038, "600": 0.038, "750": 0.037
};

// ============================================
// CONDUIT FILL TABLES (NEC Chapter 9)
// ============================================

// THHN/THWN wire area (sq in) including insulation
const THHN_AREA = {
    "14": 0.0097, "12": 0.0133, "10": 0.0211, "8": 0.0366,
    "6": 0.0507, "4": 0.0824, "3": 0.0973, "2": 0.1158,
    "1": 0.1562, "1/0": 0.1855, "2/0": 0.2223, "3/0": 0.2679,
    "4/0": 0.3237, "250": 0.3970, "300": 0.4608, "350": 0.5242,
    "400": 0.5863, "500": 0.7073, "600": 0.8676, "750": 1.0496
};

// THW wire area (sq in)
const THW_AREA = {
    "14": 0.0139, "12": 0.0181, "10": 0.0243, "8": 0.0437,
    "6": 0.0726, "4": 0.1087, "3": 0.1263, "2": 0.1473,
    "1": 0.1901, "1/0": 0.2223, "2/0": 0.2624, "3/0": 0.3117,
    "4/0": 0.3718, "250": 0.4536, "300": 0.5281, "350": 0.5958,
    "400": 0.6619, "500": 0.7901, "600": 0.9729, "750": 1.1652
};

// XHHW wire area (sq in)
const XHHW_AREA = {
    "14": 0.0099, "12": 0.0137, "10": 0.0191, "8": 0.0356,
    "6": 0.0590, "4": 0.0814, "3": 0.0962, "2": 0.1146,
    "1": 0.1534, "1/0": 0.1825, "2/0": 0.2190, "3/0": 0.2642,
    "4/0": 0.3197, "250": 0.3904, "300": 0.4536, "350": 0.5166,
    "400": 0.5782, "500": 0.6984, "600": 0.8709, "750": 1.0532
};

// EMT conduit internal area (sq in)
const EMT_AREA = {
    "1/2": 0.304, "3/4": 0.533, "1": 0.864, "1-1/4": 1.496,
    "1-1/2": 2.036, "2": 3.356, "2-1/2": 5.858, "3": 8.846,
    "3-1/2": 11.545, "4": 14.753
};

// IMC conduit internal area (sq in)
const IMC_AREA = {
    "1/2": 0.342, "3/4": 0.586, "1": 0.959, "1-1/4": 1.647,
    "1-1/2": 2.225, "2": 3.630, "2-1/2": 5.135, "3": 7.922,
    "3-1/2": 10.584, "4": 13.631
};

// RMC conduit internal area (sq in)
const RMC_AREA = {
    "1/2": 0.314, "3/4": 0.549, "1": 0.887, "1-1/4": 1.526,
    "1-1/2": 2.071, "2": 3.408, "2-1/2": 4.866, "3": 7.499,
    "3-1/2": 10.010, "4": 12.882
};

// PVC Schedule 40 conduit internal area (sq in)
const PVC40_AREA = {
    "1/2": 0.285, "3/4": 0.508, "1": 0.832, "1-1/4": 1.453,
    "1-1/2": 1.986, "2": 3.291, "2-1/2": 4.695, "3": 7.268,
    "3-1/2": 9.737, "4": 12.554
};

// PVC Schedule 80 conduit internal area (sq in)
const PVC80_AREA = {
    "1/2": 0.217, "3/4": 0.409, "1": 0.688, "1-1/4": 1.237,
    "1-1/2": 1.711, "2": 2.874, "2-1/2": 4.119, "3": 6.442,
    "3-1/2": 8.688, "4": 11.258
};

// ENT conduit internal area (sq in)
const ENT_AREA = {
    "1/2": 0.285, "3/4": 0.508, "1": 0.832, "1-1/4": 1.453,
    "1-1/2": 1.986, "2": 3.291
};

const CONDUIT_SIZES = ["1/2", "3/4", "1", "1-1/4", "1-1/2", "2", "2-1/2", "3", "3-1/2", "4"];

// ============================================
// DERATING FACTORS
// ============================================

// Temperature correction factors (NEC Table 310.15(B)(1))
const TEMP_CORRECTION_75C = {
    21: 1.08, 22: 1.08, 23: 1.08, 24: 1.08, 25: 1.08,
    26: 1.05, 27: 1.05, 28: 1.05, 29: 1.05, 30: 1.00,
    31: 1.00, 32: 1.00, 33: 1.00, 34: 1.00, 35: 1.00,
    36: 0.94, 37: 0.94, 38: 0.94, 39: 0.94, 40: 0.94,
    41: 0.88, 42: 0.88, 43: 0.88, 44: 0.88, 45: 0.88,
    46: 0.82, 47: 0.82, 48: 0.82, 49: 0.82, 50: 0.82,
    51: 0.75, 52: 0.75, 53: 0.75, 54: 0.75, 55: 0.75,
    56: 0.67, 57: 0.67, 58: 0.67, 59: 0.67, 60: 0.67,
    61: 0.58, 62: 0.58, 63: 0.58, 64: 0.58, 65: 0.58,
    66: 0.33, 67: 0.33, 68: 0.33, 69: 0.33, 70: 0.33
};

const TEMP_CORRECTION_90C = {
    21: 1.04, 22: 1.04, 23: 1.04, 24: 1.04, 25: 1.04,
    26: 1.04, 27: 1.04, 28: 1.04, 29: 1.04, 30: 1.00,
    31: 1.00, 32: 1.00, 33: 1.00, 34: 1.00, 35: 1.00,
    36: 0.96, 37: 0.96, 38: 0.96, 39: 0.96, 40: 0.96,
    41: 0.91, 42: 0.91, 43: 0.91, 44: 0.91, 45: 0.91,
    46: 0.87, 47: 0.87, 48: 0.87, 49: 0.87, 50: 0.87,
    51: 0.82, 52: 0.82, 53: 0.82, 54: 0.82, 55: 0.82,
    56: 0.76, 57: 0.76, 58: 0.76, 59: 0.76, 60: 0.76,
    61: 0.71, 62: 0.71, 63: 0.71, 64: 0.71, 65: 0.71,
    66: 0.65, 67: 0.65, 68: 0.65, 69: 0.65, 70: 0.65
};

// Conductor fill adjustment factors (NEC Table 310.15(C)(1))
const FILL_ADJUSTMENT = {
    3: 1.00,    // 1-3 conductors
    6: 0.80,    // 4-6 conductors
    9: 0.70,    // 7-9 conductors
    20: 0.50,   // 10-20 conductors
    30: 0.45,   // 21-30 conductors
    40: 0.40    // 31-40 conductors
};

// ============================================
// MOTOR DATA (NEC Table 430.250)
// ============================================

// Three-phase motor FLA at various voltages
const MOTOR_FLA_3PH = {
    // HP: [200V, 208V, 230V, 460V, 575V]
    0.5: [2.5, 2.4, 2.2, 1.1, 0.9],
    0.75: [3.7, 3.5, 3.2, 1.6, 1.3],
    1: [4.8, 4.6, 4.2, 2.1, 1.7],
    1.5: [6.9, 6.6, 6.0, 3.0, 2.4],
    2: [7.8, 7.5, 6.8, 3.4, 2.7],
    3: [11.0, 10.6, 9.6, 4.8, 3.9],
    5: [17.5, 16.7, 15.2, 7.6, 6.1],
    7.5: [25.3, 24.2, 22, 11, 9],
    10: [32.2, 30.8, 28, 14, 11],
    15: [48.3, 46.2, 42, 21, 17],
    20: [62.1, 59.4, 54, 27, 22],
    25: [78.2, 74.8, 68, 34, 27],
    30: [92, 88, 80, 40, 32],
    40: [120, 114, 104, 52, 41],
    50: [150, 143, 130, 65, 52],
    60: [177, 169, 154, 77, 62],
    75: [221, 211, 192, 96, 77],
    100: [285, 273, 248, 124, 99],
    125: [359, 343, 312, 156, 125],
    150: [414, 396, 360, 180, 144],
    200: [552, 528, 480, 240, 192]
};

// Single-phase motor FLA
const MOTOR_FLA_1PH = {
    // HP: [115V, 200V, 208V, 230V]
    0.5: [9.8, 5.6, 5.4, 4.9],
    0.75: [13.8, 7.9, 7.6, 6.9],
    1: [16, 9.2, 8.8, 8],
    1.5: [20, 11.5, 11, 10],
    2: [24, 13.8, 13.2, 12],
    3: [34, 19.6, 18.7, 17],
    5: [56, 32.2, 30.8, 28],
    7.5: [80, 46, 44, 40],
    10: [100, 57.5, 55, 50]
};

// ============================================
// TRANSFORMER STANDARD SIZES
// ============================================

const TRANSFORMER_SIZES = [
    3, 5, 7.5, 10, 15, 25, 30, 37.5, 45, 50, 75, 100, 112.5,
    150, 167, 200, 225, 250, 300, 333, 500, 750, 1000, 1500,
    2000, 2500, 3000
];

// ============================================
// CALCULATION FUNCTIONS
// ============================================

/**
 * Calculate cable size based on load current
 */
function calculateCableSize() {
    // Get input values
    const standard = document.getElementById('cs-standard').value;
    const current = parseFloat(document.getElementById('cs-current').value);
    const voltage = parseInt(document.getElementById('cs-voltage').value);
    const phases = parseInt(document.getElementById('cs-phases').value);
    const conductor = document.getElementById('cs-conductor').value;
    const insulation = document.getElementById('cs-insulation').value;
    const ambient = parseInt(document.getElementById('cs-ambient').value);
    const conductorsInRaceway = parseInt(document.getElementById('cs-conductors').value);
    const loadType = document.getElementById('cs-continuous').value;

    // Validate inputs
    if (!current || current <= 0) {
        alert('Please enter a valid load current');
        return;
    }

    // Apply continuous load factor (125%)
    let requiredAmpacity = current;
    if (loadType === 'continuous') {
        requiredAmpacity = current * 1.25;
    }

    // Get temperature correction factor
    const is90C = insulation === 'xhhw' || insulation === 'thwn2';
    let tempCorrection = 1.0;

    if (ambient !== 30) {
        const tempTable = is90C ? TEMP_CORRECTION_90C : TEMP_CORRECTION_75C;
        // Find the closest temperature
        const temps = Object.keys(tempTable).map(Number);
        const closestTemp = temps.reduce((prev, curr) =>
            Math.abs(curr - ambient) < Math.abs(prev - ambient) ? curr : prev
        );
        tempCorrection = tempTable[closestTemp] || 1.0;
    }

    // Get fill adjustment factor
    let fillAdjustment = FILL_ADJUSTMENT[conductorsInRaceway] || 1.0;

    // Combined derating factor
    const deratingFactor = tempCorrection * fillAdjustment;

    // Required ampacity after derating
    const adjustedRequired = requiredAmpacity / deratingFactor;

    // Select ampacity table based on conductor and insulation
    let ampacityTable;
    if (conductor === 'copper') {
        ampacityTable = is90C ? AMPACITY_90C_COPPER : AMPACITY_75C_COPPER;
    } else {
        ampacityTable = AMPACITY_75C_ALUMINUM;
    }

    // Find suitable wire size
    let selectedSize = null;
    let selectedAmpacity = 0;

    for (const size of WIRE_SIZES) {
        if (ampacityTable[size] && ampacityTable[size] >= adjustedRequired) {
            selectedSize = size;
            selectedAmpacity = ampacityTable[size];
            break;
        }
    }

    if (!selectedSize) {
        selectedSize = "750+";
        selectedAmpacity = ampacityTable["750"] || 475;
    }

    // Display results
    document.getElementById('cs-req-ampacity').textContent = requiredAmpacity.toFixed(1) + ' A';
    document.getElementById('cs-cable-size').textContent = formatWireSize(selectedSize);
    document.getElementById('cs-ampacity').textContent = selectedAmpacity + ' A';
    document.getElementById('cs-derating').textContent = (deratingFactor * 100).toFixed(0) + '%';

    // Notes
    let notes = [];
    if (loadType === 'continuous') {
        notes.push('Load increased by 125% for continuous operation (NEC 210.19).');
    }
    if (tempCorrection !== 1.0) {
        notes.push(`Temperature correction factor: ${tempCorrection} for ${ambient}°C ambient.`);
    }
    if (fillAdjustment !== 1.0) {
        notes.push(`Fill adjustment factor: ${fillAdjustment} for ${conductorsInRaceway > 3 ? '4+' : '1-3'} conductors.`);
    }

    const notesDiv = document.getElementById('cs-notes');
    if (notes.length > 0) {
        notesDiv.innerHTML = notes.join('<br>');
        notesDiv.style.display = 'block';
    } else {
        notesDiv.style.display = 'none';
    }
}

/**
 * Calculate voltage drop
 */
function calculateVoltageDrop() {
    const current = parseFloat(document.getElementById('vd-current').value);
    const voltage = parseFloat(document.getElementById('vd-voltage').value);
    let length = parseFloat(document.getElementById('vd-length').value);
    const lengthUnit = document.getElementById('vd-length-unit').value;
    const phases = parseInt(document.getElementById('vd-phases').value);
    const wireSize = document.getElementById('vd-wire-size').value;
    const conductor = document.getElementById('vd-conductor').value;
    const powerFactor = parseFloat(document.getElementById('vd-pf').value);
    const conduit = document.getElementById('vd-conduit').value;

    // Validate inputs
    if (!current || !voltage || !length) {
        alert('Please fill in all required fields');
        return;
    }

    // Convert to feet if needed
    if (lengthUnit === 'm') {
        length = length * 3.28084;
    }

    // Get resistance
    const resistanceTable = conductor === 'copper' ? WIRE_RESISTANCE_COPPER : WIRE_RESISTANCE_ALUMINUM;
    const resistance = resistanceTable[wireSize] || 0.1;

    // Get reactance
    const reactance = WIRE_REACTANCE_PVC[wireSize] || 0.05;

    // Calculate voltage drop
    // Vd = I × L × (R × cos(θ) + X × sin(θ)) × K / 1000
    // K = 2 for single phase, √3 for three phase

    const cosTheta = powerFactor;
    const sinTheta = Math.sqrt(1 - powerFactor * powerFactor);
    const K = phases === 1 ? 2 : Math.sqrt(3);

    const vdPerFoot = (resistance * cosTheta + reactance * sinTheta) / 1000;
    const voltageDrop = current * length * vdPerFoot * K;
    const vdPercent = (voltageDrop / voltage) * 100;
    const voltageAtLoad = voltage - voltageDrop;

    // Determine status
    let status, statusClass;
    if (vdPercent <= 3) {
        status = 'OK (≤3%)';
        statusClass = 'success';
    } else if (vdPercent <= 5) {
        status = 'Acceptable (≤5%)';
        statusClass = 'warning';
    } else {
        status = 'Exceeds 5%';
        statusClass = 'danger';
    }

    // Display results
    document.getElementById('vd-drop').textContent = voltageDrop.toFixed(2) + ' V';
    document.getElementById('vd-percent').textContent = vdPercent.toFixed(2) + '%';
    document.getElementById('vd-load-voltage').textContent = voltageAtLoad.toFixed(1) + ' V';

    const statusEl = document.getElementById('vd-status');
    statusEl.textContent = status;
    statusEl.className = 'result-value text-' + statusClass;

    // Notes
    const notesDiv = document.getElementById('vd-notes');
    notesDiv.className = 'result-notes ' + statusClass;

    if (vdPercent > 5) {
        notesDiv.innerHTML = `<strong>Warning:</strong> Voltage drop exceeds 5% limit. Consider using a larger conductor or shorter run.`;
    } else if (vdPercent > 3) {
        notesDiv.innerHTML = `NEC recommends ≤3% for branch circuits. Total (feeder + branch) should not exceed 5%.`;
    } else {
        notesDiv.innerHTML = `Voltage drop is within acceptable limits per NEC recommendations.`;
    }
    notesDiv.style.display = 'block';
}

/**
 * Calculate circuit breaker size
 */
function calculateBreakerSize() {
    const loadType = document.getElementById('cb-load-type').value;
    const loadCurrent = parseFloat(document.getElementById('cb-load-current').value);
    const voltage = parseInt(document.getElementById('cb-voltage').value);
    const phases = parseInt(document.getElementById('cb-phases').value);
    const wireSize = document.getElementById('cb-wire-size').value;
    const isContinuous = document.getElementById('cb-continuous').value === 'yes';

    if (!loadCurrent || loadCurrent <= 0) {
        alert('Please enter a valid load current');
        return;
    }

    // Adjust for continuous load
    let adjustedLoad = loadCurrent;
    if (isContinuous) {
        adjustedLoad = loadCurrent * 1.25;
    }

    // Get wire ampacity
    const wireAmpacity = AMPACITY_75C_COPPER[wireSize] || 20;
    const maxBreaker = MAX_BREAKER[wireSize] || 15;

    // Find appropriate breaker size
    let breakerSize = STANDARD_BREAKERS.find(size => size >= adjustedLoad) || STANDARD_BREAKERS[STANDARD_BREAKERS.length - 1];

    // Ensure breaker doesn't exceed wire capacity
    if (breakerSize > maxBreaker) {
        breakerSize = maxBreaker;
    }

    // Determine breaker type
    let breakerType;
    if (phases === 1 && voltage <= 240) {
        breakerType = phases === 1 && voltage <= 120 ? '1-Pole' : '2-Pole';
    } else if (phases === 3) {
        breakerType = '3-Pole';
    } else {
        breakerType = '2-Pole';
    }

    // Display results
    document.getElementById('cb-adjusted-load').textContent = adjustedLoad.toFixed(1) + ' A';
    document.getElementById('cb-breaker-size').textContent = breakerSize + ' A';
    document.getElementById('cb-wire-ampacity').textContent = wireAmpacity + ' A';
    document.getElementById('cb-breaker-type').textContent = breakerType;

    // Notes
    const notesDiv = document.getElementById('cb-notes');
    let notes = [];

    if (isContinuous) {
        notes.push('Load adjusted to 125% for continuous operation.');
    }
    if (breakerSize > wireAmpacity * 0.8) {
        notes.push('Consider upsizing wire for better protection margin.');
    }
    if (loadType === 'motor') {
        notes.push('For motors, refer to NEC Article 430 for specific sizing rules.');
    }

    if (notes.length > 0) {
        notesDiv.innerHTML = notes.join('<br>');
        notesDiv.style.display = 'block';
    } else {
        notesDiv.style.display = 'none';
    }
}

/**
 * Calculate conduit fill
 */
function calculateConduitFill() {
    const conduitType = document.getElementById('cf-conduit-type').value;
    const entries = document.querySelectorAll('#cf-wire-entries .wire-entry');

    // Calculate total wire area
    let totalArea = 0;
    let wireCount = 0;

    entries.forEach(entry => {
        const wireType = entry.querySelector('.wire-type').value;
        const wireSize = entry.querySelector('.wire-size').value;
        const qty = parseInt(entry.querySelector('.wire-qty').value) || 0;

        let areaTable;
        switch (wireType) {
            case 'thhn': areaTable = THHN_AREA; break;
            case 'thw': areaTable = THW_AREA; break;
            case 'xhhw': areaTable = XHHW_AREA; break;
            default: areaTable = THHN_AREA;
        }

        const wireArea = areaTable[wireSize] || 0;
        totalArea += wireArea * qty;
        wireCount += qty;
    });

    if (totalArea === 0) {
        alert('Please add at least one wire');
        return;
    }

    // Get fill limit based on number of wires
    let fillLimit;
    if (wireCount === 1) {
        fillLimit = 0.53;
    } else if (wireCount === 2) {
        fillLimit = 0.31;
    } else {
        fillLimit = 0.40;
    }

    // Get conduit area table
    let conduitTable;
    switch (conduitType) {
        case 'emt': conduitTable = EMT_AREA; break;
        case 'imc': conduitTable = IMC_AREA; break;
        case 'rmc': conduitTable = RMC_AREA; break;
        case 'pvc40': conduitTable = PVC40_AREA; break;
        case 'pvc80': conduitTable = PVC80_AREA; break;
        case 'ent': conduitTable = ENT_AREA; break;
        default: conduitTable = EMT_AREA;
    }

    // Find minimum conduit size
    let selectedSize = null;
    let selectedArea = 0;
    let fillPercent = 0;

    for (const size of CONDUIT_SIZES) {
        if (conduitTable[size]) {
            const allowedArea = conduitTable[size] * fillLimit;
            if (allowedArea >= totalArea) {
                selectedSize = size;
                selectedArea = conduitTable[size];
                fillPercent = (totalArea / selectedArea) * 100;
                break;
            }
        }
    }

    if (!selectedSize) {
        selectedSize = '4"+';
        fillPercent = 100;
    }

    // Display results
    document.getElementById('cf-wire-area').textContent = totalArea.toFixed(4) + ' sq in';
    document.getElementById('cf-conduit-size').textContent = selectedSize + '"';
    document.getElementById('cf-fill-percent').textContent = fillPercent.toFixed(1) + '%';
    document.getElementById('cf-max-fill').textContent = (fillLimit * 100) + '%';

    // Notes
    const notesDiv = document.getElementById('cf-notes');
    let notes = `${wireCount} conductor(s) - Maximum fill ${(fillLimit * 100)}% per NEC Chapter 9.`;
    if (fillPercent > fillLimit * 100) {
        notesDiv.className = 'result-notes warning';
        notes += ' Consider using a larger conduit.';
    } else {
        notesDiv.className = 'result-notes success';
    }
    notesDiv.innerHTML = notes;
    notesDiv.style.display = 'block';
}

/**
 * Calculate transformer size
 */
function calculateTransformer() {
    const method = document.getElementById('tf-calc-method').value;
    const demandFactor = parseFloat(document.getElementById('tf-demand').value) / 100;
    const growthFactor = 1 + (parseFloat(document.getElementById('tf-growth').value) / 100);

    let loadKVA = 0;

    switch (method) {
        case 'kva':
            loadKVA = parseFloat(document.getElementById('tf-load-kva').value) || 0;
            break;
        case 'current':
            const current = parseFloat(document.getElementById('tf-current').value) || 0;
            const voltage = parseFloat(document.getElementById('tf-voltage-current').value) || 0;
            const phases = parseInt(document.getElementById('tf-phases-current').value);
            if (phases === 1) {
                loadKVA = (current * voltage) / 1000;
            } else {
                loadKVA = (current * voltage * Math.sqrt(3)) / 1000;
            }
            break;
        case 'kw':
            const loadKW = parseFloat(document.getElementById('tf-load-kw').value) || 0;
            const pf = parseFloat(document.getElementById('tf-pf').value) || 0.85;
            loadKVA = loadKW / pf;
            break;
    }

    if (loadKVA <= 0) {
        alert('Please enter valid load values');
        return;
    }

    // Apply demand and growth factors
    const calculatedLoad = loadKVA * demandFactor * growthFactor;

    // Find suitable transformer size
    let selectedSize = TRANSFORMER_SIZES.find(size => size >= calculatedLoad) || TRANSFORMER_SIZES[TRANSFORMER_SIZES.length - 1];

    const loadingPercent = (calculatedLoad / selectedSize) * 100;
    const spareCapacity = selectedSize - calculatedLoad;

    // Display results
    document.getElementById('tf-calc-load').textContent = calculatedLoad.toFixed(1) + ' kVA';
    document.getElementById('tf-recommended').textContent = selectedSize + ' kVA';
    document.getElementById('tf-loading').textContent = loadingPercent.toFixed(1) + '%';
    document.getElementById('tf-spare').textContent = spareCapacity.toFixed(1) + ' kVA';

    // Notes
    const notesDiv = document.getElementById('tf-notes');
    let notes = [];
    if (demandFactor < 1) {
        notes.push(`Demand factor of ${(demandFactor * 100).toFixed(0)}% applied.`);
    }
    if (growthFactor > 1) {
        notes.push(`${((growthFactor - 1) * 100).toFixed(0)}% future growth allowance included.`);
    }
    if (loadingPercent > 80) {
        notes.push('Consider next size up for better efficiency and cooler operation.');
    }

    if (notes.length > 0) {
        notesDiv.innerHTML = notes.join('<br>');
        notesDiv.style.display = 'block';
    } else {
        notesDiv.style.display = 'none';
    }
}

/**
 * Calculate motor full load amps
 */
function calculateMotorFLA() {
    const hp = parseFloat(document.getElementById('mt-hp').value);
    const voltage = parseInt(document.getElementById('mt-voltage').value);
    const phases = parseInt(document.getElementById('mt-phases').value);
    const efficiency = parseFloat(document.getElementById('mt-efficiency').value) / 100;
    const pf = parseFloat(document.getElementById('mt-pf').value);
    const startMethod = document.getElementById('mt-start-method').value;

    if (!hp || hp <= 0) {
        alert('Please enter a valid horsepower');
        return;
    }

    // Calculate FLA from NEC tables or formula
    let fla;

    if (phases === 3) {
        // Try to get from table first
        const voltageIndex = [200, 208, 230, 460, 575].indexOf(voltage);
        if (MOTOR_FLA_3PH[hp] && voltageIndex !== -1) {
            fla = MOTOR_FLA_3PH[hp][voltageIndex];
        } else {
            // Calculate using formula
            fla = (hp * 746) / (Math.sqrt(3) * voltage * efficiency * pf);
        }
    } else {
        // Single phase
        const voltageIndex = [115, 200, 208, 230].indexOf(voltage);
        if (MOTOR_FLA_1PH[hp] && voltageIndex !== -1) {
            fla = MOTOR_FLA_1PH[hp][voltageIndex];
        } else {
            fla = (hp * 746) / (voltage * efficiency * pf);
        }
    }

    // Calculate starting current based on method
    let startMultiplier;
    switch (startMethod) {
        case 'dol': startMultiplier = 6; break;
        case 'star-delta': startMultiplier = 2; break;
        case 'soft-start': startMultiplier = 3; break;
        case 'vfd': startMultiplier = 1.5; break;
        default: startMultiplier = 6;
    }
    const startingCurrent = fla * startMultiplier;

    // Determine wire size (125% of FLA per NEC 430.22)
    const wireAmpacity = fla * 1.25;
    let wireSize = WIRE_SIZES.find(size => AMPACITY_75C_COPPER[size] >= wireAmpacity) || "4/0+";

    // Determine max breaker (typically 250% for inverse time breaker per NEC 430.52)
    const maxBreakerAmps = fla * 2.5;
    let breakerSize = STANDARD_BREAKERS.find(size => size >= maxBreakerAmps && size <= maxBreakerAmps * 1.15) ||
                      STANDARD_BREAKERS.find(size => size >= fla * 1.75);

    // Display results
    document.getElementById('mt-fla').textContent = fla.toFixed(1) + ' A';
    document.getElementById('mt-start-current').textContent = startingCurrent.toFixed(0) + ' A';
    document.getElementById('mt-wire-size').textContent = formatWireSize(wireSize);
    document.getElementById('mt-breaker').textContent = breakerSize + ' A';

    // Notes
    const notesDiv = document.getElementById('mt-notes');
    let notes = [
        `Starting method: ${startMethod.toUpperCase()} (${startMultiplier}x FLA)`,
        'Wire sized at 125% FLA per NEC 430.22',
        'Breaker sized per NEC 430.52 (inverse time)'
    ];
    notesDiv.innerHTML = notes.join('<br>');
    notesDiv.style.display = 'block';
}

// ============================================
// UNIT CONVERSION FUNCTIONS
// ============================================

function convertPower() {
    const value = parseFloat(document.getElementById('conv-power-value').value) || 0;
    const from = document.getElementById('conv-power-from').value;

    // Convert to watts first
    let watts;
    switch (from) {
        case 'w': watts = value; break;
        case 'kw': watts = value * 1000; break;
        case 'hp': watts = value * 745.7; break;
        case 'va': watts = value; break;
        case 'kva': watts = value * 1000; break;
        case 'btu': watts = value / 3.412; break;
    }

    // Convert to all units
    document.getElementById('conv-w').textContent = watts.toFixed(2);
    document.getElementById('conv-kw').textContent = (watts / 1000).toFixed(4);
    document.getElementById('conv-hp').textContent = (watts / 745.7).toFixed(4);
    document.getElementById('conv-va').textContent = watts.toFixed(2);
    document.getElementById('conv-kva').textContent = (watts / 1000).toFixed(4);
    document.getElementById('conv-btu').textContent = (watts * 3.412).toFixed(2);
}

function convertLength() {
    const value = parseFloat(document.getElementById('conv-length-value').value) || 0;
    const from = document.getElementById('conv-length-from').value;

    // Convert to meters first
    let meters;
    switch (from) {
        case 'm': meters = value; break;
        case 'ft': meters = value * 0.3048; break;
        case 'in': meters = value * 0.0254; break;
        case 'cm': meters = value / 100; break;
        case 'mm': meters = value / 1000; break;
    }

    // Convert to all units
    document.getElementById('conv-m').textContent = meters.toFixed(4);
    document.getElementById('conv-ft').textContent = (meters / 0.3048).toFixed(4);
    document.getElementById('conv-in').textContent = (meters / 0.0254).toFixed(4);
    document.getElementById('conv-cm').textContent = (meters * 100).toFixed(4);
    document.getElementById('conv-mm').textContent = (meters * 1000).toFixed(4);
}

function convertArea() {
    const value = parseFloat(document.getElementById('conv-area-value').value) || 0;
    const from = document.getElementById('conv-area-from').value;

    // Convert to mm² first
    let sqmm;
    switch (from) {
        case 'sqmm': sqmm = value; break;
        case 'cmil': sqmm = value / 1973.5; break;
        case 'sqin': sqmm = value * 645.16; break;
        case 'awg': sqmm = 0.012668 * Math.pow(92, (36 - value) / 19.5); break;
    }

    // Calculate approximate AWG
    let awg = 36 - 19.5 * Math.log(sqmm / 0.012668) / Math.log(92);
    if (awg < -3) awg = 'N/A';
    else awg = awg.toFixed(0);

    // Convert to all units
    document.getElementById('conv-sqmm').textContent = sqmm.toFixed(4);
    document.getElementById('conv-cmil').textContent = (sqmm * 1973.5).toFixed(0);
    document.getElementById('conv-sqin').textContent = (sqmm / 645.16).toFixed(6);
    document.getElementById('conv-awg').textContent = awg;
}

function convertTemperature() {
    const value = parseFloat(document.getElementById('conv-temp-value').value) || 0;
    const from = document.getElementById('conv-temp-from').value;

    // Convert to Celsius first
    let celsius;
    switch (from) {
        case 'c': celsius = value; break;
        case 'f': celsius = (value - 32) * 5 / 9; break;
        case 'k': celsius = value - 273.15; break;
    }

    // Convert to all units
    document.getElementById('conv-c').textContent = celsius.toFixed(2);
    document.getElementById('conv-f').textContent = ((celsius * 9 / 5) + 32).toFixed(2);
    document.getElementById('conv-k').textContent = (celsius + 273.15).toFixed(2);
}

// ============================================
// HELPER FUNCTIONS
// ============================================

function formatWireSize(size) {
    if (size.includes('/0')) {
        return '#' + size + ' AWG';
    } else if (parseInt(size) > 4) {
        return size + ' kcmil';
    } else {
        return '#' + size + ' AWG';
    }
}

function toggleTransformerInputs() {
    const method = document.getElementById('tf-calc-method').value;
    document.getElementById('tf-kva-inputs').style.display = method === 'kva' ? 'block' : 'none';
    document.getElementById('tf-current-inputs').style.display = method === 'current' ? 'block' : 'none';
    document.getElementById('tf-kw-inputs').style.display = method === 'kw' ? 'block' : 'none';
}

function addWireEntry() {
    const container = document.getElementById('cf-wire-entries');
    const newEntry = document.createElement('div');
    newEntry.className = 'wire-entry';
    newEntry.innerHTML = `
        <div class="input-group">
            <label>Wire Type</label>
            <select class="wire-type">
                <option value="thhn" selected>THHN/THWN</option>
                <option value="thw">THW</option>
                <option value="xhhw">XHHW</option>
            </select>
        </div>
        <div class="input-group">
            <label>Wire Size</label>
            <select class="wire-size">
                <option value="14">#14</option>
                <option value="12" selected>#12</option>
                <option value="10">#10</option>
                <option value="8">#8</option>
                <option value="6">#6</option>
                <option value="4">#4</option>
                <option value="3">#3</option>
                <option value="2">#2</option>
                <option value="1">#1</option>
                <option value="1/0">#1/0</option>
                <option value="2/0">#2/0</option>
                <option value="3/0">#3/0</option>
                <option value="4/0">#4/0</option>
            </select>
        </div>
        <div class="input-group">
            <label>Quantity</label>
            <input type="number" class="wire-qty" value="1" min="1">
        </div>
        <button class="remove-wire-btn" onclick="removeWireEntry(this)" title="Remove">×</button>
    `;
    container.appendChild(newEntry);
}

function removeWireEntry(btn) {
    const entries = document.querySelectorAll('#cf-wire-entries .wire-entry');
    if (entries.length > 1) {
        btn.parentElement.remove();
    }
}
