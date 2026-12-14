<script type="module">
import players from './players.js';

const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.cards');

function renderPlayers(category) {
    const container = document.getElementById(category);

    if (!container) return;

    container.innerHTML = '';

    const filteredPlayers = players.filter(
        player => player.category === category
    );

    filteredPlayers.forEach((player, index) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.style.animationDelay = `${index * 0.12}s`;

        const avatar = document.createElement('img');
        avatar.src = player.avatar;
        avatar.alt = player.name;

        const info = document.createElement('div');

        const name = document.createElement('b');
        name.textContent = player.role;

        const username = document.createElement('div');
        username.textContent = 'Username: ' + player.name;

        info.appendChild(name);
        info.appendChild(username);

        if (player.telegram) {
            const telegram = document.createElement('div');
            const link = document.createElement('a');

            link.href = player.telegram;
            link.textContent = 'Telegram';
            link.target = '_blank';
            link.rel = 'noopener noreferrer';

            telegram.appendChild(link);
            info.appendChild(telegram);
        }

        card.appendChild(avatar);
        card.appendChild(info);

        container.appendChild(card);
    });
}

tabs.forEach(tab => {
    tab.addEventListener('click', () => {

        tabs.forEach(button => {
            button.classList.remove('active');
        });

        panels.forEach(panel => {
            panel.classList.remove('active');
        });

        tab.classList.add('active');

        const category = tab.dataset.tab;

        document.getElementById(category).classList.add('active');

        renderPlayers(category);
    });
});

// Початкове завантаження
renderPlayers('leaders');

</script>
