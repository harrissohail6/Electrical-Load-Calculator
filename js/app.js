/**
 * Electrical Load Calculator - Application Logic
 * Handles UI interactions, navigation, and user experience
 */

// ============================================
// CALCULATOR NAVIGATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initCalculatorNav();
    initConverterTabs();
    initMobileMenu();
});

/**
 * Initialize calculator navigation tabs
 */
function initCalculatorNav() {
    const navButtons = document.querySelectorAll('.calc-nav-btn');
    const panels = document.querySelectorAll('.calculator-panel');

    navButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetCalc = this.dataset.calc;

            // Update active button
            navButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            // Show corresponding panel
            panels.forEach(panel => {
                panel.classList.remove('active');
                if (panel.id === targetCalc) {
                    panel.classList.add('active');
                }
            });

            // Scroll to calculator on mobile
            if (window.innerWidth < 768) {
                document.querySelector('.calculator-container').scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/**
 * Show a specific calculator (for footer links)
 */
function showCalculator(calcId) {
    const btn = document.querySelector(`[data-calc="${calcId}"]`);
    if (btn) {
        btn.click();
        document.getElementById('calculators').scrollIntoView({
            behavior: 'smooth'
        });
    }
}

/**
 * Initialize unit converter tabs
 */
function initConverterTabs() {
    const tabs = document.querySelectorAll('.converter-tab');
    const panels = document.querySelectorAll('.converter-panel');

    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetConvert = this.dataset.convert;

            // Update active tab
            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');

            // Show corresponding panel
            panels.forEach(panel => {
                panel.classList.remove('active');
                if (panel.id === 'convert-' + targetConvert) {
                    panel.classList.add('active');
                }
            });
        });
    });
}

/**
 * Initialize mobile menu
 */
function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav');

    if (menuBtn && nav) {
        menuBtn.addEventListener('click', function() {
            nav.classList.toggle('active');
            this.classList.toggle('active');
        });
    }
}

// ============================================
// FORM VALIDATION & ENHANCEMENT
// ============================================

/**
 * Validate numeric input
 */
function validateNumericInput(input, min = 0, max = Infinity) {
    let value = parseFloat(input.value);

    if (isNaN(value)) {
        input.classList.add('error');
        return false;
    }

    if (value < min) {
        input.value = min;
        value = min;
    }

    if (value > max) {
        input.value = max;
        value = max;
    }

    input.classList.remove('error');
    return true;
}

/**
 * Add input validation to all number inputs
 */
document.querySelectorAll('input[type="number"]').forEach(input => {
    input.addEventListener('blur', function() {
        const min = parseFloat(this.min) || 0;
        const max = parseFloat(this.max) || Infinity;
        validateNumericInput(this, min, max);
    });

    // Calculate on Enter key
    input.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const panel = this.closest('.calculator-panel');
            if (panel) {
                const calcBtn = panel.querySelector('.calc-btn');
                if (calcBtn) {
                    calcBtn.click();
                }
            }
        }
    });
});

// ============================================
// KEYBOARD SHORTCUTS
// ============================================

document.addEventListener('keydown', function(e) {
    // Alt + number to switch calculators
    if (e.altKey && e.key >= '1' && e.key <= '7') {
        const index = parseInt(e.key) - 1;
        const navButtons = document.querySelectorAll('.calc-nav-btn');
        if (navButtons[index]) {
            navButtons[index].click();
            e.preventDefault();
        }
    }
});

// ============================================
// RESULT ANIMATIONS
// ============================================

/**
 * Animate result values when they change
 */
function animateResult(elementId, newValue) {
    const element = document.getElementById(elementId);
    if (!element) return;

    element.style.transform = 'scale(1.1)';
    element.style.transition = 'transform 0.2s ease';

    setTimeout(() => {
        element.textContent = newValue;
        element.style.transform = 'scale(1)';
    }, 100);
}

// ============================================
// LOCAL STORAGE - SAVE LAST VALUES
// ============================================

const STORAGE_KEY = 'eleccalc_last_values';

/**
 * Save current input values to local storage
 */
function saveInputValues() {
    const inputs = document.querySelectorAll('input, select');
    const values = {};

    inputs.forEach(input => {
        if (input.id) {
            values[input.id] = input.value;
        }
    });

    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(values));
    } catch (e) {
        console.log('Could not save to localStorage');
    }
}

