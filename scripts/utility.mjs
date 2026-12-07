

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
}

