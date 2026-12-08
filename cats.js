
document.addEventListener("DOMContentLoaded", function () {

    // NAVIGATION DROPDOWNS
    const dropdowns = document.querySelectorAll(".nav-dropdown");

    function closeDropdowns() {
        dropdowns.forEach(dropdown => dropdown.classList.remove("open"));

        document.querySelectorAll(".about-group").forEach(group => {
            group.classList.remove("open");
        });
    }

    dropdowns.forEach(dropdown => {
        const toggle = dropdown.querySelector(":scope > .dropdown-toggle");

        if (!toggle) return;

        toggle.addEventListener("click", function (event) {
            event.preventDefault();
            event.stopPropagation();

            const wasOpen = dropdown.classList.contains("open");

            closeDropdowns();

            if (!wasOpen) {
                dropdown.classList.add("open");
            }
        });
    });

    document.querySelectorAll(".about-group-toggle").forEach(toggle => {
        toggle.addEventListener("click", function (event) {
            event.preventDefault();
            event.stopPropagation();

            const group = toggle.closest(".about-group");
            const menu = toggle.closest(".about-menu");

            if (!group || !menu) return;

            const wasOpen = group.classList.contains("open");

            menu.querySelectorAll(".about-group").forEach(item => {
                item.classList.remove("open");
            });

            if (!wasOpen) {
                group.classList.add("open");
            }
        });
    });

    document.addEventListener("click", function (event) {
        if (!event.target.closest(".nav-dropdown")) {
            closeDropdowns();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeDropdowns();
        }
    });


    // FILTER ACCORDIONS
    document.querySelectorAll(".filter-toggle").forEach(toggle => {
        toggle.addEventListener("click", function () {
            const group = toggle.closest(".filter-group");

            if (!group) return;

            group.classList.toggle("open");

            const symbol = toggle.querySelector("span");

            if (symbol) {
                symbol.textContent = group.classList.contains("open") ? "−" : "+";
            }
        });
    });


    // CAT ELEMENTS
    const catCards = Array.from(document.querySelectorAll(".cat-card"));
    const catCount = document.getElementById("catCount");
    const catGrid = document.getElementById("catGrid");
    const noResults = document.getElementById("noResults");

    const searchInput = document.getElementById("catSearch");
    const searchButton = document.getElementById("searchButton");


    // GET SELECTED FILTER VALUES
    function getSelectedValues(selector) {
        return Array.from(document.querySelectorAll(selector + ":checked"))
            .map(input => input.value);
    }


    // FILTER CATS
    function filterCats() {
        const searchValue = searchInput.value.trim().toLowerCase();

        const ages = getSelectedValues(".age-filter");
        const genders = getSelectedValues(".gender-filter");
        const sizes = getSelectedValues(".size-filter");
        const coats = getSelectedValues(".coat-filter");
        const goodWith = getSelectedValues(".good-filter");

        let visibleCount = 0;

        catCards.forEach(card => {
            const name = (card.dataset.name || "").toLowerCase();
            const breed = (card.dataset.breed || "").toLowerCase();

            const age = card.dataset.age || "";
            const gender = card.dataset.gender || "";
            const size = card.dataset.size || "";
            const coat = card.dataset.coat || "";

            const good = (card.dataset.good || "").split(" ");

            const matchesSearch =
                searchValue === "" ||
                name.includes(searchValue) ||
                breed.includes(searchValue);

            const matchesAge =
                ages.length === 0 || ages.includes(age);

            const matchesGender =
                genders.length === 0 || genders.includes(gender);

            const matchesSize =
                sizes.length === 0 || sizes.includes(size);

            const matchesCoat =
                coats.length === 0 || coats.includes(coat);

            const matchesGood =
                goodWith.length === 0 ||
                goodWith.every(value => good.includes(value));

            const visible =
                matchesSearch &&
                matchesAge &&
                matchesGender &&
                matchesSize &&
                matchesCoat &&
                matchesGood;

            card.style.display = visible ? "" : "none";

            if (visible) visibleCount++;
        });

        catCount.textContent = visibleCount;

        noResults.style.display =
            visibleCount === 0 ? "block" : "none";
    }


    // SEARCH
    searchButton.addEventListener("click", filterCats);

    searchInput.addEventListener("input", filterCats);


    // FILTER CHANGE EVENTS
    document.querySelectorAll(
        ".age-filter, .gender-filter, .size-filter, .coat-filter, .good-filter"
    ).forEach(input => {
        input.addEventListener("change", filterCats);
    });


    // CLEAR FILTERS
    function clearAllFilters() {
        document.querySelectorAll(
            ".filter-options input[type='checkbox']"
        ).forEach(input => {
            input.checked = false;
        });

        searchInput.value = "";

        filterCats();
    }

    document.getElementById("clearFilters")
        .addEventListener("click", clearAllFilters);

    document.getElementById("resetSearch")
        .addEventListener("click", clearAllFilters);


    // SORT CATS
    const sortSelect = document.getElementById("sortCats");

    sortSelect.addEventListener("change", function () {
        const sortedCards = [...catCards];

        if (sortSelect.value === "name") {
            sortedCards.sort((a, b) => {
                return a.dataset.name.localeCompare(b.dataset.name);
            });
        }

        sortedCards.forEach(card => catGrid.appendChild(card));
    });


    // FAVORITE BUTTONS
    document.querySelectorAll(".heart-button").forEach(button => {
        button.addEventListener("click", function () {
            button.classList.toggle("favorited");

            button.textContent =
                button.classList.contains("favorited") ? "♥" : "♡";
        });
    });


    // CAT PROFILE BUTTONS
    document.querySelectorAll(".view-profile").forEach(button => {
        button.addEventListener("click", function () {
            const card = button.closest(".cat-card");
            const catName = card.dataset.name;

            alert(
                "You selected " + catName +
                "! A cat profile and adoption application can be connected here."
            );
        });
    });


    // INITIAL DISPLAY
    filterCats();

});
