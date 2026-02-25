export function renderDashboardStats() {
    const metrics = generateStatsData();

    const section = document.createElement("section");
    section.className = "dashboard";

    metrics.forEach(({ title, amount }) => {
        const box = document.createElement("div");
        box.className = "stat-box";

        const heading = document.createElement("h3");
        heading.textContent = title;

        const value = document.createElement("p");
        value.textContent = amount;

        box.append(heading, value);
        section.appendChild(box);
    });

    document.body.appendChild(section);
}

function generateStatsData() {
    return [
        { title: "Aktywni użytkownicy", amount: randomNumber(1000) },
        { title: "Nowe zamówienia", amount: randomNumber(500) },
        { title: "Alerty systemowe", amount: randomNumber(50) }
    ];
}

const randomNumber = (max) => Math.floor(Math.random() * max);
