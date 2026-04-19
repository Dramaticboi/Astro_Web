import { Starfield } from './components/starfield.js';
import { initUI } from './components/ui.js';

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Canvas Starfield Background
    const starfield = new Starfield('starfield');
    
    // Initialize UI components, animations, and data rendering
    initUI();
});
