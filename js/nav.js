const navToggle = document.getElementById("nav-toggle");
const nav = document.querySelector("nav");
const navLinks = nav.querySelectorAll("a");

// toggle mobile menu & highlight

navToggle.addEventListener("click", function () {
    nav.classList.toggle("open");
});

function highlightActiveLink() {
    const currentPage = window.location.pathname.split("/").pop();

    navLinks.forEach(function (link) {
        const linkHref = link.getAttribute("href");

        if (linkHref === currentPage) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });
}

highlightActiveLink();