# Electrical Load Calculator

[![Live Demo](https://img.shields.io/badge/Demo-Live-success)](https://harrissohail6.github.io/Electrical-Load-Calculator)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![NEC](https://img.shields.io/badge/Standard-NEC%202023-orange)](https://www.nfpa.org/codes-and-standards/all-codes-and-standards/list-of-codes-and-standards/detail?code=70)
[![AS/NZS](https://img.shields.io/badge/Standard-AS%2FNZS%203008-green)](https://www.standards.org.au/)

Professional-grade electrical engineering calculator for cable sizing, voltage drop, circuit protection, and more. Supports NEC & AS/NZS standards.

![Calculator Preview](assets/preview.png)

## Live Demo

**[https://harrissohail6.github.io/Electrical-Load-Calculator](https://harrissohail6.github.io/Electrical-Load-Calculator)**

## Features

### 7 Professional Calculators

| Calculator | Description |
|------------|-------------|
| **Cable Sizing** | Calculate appropriate cable size based on load current, ambient temperature, and installation conditions |
| **Voltage Drop** | Determine voltage drop for circuits based on wire size, length, and load |
| **Breaker Sizing** | Select proper circuit breaker size for various load types |
| **Conduit Fill** | Calculate conduit fill percentage and minimum conduit size per NEC Chapter 9 |
| **Transformer** | Size transformers based on kVA, current, or kW load with growth factors |
| **Motor FLA** | Calculate motor full load amps, starting current, and protection requirements |
| **Unit Converter** | Convert between power, length, area, and temperature units |

### Standards Compliance

- **NEC (NFPA 70)** - National Electrical Code for North America
  - Table 310.16 - Conductor Ampacities
  - Table 310.15(B)(1) - Temperature Correction Factors
  - Table 310.15(C)(1) - Adjustment Factors for Conduit Fill
  - Chapter 9 - Conduit and Tubing Fill Tables
  - Article 430 - Motor Calculations

- **AS/NZS 3008** - Australian/New Zealand Standard
  - Cable Selection and Installation
  - Current-Carrying Capacity Tables
  - Voltage Drop Calculations

### Technical Features

- Real-time calculations with instant results
- Temperature correction factors (21°C to 70°C)
- Conductor fill adjustment for multiple wires in raceway
- Support for copper and aluminum conductors
- Multiple insulation types (THHN, THW, XHHW, THWN-2)
- Continuous load factor (125%) per NEC 210.19

## Screenshots

### Cable Sizing Calculator
Calculate the right cable size with derating factors for temperature and conduit fill.

### Voltage Drop Calculator
Ensure your circuits meet the 3% recommendation for branch circuits.

### Conduit Fill Calculator
Add multiple wire types and sizes to determine minimum conduit size.

## Technical Details

### Ampacity Tables (NEC Table 310.16)

The calculator uses the following ampacity values for copper conductors at 75°C:

| AWG/kcmil | Ampacity (75°C) |
|-----------|-----------------|
| #14 | 20A |
| #12 | 25A |
| #10 | 35A |
| #8 | 50A |
| #6 | 65A |
| #4 | 85A |
| #2 | 115A |
| #1/0 | 150A |
| #4/0 | 230A |

### Voltage Drop Formula

**Single Phase:**
```
Vd = 2 × I × L × R / 1000
```

**Three Phase:**
```
Vd = √3 × I × L × R / 1000
```

Where:
- Vd = Voltage drop (volts)
- I = Current (amps)
- L = One-way length (feet)
- R = Resistance (ohms/1000ft)

### Motor FLA Reference (NEC Table 430.250)

The calculator includes FLA values for common three-phase motors:

| HP | 460V FLA |
|----|----------|
| 5 | 7.6A |
| 10 | 14A |
| 25 | 34A |
| 50 | 65A |
| 100 | 124A |

## Installation

No installation required! This is a static web application that runs entirely in the browser.

### Local Development

```bash
# Clone the repository
git clone https://github.com/harrissohail6/Electrical-Load-Calculator.git

# Open in browser
cd Electrical-Load-Calculator
# Open index.html in your browser
```

### Deploy to Your Own Server

Simply copy all files to your web server. No build process required.

## Project Structure

```
Electrical-Load-Calculator/
├── index.html          # Main application
├── css/
│   └── style.css       # Styling
├── js/
│   ├── calculations.js # Core calculation functions
│   └── app.js          # UI logic and interactions
├── assets/             # Images and icons
├── README.md
└── LICENSE
```

## Usage Examples

### Cable Sizing

1. Select standard (NEC or AS/NZS)
2. Enter load current (e.g., 50A)
3. Select voltage and phases
4. Choose conductor material and insulation
5. Set ambient temperature and conductor count
6. Select load type (continuous/non-continuous)
7. Click "Calculate Cable Size"

### Voltage Drop

1. Enter load current and system voltage
2. Enter one-way cable length
3. Select wire size and conductor material
4. Enter power factor (default 0.85)
5. Click "Calculate Voltage Drop"

Result shows:
- Voltage drop in volts
- Percentage drop
- Voltage at load
- Pass/Fail status (≤3% recommended)

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (responsive design)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Disclaimer

These calculators are for estimation and educational purposes only. Always verify calculations with applicable codes, standards, and a licensed professional engineer before implementation. The author is not responsible for any errors or omissions.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Author

**Haris Sohail**
Electrical Design Engineer

- Portfolio: [harrissohail6.github.io](https://harrissohail6.github.io/)
- LinkedIn: [linkedin.com/in/harrissohail6](https://linkedin.com/in/harrissohail6)
- GitHub: [github.com/harrissohail6](https://github.com/harrissohail6)

## Acknowledgments

- National Fire Protection Association (NFPA) for NEC standards
- Standards Australia for AS/NZS standards
- Electrical engineering community for feedback and testing

---

If this project helps you, please consider giving it a ⭐!
