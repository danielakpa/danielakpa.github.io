document.addEventListener("DOMContentLoaded", function () {
    const menuToggle = document.getElementById("menu-toggle");
    const navigation = document.getElementById("navigation");
    const year = document.getElementById("year");

    // Display the current year in the footer.
    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // Handle the mobile navigation menu.
    if (menuToggle && navigation) {
        menuToggle.addEventListener("click", function () {
            const isOpen = navigation.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );

            menuToggle.innerHTML = isOpen
                ? '<i data-lucide="x"></i>'
                : '<i data-lucide="menu"></i>';

            if (window.lucide) {
                window.lucide.createIcons();
            }
        });

        // Close the mobile menu after selecting a link.
        navigation.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navigation.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation");
                menuToggle.innerHTML = '<i data-lucide="menu"></i>';

                if (window.lucide) {
                    window.lucide.createIcons();
                }
            });
        });
    }

    // Load Lucide icons when the library is available.
    if (window.lucide) {
        window.lucide.createIcons();
    }
});