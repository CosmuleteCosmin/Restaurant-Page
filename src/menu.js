export function loadMenu() {
    const content = document.getElementById('content');
    
    const menuContainer = document.createElement('div');
    menuContainer.classList.add('menu-container');

    const title = document.createElement('h1');
    title.textContent = 'Our Menu';
    menuContainer.appendChild(title);

    const items = [
        { name: 'Odin Burger', price: '$15', desc: 'A giant burger fit for a god. Served with golden fries.' },
        { name: 'Valhalla Pasta', price: '$12', desc: 'Fresh pasta with cream sauce and mushrooms from the World Tree.' },
        { name: 'Thor Steak', price: '$22', desc: 'Thunder-grilled beef with roasted vegetables.' },
        { name: 'Loki Salad', price: '$10', desc: 'A deceptive mix of greens, fruits, and a spicy vinaigrette.' }
    ];

    items.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.classList.add('menu-item');

        const itemName = document.createElement('h3');
        itemName.textContent = `${item.name} - ${item.price}`;
        
        const itemDesc = document.createElement('p');
        itemDesc.textContent = item.desc;

        itemDiv.appendChild(itemName);
        itemDiv.appendChild(itemDesc);
        menuContainer.appendChild(itemDiv);
    });

    content.appendChild(menuContainer);
}