/**
 * Load saved input values from local storage
 */
function loadInputValues() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            const values = JSON.parse(saved);
            Object.keys(values).forEach(id => {
                const input = document.getElementById(id);
                if (input && values[id]) {
                    input.value = values[id];
                }
            });
        }
    } catch (e) {
        console.log('Could not load from localStorage');
    }
}

// Auto-save on input change
document.querySelectorAll('input, select').forEach(input => {
    input.addEventListener('change', saveInputValues);
});

// Load saved values on page load
// Commented out to always start fresh - uncomment to enable persistence
// loadInputValues();

// ============================================
// PRINT FUNCTIONALITY
// ============================================

/**
 * Print current calculator results
 */
function printResults() {
    const activePanel = document.querySelector('.calculator-panel.active');
    if (!activePanel) return;

    const printWindow = window.open('', '_blank');
    const results = activePanel.querySelector('.calc-results');
    const header = activePanel.querySelector('.calc-header');

    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Calculation Results - ElecCalc Pro</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 20px; }
                h2 { color: #1e293b; margin-bottom: 10px; }
                .result-item {
                    display: inline-block;
                    padding: 15px;
                    margin: 5px;
                    background: #f1f5f9;
                    border-radius: 8px;
                    min-width: 150px;
                }
                .result-label {
                    display: block;
                    font-size: 12px;
                    color: #64748b;
                    margin-bottom: 5px;
                }
                .result-value {
                    font-size: 20px;
                    font-weight: bold;
                    color: #1e293b;
                }
                .footer {
                    margin-top: 30px;
                    padding-top: 15px;
                    border-top: 1px solid #e2e8f0;
                    font-size: 12px;
                    color: #64748b;
                }
            </style>
        </head>
        <body>
            ${header ? header.outerHTML : ''}
            ${results ? results.innerHTML : ''}
            <div class="footer">
                <p>Generated by ElecCalc Pro - ${new Date().toLocaleString()}</p>
                <p>https://harrissohail6.github.io/Electrical-Load-Calculator</p>
            </div>
        </body>
        </html>
    `);

    printWindow.document.close();
    printWindow.print();
}

// ============================================
// RESPONSIVE HELPERS
// ============================================

/**
 * Check if device is mobile
 */
function isMobile() {
    return window.innerWidth < 768;
}

/**
 * Debounce function for resize events
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Handle resize events
window.addEventListener('resize', debounce(function() {
    // Close mobile menu on resize to desktop
    if (!isMobile()) {
        const nav = document.querySelector('.nav');
        const menuBtn = document.querySelector('.mobile-menu-btn');
        if (nav) nav.classList.remove('active');
        if (menuBtn) menuBtn.classList.remove('active');
    }
}, 250));

// ============================================
// ERROR HANDLING
// ============================================

/**
 * Show error message to user
 */
function showError(message) {
    // Create error toast
    const toast = document.createElement('div');
    toast.className = 'error-toast';
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: #ef4444;
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        font-size: 14px;
        z-index: 1000;
        animation: slideUp 0.3s ease;
    `;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideDown 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Add animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes slideUp {
        from { transform: translateX(-50%) translateY(100%); opacity: 0; }
        to { transform: translateX(-50%) translateY(0); opacity: 1; }
    }
    @keyframes slideDown {
        from { transform: translateX(-50%) translateY(0); opacity: 1; }
        to { transform: translateX(-50%) translateY(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// ============================================
// ANALYTICS (Optional)
// ============================================

/**
 * Track calculator usage (implement your own analytics)
 */
function trackCalculation(calculatorName) {
    // Placeholder for analytics
    // Could integrate with Google Analytics, Plausible, etc.
    console.log(`Calculation performed: ${calculatorName}`);
}

// ============================================
// EXPORT FUNCTIONALITY
// ============================================

/**
 * Export results to CSV
 */
function exportToCSV(calculatorId) {
    const panel = document.getElementById(calculatorId);
    if (!panel) return;

    const results = panel.querySelectorAll('.result-item');
    let csv = 'Parameter,Value\n';

    results.forEach(item => {
        const label = item.querySelector('.result-label')?.textContent || '';
        const value = item.querySelector('.result-value')?.textContent || '';
        csv += `"${label}","${value}"\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${calculatorId}_results.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
}

console.log('ElecCalc Pro initialized successfully');
