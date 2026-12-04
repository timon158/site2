import { readData } from "./data.js";

const status = document.querySelector("#profile-status");
const personTemplate = document.querySelector("#person-card");

function createLink(label, url) {
    const link = document.createElement("a");
    link.textContent = label;
    link.href = url;
    return link;
}

function renderProgram(program) {
    const container = document.querySelector("#program-content");

    if (program.name) {
        const heading = document.createElement("h3");
        heading.textContent = program.name;
        container.append(heading);
    }

    const description = document.createElement("p");
    description.textContent = program.description || "Сведения о программе пока не добавлены.";
    container.append(description);

    const site = document.createElement("p");
    if (program.url) {
        site.append(createLink("Открыть страницу программы", program.url));
    } else {
        site.textContent = "Ссылка на страницу программы пока не добавлена.";
    }
    container.append(site);
}

function renderPerson(role, person, links) {
    const container = document.querySelector(`#${role} [data-profile]`);
    const card = personTemplate.content.cloneNode(true);
    const portrait = card.querySelector("[data-portrait]");

    if (person.photo) {
        const image = document.createElement("img");
        image.src = person.photo;
        image.alt = person.fullName ? `Фото: ${person.fullName}` : "Фото";
        portrait.append(image);
    } else {
        portrait.textContent = "Фото не добавлено";
    }

    card.querySelector("[data-full-name]").textContent = person.fullName || "Имя не добавлено";

    const email = card.querySelector("[data-email]");
    if (person.email) {
        email.append(createLink(person.email, `mailto:${person.email}`));
    } else {
        email.textContent = "Почта не добавлена";
    }

    const list = card.querySelector("[data-links]");
    for (const [label, url] of links) {
        const item = document.createElement("li");
        if (url) {
            item.append(createLink(label, url));
        } else {
            item.textContent = `${label}: ссылка не добавлена`;
        }
        list.append(item);
    }

    container.replaceChildren(card);
}

async function showProfiles() {
    try {
        const { program, student, director, manager } = await readData("program.json");

        renderProgram(program);
        renderPerson("student", student, [
            ["Контрольная работа 1", student.work1Url],
            ["Контрольная работа 2", student.work2Url],
        ]);
        renderPerson("director", director, [
            ["Страница руководителя", director.profileUrl],
        ]);
        renderPerson("manager", manager, [
            ["Страница менеджера", manager.profileUrl],
        ]);

        status.hidden = true;
    } catch (error) {
        status.textContent = "Не удалось загрузить сведения о программе. Попробуй обновить страницу.";
        console.error(error);
    }
}

showProfiles();
