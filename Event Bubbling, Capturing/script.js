const grandparent = document.getElementById('grandparent');
const parent = document.getElementById('parent');
const child = document.getElementById('child');
const logBox = document.getElementById('log');

function showMessage(text) {
    logBox.innerHTML += `<br>${text}`;
}

logBox.addEventListener('click', () => {
    logBox.innerHTML = 'Log cleared.';
});

grandparent.addEventListener('click', () => {
    showMessage('Grandparent - Bubbling');
}, false);

grandparent.addEventListener('click', () => {
    showMessage('Grandparent - Capturing');
}, true);

parent.addEventListener('click', () => {
    showMessage('Parent clicked');
});

child.addEventListener('click', () => {
    showMessage('Child clicked');
});