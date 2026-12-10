//your JS code here. If required.
const bands = [
    'The Plot in You',
    'The Devil Wears Prada',
    'Pierce the Veil',
    'Norma Jean',
    'The Bled',
    'Say Anything',
    'The Midway State',
    'We Came as Romans',
    'Counterparts',
    'Oh, Sleeper',
    'A Skylit Drive',
    'Anywhere But Here',
    'An Old Dog'
];

// Remove a, an, the from the beginning for comparison
function strip(name) {
    return name.replace(/^(a |an |the )/i, '');
}

// Sort alphabetically using cleaned names
const sortedBands = [...bands].sort((a, b) => {
    return strip(a).localeCompare(strip(b));
});

// Display the original names
const bandList = document.getElementById('band');

bandList.innerHTML = sortedBands
    .map(band => `<li>${band}</li>`)
    .join('');