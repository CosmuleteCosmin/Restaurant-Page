export function loadHome() {
    const content = document.querySelector('#content');
    
    const homeContainer = document.createElement('div');
    homeContainer.classList.add('home-container');

    const headline = document.createElement('h1');
    headline.classList.add('headline');
    headline.textContent = 'The Odin Gastronomy';

    const image = document.createElement('img');
    image.classList.add('hero-image');
    image.src = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80';
    image.alt = 'Restaurant interior';

    const description = document.createElement('div');
    description.classList.add('description');

    const p1 = document.createElement('p');
    p1.textContent = 'Welcome to the best restaurant in the Norse digital world! We serve fresh, hand-crafted code... wait, we mean food! Our ingredients are sourced directly from the local branches and served with a side of perfect syntax.';

    const p2 = document.createElement('p');
    p2.textContent = 'Visit us for an unforgettable experience where flavor meets logic.';

    description.appendChild(p1);
    description.appendChild(p2);

    homeContainer.appendChild(headline);
    homeContainer.appendChild(image);
    homeContainer.appendChild(description);

    content.appendChild(homeContainer);
}
