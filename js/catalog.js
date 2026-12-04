import { readData } from "./data.js";

const grid = document.querySelector("#coffee-grid");
const template = document.querySelector("#coffee-card");
const status = document.querySelector("#catalog-status");

async function showCatalog() {
    try {
        const coffees = await readData("coffee.json");
        const cards = document.createDocumentFragment();

        for (const coffee of coffees) {
            const card = template.content.cloneNode(true);
            card.querySelector("[data-name]").textContent = coffee.name;
            card.querySelector("[data-origin]").textContent = `${coffee.type} · ${coffee.origin}`;
            card.querySelector("[data-taste]").textContent = coffee.taste;
            card.querySelector("[data-method]").textContent = `Заваривание: ${coffee.method}`;

            const orderLink = card.querySelector("[data-order]");
            const params = new URLSearchParams({ coffee: coffee.name });
            orderLink.href = `order.html?${params}`;
            orderLink.setAttribute("aria-label", `Выбрать для заказа: ${coffee.name}`);
            cards.append(card);
        }

        grid.replaceChildren(cards);
        status.hidden = true;
    } catch (error) {
        status.textContent = "Не удалось загрузить каталог. Попробуй обновить страницу.";
        console.error(error);
    }
}

showCatalog();
