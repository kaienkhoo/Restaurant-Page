function loadHome() {
    const content = document.getElementById('content');

    const heading = document.createElement('h1');
    heading.textContent = 'Welcome to the restaurant !';
    content.appendChild(heading);

    const image = document.createElement('img');
    image.src = 'https://plus.unsplash.com/premium_photo-1661883237884-263e8de8869b?q=80&w=1778&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';
    image.alt = 'Delicious food';
    content.appendChild(image);

    const description = document.createElement('p');
    description.textContent = 'Explore our diverse menu filled with delightful dishes to satisfy your cravings.';
    content.appendChild(description);
}

export { loadHome };