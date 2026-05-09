export function loadContact() {
    const content = document.getElementById('content');

    const contactContainer = document.createElement('div');
    contactContainer.classList.add('contact-container');

    const title = document.createElement('h1');
    title.textContent = 'Contact Us';

    const info = document.createElement('div');
    info.classList.add('contact-info');

    const address = document.createElement('p');
    address.innerHTML = '<strong>📍 Address:</strong> Rainbow Bridge, Bifrost 77, Asgard';

    const phone = document.createElement('p');
    phone.innerHTML = '<strong>📞 Phone:</strong> 0800-ODIN-FOOD';

    const email = document.createElement('p');
    email.innerHTML = '<strong>✉️ Email:</strong> hungry@valhalla.com';

    info.appendChild(address);
    info.appendChild(phone);
    info.appendChild(email);

    contactContainer.appendChild(title);
    contactContainer.appendChild(info);
    content.appendChild(contactContainer);
}
