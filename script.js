const content = document.getElementById("content");
const header = document.querySelector("header");

function getParameter(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}

function setActiveMenu(page) {
    const links = document.querySelectorAll("nav a");
    links.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "index.html?p=" + page) {
            link.classList.add("active");
        }
    });
}

function loadPage(page) {
    if (page === "home" || !page) {
        content.innerHTML = `
        <section id="beranda" class="hero-section">
            <div class="hero-text">
                <h1>Temukan Kost Nyaman & Aman di <span>Manado</span></h1>
                <p>Pilihan lengkap untuk siapa saja yang mencari hunian strategis dan nyaman dengan fasilitas lengkap.</p>
            </div>
            <div class="hero-image">
            </div>
        </section>
        `;
    } else {

        fetch(page + ".html")
            .then(response => {
                if (!response.ok) throw new Error("Halaman tidak ditemukan");
                return response.text();
            })
            .then(data => content.innerHTML = data)
            .catch(() => content.innerHTML = "<h2>Halaman tidak ditemukan</h2>");
    }
}

function updateHeader() {
    header.classList.add("header-solid");
    header.classList.remove("header-transparent");
}

let page = getParameter("p") || "home";

// Jalankan
loadPage(page);
setActiveMenu(page);
updateHeader();
