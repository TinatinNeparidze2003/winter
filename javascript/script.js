// 1. ფუნქცია თოვლის ფანტელის შესაქმნელად
function createSnowflake() {
    const snowflake = document.createElement('div');
    snowflake.className = 'snowflake';
    snowflake.innerHTML = '❅'; // თოვლის ფანტელის სიმბოლო

    // შემთხვევითი პოზიცია და ანიმაციის პარამეტრები
    const leftPos = Math.random() * 100; // 0-დან 100%-მდე
    const delay = Math.random() * 10;    // დაყოვნება 0-დან 10 წამამდე
    const duration = Math.random() * 5 + 5; // ვარდნის სიჩქარე 5-დან 10 წამამდე

    snowflake.style.left = `${leftPos}%`;
    snowflake.style.animationDelay = `${delay}s`;
    snowflake.style.animationDuration = `${duration}s`;

    return snowflake;
}

// 2. ფუნქცია თოვლის დასამატებლად
function addSnow(count) {
    const container = document.getElementById('snow-container');
    for (let i = 0; i < count; i++) {
        container.appendChild(createSnowflake());
    }
}

// 3. ფუნქცია თოვლის შესამცირებლად
function removeSnow(count) {
    const container = document.getElementById('snow-container');
    const snowflakes = container.querySelectorAll('.snowflake');
    for (let i = 0; i < count && i < snowflakes.length; i++) {
        container.removeChild(snowflakes[i]);
    }
}

// 4. ფუნქცია ფერის შესაცვლელად
function toggleColor() {
    const snowflakes = document.querySelectorAll('.snowflake');
    snowflakes.forEach(snowflake => {
        if (snowflake.style.color === 'white') {
            snowflake.style.color = 'blue';
        } else {
            snowflake.style.color = 'white';
        }
    });
}

// 5. საწყისი თოვლის რაოდენობა
addSnow(50);

// 6. ღილაკების მოვლენების დამუშავება
document.getElementById('increase-snow').addEventListener('click', () => {
    addSnow(10);
});

document.getElementById('decrease-snow').addEventListener('click', () => {
    removeSnow(10);
});

document.getElementById('toggle-color').addEventListener('click', toggleColor);