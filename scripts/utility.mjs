

export function renderWithTemplate(template, parentElement) {
    parentElement.innerHTML = template;
}

export async function loadTemplate(path) {
    const res = await fetch(path);
    const template = await res.text();
    return template;
}

export async function loadHeadFoot() {
    const headTemplate = await loadTemplate("/partials/header.html");
    const headElement = document.querySelector(".main-header");
    renderWithTemplate(headTemplate, headElement);

    const footTemplate = await loadTemplate("/partials/footer.html");
    const footElement = document.querySelector(".main-footer");
    renderWithTemplate(footTemplate, footElement);

    initHamMenu();
}

export async function sessionKeyToPhoto(key) {
    const response = await fetch("./json/session-keys.json");
    const data = await response.json();
    console.log("photo data: ", data);
    console.log("key: ", key);
    const photo = data[key].photo;
    return photo;
}

export async function sessionKeyToTrack(key) {
    const response = await fetch("./json/session-keys.json");
    const data = await response.json();
    const track = data[key].number;
    return track;
}

export async function sessionKeyToName(key) {
    const response = await fetch("./json/session-keys.json");
    const data = await response.json();
    const track = data[key].name;
    return track;
}

function initHamMenu() {
    const mainnav = document.querySelector(".navigation")
    const hambutton = document.querySelector("#menu")
    const secondnav = document.querySelector(".menu-list")


    console.log("main", mainnav);
    console.log("hambutton", hambutton);
    console.log("second", secondnav);

    hambutton.addEventListener("click", () => {
        mainnav.classList.toggle("show");
        hambutton.classList.toggle("show");
        secondnav.classList.toggle("show");
    })
}


