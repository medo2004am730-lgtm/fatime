function showPage() {
    const id = location.hash.slice(1);
    const page = document.getElementById(id);

    document.querySelectorAll('.page').forEach(p =>
        p.classList.toggle('active',
            p === (page && page.classList.contains('page')
            ? page : document.getElementById('index')))
    );
}

window.addEventListener('hashchange', showPage);
showPage();

const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();
    alert("Demo completed. No data was sent.");
    form.reset();
});