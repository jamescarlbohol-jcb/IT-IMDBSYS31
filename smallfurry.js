
document.addEventListener("DOMContentLoaded", function () {

    // NAVIGATION DROPDOWNS
    const dropdowns = document.querySelectorAll(".nav-dropdown");

    dropdowns.forEach(dropdown => {
        const button = dropdown.querySelector(".dropdown-toggle");

        button.addEventListener("click", function (event) {
            event.stopPropagation();

            dropdowns.forEach(other => {
                if (other !== dropdown) {
                    other.classList.remove("open");
                }
            });

            dropdown.classList.toggle("open");
        });
    });

    document.addEventListener("click", function () {
        dropdowns.forEach(dropdown => dropdown.classList.remove("open"));
    });

    document.querySelectorAll(".dropdown-menu").forEach(menu => {
        menu.addEventListener("click", event => event.stopPropagation());
    });

    // FILTER ACCORDIONS
    document.querySelectorAll(".filter-toggle").forEach(button => {
        button.addEventListener("click", function () {
            const group = this.closest(".filter-group");
            group.classList.toggle("open");

            const indicator = this.querySelector("span");
            indicator.textContent = group.classList.contains("open") ? "−" : "+";
        });
    });

    // PET FILTERING AND SEARCH
    const searchInput = document.getElementById("petSearch");
    const petCards = [...document.querySelectorAll(".pet-card")];
    const resultCount = document.getElementById("resultCount");
    const noResults = document.getElementById("noResults");
    const petGrid = document.getElementById("petGrid");
    const sortPets = document.getElementById("sortPets");

    function applyFilters() {
        const searchTerm = searchInput.value.toLowerCase().trim();

        const selected = {
            type: [...document.querySelectorAll('[data-filter="type"]:checked')].map(input => input.value),
            age: [...document.querySelectorAll('[data-filter="age"]:checked')].map(input => input.value),
            gender: [...document.querySelectorAll('[data-filter="gender"]:checked')].map(input => input.value),
            size: [...document.querySelectorAll('[data-filter="size"]:checked')].map(input => input.value)
        };

        let visibleCount = 0;

        petCards.forEach(card => {
            const matchesSearch =
                card.dataset.name.includes(searchTerm) ||
                card.dataset.type.toLowerCase().includes(searchTerm) ||
                card.querySelector(".pet-breed").textContent.toLowerCase().includes(searchTerm);

            const matchesType = !selected.type.length || selected.type.includes(card.dataset.type);
            const matchesAge = !selected.age.length || selected.age.includes(card.dataset.age);
            const matchesGender = !selected.gender.length || selected.gender.includes(card.dataset.gender);
            const matchesSize = !selected.size.length || selected.size.includes(card.dataset.size);

            const show = matchesSearch && matchesType && matchesAge && matchesGender && matchesSize;

            card.style.display = show ? "" : "none";

            if (show) visibleCount++;
        });

        resultCount.textContent = visibleCount;
        noResults.hidden = visibleCount !== 0;
        petGrid.style.display = visibleCount === 0 ? "none" : "grid";
    }

    searchInput.addEventListener("input", applyFilters);

    document.querySelectorAll(".filter-options input").forEach(input => {
        input.addEventListener("change", applyFilters);
    });

    document.getElementById("searchButton").addEventListener("click", applyFilters);

    // SORT PETS
    sortPets.addEventListener("change", function () {
        const sortedCards = [...petCards];

        if (this.value === "name") {
            sortedCards.sort((a, b) => a.dataset.name.localeCompare(b.dataset.name));
        } else if (this.value === "name-desc") {
            sortedCards.sort((a, b) => b.dataset.name.localeCompare(a.dataset.name));
        }

        sortedCards.forEach(card => petGrid.appendChild(card));
        applyFilters();
    });

    // CLEAR FILTERS
    function resetFilters() {
        searchInput.value = "";

        document.querySelectorAll(".filter-options input").forEach(input => {
            input.checked = false;
        });

        sortPets.value = "default";

        petCards.forEach(card => {
            petGrid.appendChild(card);
            card.style.display = "";
        });

        applyFilters();
    }

    document.getElementById("clearFilters").addEventListener("click", resetFilters);
    document.getElementById("resetSearch").addEventListener("click", resetFilters);

    // FAVORITE BUTTONS
    document.querySelectorAll(".heart-button").forEach(button => {
        button.addEventListener("click", function () {
            this.classList.toggle("favorited");
            this.textContent = this.classList.contains("favorited") ? "♥" : "♡";
        });
    });

    // PROFILE BUTTONS
    document.querySelectorAll(".view-profile").forEach(button => {
        button.addEventListener("click", function () {
            const petName = this.closest(".pet-card").querySelector("h3").textContent;
            alert("You selected " + petName + "! Pet profile page coming soon.");
        });
    });

    applyFilters();
});
