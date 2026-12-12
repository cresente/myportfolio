
const track = document.querySelector(".pages-track");
const pageLinks = document.querySelectorAll("[data-page]");
const navLinks = document.querySelectorAll(".nav-links a");

const pageNames = ["home", "about", "skills", "contact"];

function showPage(index) {
    const pageIndex = Math.max(0, Math.min(3, index));

    track.style.transform = `translateX(-${pageIndex * 25}%)`;

    navLinks.forEach(link => {
        link.classList.toggle(
            "active",
            Number(link.dataset.page) === pageIndex
        );
    });

    history.replaceState(null, "", `#${pageNames[pageIndex]}`);
}

pageLinks.forEach(link => {
    link.addEventListener("click", function(event) {
        event.preventDefault();
        showPage(Number(this.dataset.page));
    });
});

const initialPage = pageNames.indexOf(location.hash.slice(1));

showPage(initialPage >= 0 ? initialPage : 0);
