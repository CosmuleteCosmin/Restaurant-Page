import './style.css';
import { loadHome } from './home.js';
import { loadMenu } from './menu.js';
import { loadContact } from './contact.js';

const content = document.getElementById('content');

function clearContent() {
    content.innerHTML = '';
}

function initButtons() {
    const homeBtn = document.getElementById('home-btn');
    const menuBtn = document.getElementById('menu-btn');
    const contactBtn = document.getElementById('contact-btn');

    homeBtn.addEventListener('click', () => {
        clearContent();
        loadHome();
    });

    menuBtn.addEventListener('click', () => {
        clearContent();
        loadMenu();
    });

    contactBtn.addEventListener('click', () => {
        clearContent();
        loadContact();
    });
}

// Initial page load
loadHome();
initButtons();
