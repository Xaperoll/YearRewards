var pages = document.querySelectorAll(".page");

function showPage(name) {
    for (const page of pages) {
        page.hidden = page.dataset.page !== name;
    }
}

document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-go]');
    if (!trigger) return;
    showPage(trigger.dataset.go);
});