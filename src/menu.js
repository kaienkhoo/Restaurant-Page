function loadMenu() {
    const content = document.getElementById('content');

    const menuDiv = document.createElement('div');
    menuDiv.classList.add('menu');

    const menuItems = [
        { name: 'Margherita Pizza', description: 'Classic pizza with tomatoes, mozzarella, and basil.', price: '$12' },
        { name: 'Caesar Salad', description: 'Crisp romaine lettuce with Caesar dressing, croutons, and Parmesan.', price: '$10' },
        { name: 'Spaghetti Carbonara', description: 'Pasta with eggs, cheese, pancetta, and pepper.', price: '$14' },
        { name: 'Tiramisu', description: 'Coffee-flavored Italian dessert.', price: '$8' }
    ];

    menuItems.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.classList.add('menu-item');

        const itemName = document.createElement('h2');
        itemName.textContent = item.name;
        itemDiv.appendChild(itemName);

        const itemDescription = document.createElement('p');
        itemDescription.textContent = item.description;
        itemDiv.appendChild(itemDescription);

        const itemPrice = document.createElement('span');
        itemPrice.textContent = item.price;
        itemDiv.appendChild(itemPrice);

        menuDiv.appendChild(itemDiv);
    });

    content.appendChild(menuDiv);
}   

export { loadMenu };