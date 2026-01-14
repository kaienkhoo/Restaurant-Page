import './styles.css';
import { loadHome } from './home.js';
import { loadMenu } from './menu.js';

loadHome();


function clearContent() {
    const content = document.getElementById('content');
    content.innerHTML = '';
}

const homeButton = document.getElementById('home-btn');
const menuButton = document.getElementById('menu-btn');
const contactButton = document.getElementById('contact-btn');

homeButton.addEventListener('click', () => {
    clearContent();
    loadHome();
});

menuButton.addEventListener('click', () => {
    clearContent();
    loadMenu();
});