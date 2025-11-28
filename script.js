const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav ul');

toggle.addEventListener('click', () => {
    nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
});
