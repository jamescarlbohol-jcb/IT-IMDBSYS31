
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
                symbol.textContent =
                    group.classList.contains("open") ? "−" : "+";
            }
        });
    });


    // RABBIT ELEMENTS
    const rabbitCards = Array.from(
        document.querySelectorAll(".rabbit-card")
    );

    const rabbitCount = document.getElementById("rabbitCount");
    const rabbitGrid = document.getElementById("rabbitGrid");
    const noResults = document.getElementById("noResults");

    const searchInput = document.getElementById("rabbitSearch");
    const searchButton = document.getElementById("searchButton");


    // GET SELECTED FILTER VALUES
    function getSelectedValues(selector) {
        return Array.from(
            document.querySelectorAll(selector + ":checked")
        ).map(input => input.value);
    }


    // FILTER RABBITS
    function filterRabbits() {

        const searchValue = searchInput.value.trim().toLowerCase();

        const breeds = getSelectedValues(".breed-filter");
        const ages = getSelectedValues(".age-filter");
        const genders = getSelectedValues(".gender-filter");
        const sizes = getSelectedValues(".size-filter");
        const coats = getSelectedValues(".coat-filter");
        const goodWith = getSelectedValues(".good-filter");

        let visibleCount = 0;

        rabbitCards.forEach(card => {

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

            const matchesBreed =
                breeds.length === 0 ||
                breeds.some(value =>
                    breed.includes(value.toLowerCase())
                );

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
                matchesBreed &&
                matchesAge &&
                matchesGender &&
                matchesSize &&
                matchesCoat &&
                matchesGood;

            card.style.display = visible ? "" : "none";

            if (visible) {
                visibleCount++;
            }
        });

        rabbitCount.textContent = visibleCount;

        noResults.style.display =
            visibleCount === 0 ? "block" : "none";
    }


    // SEARCH
    searchButton.addEventListener("click", filterRabbits);

    searchInput.addEventListener("input", filterRabbits);

    searchInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            filterRabbits();
        }
    });


    // FILTER CHANGE EVENTS
    document.querySelectorAll(
        ".breed-filter, .age-filter, .gender-filter, .size-filter, .coat-filter, .good-filter"
    ).forEach(input => {
        input.addEventListener("change", filterRabbits);
    });


    // CLEAR FILTERS
    function clearAllFilters() {

        document.querySelectorAll(
            ".filter-options input[type='checkbox']"
        ).forEach(input => {
            input.checked = false;
        });

        searchInput.value = "";

        filterRabbits();
    }

    document.getElementById("clearFilters")
        .addEventListener("click", clearAllFilters);

    document.getElementById("resetSearch")
        .addEventListener("click", clearAllFilters);


    // SORT RABBITS
    const sortSelect = document.getElementById("sortRabbits");

    sortSelect.addEventListener("change", function () {

        const sortedCards = [...rabbitCards];

        if (sortSelect.value === "name") {
            sortedCards.sort((a, b) => {
                return a.dataset.name.localeCompare(b.dataset.name);
            });
        }

        // Default restores the original order.
        sortedCards.forEach(card => {
            rabbitGrid.appendChild(card);
        });

        filterRabbits();
    });


    // FAVORITE BUTTONS
    document.querySelectorAll(".heart-button").forEach(button => {

        button.addEventListener("click", function () {

            button.classList.toggle("favorited");

            button.textContent =
                button.classList.contains("favorited") ? "♥" : "♡";

        });

    });


    // RABBIT PROFILE BUTTONS
    document.querySelectorAll(".view-profile").forEach(button => {

        button.addEventListener("click", function () {

            const card = button.closest(".rabbit-card");

            if (!card) return;

            const rabbitName = card.dataset.name;
            const rabbitBreed = card.dataset.breed;
            const rabbitAge = card.dataset.age;
            const rabbitGender = card.dataset.gender;

            alert(
                "You selected " + rabbitName +
                "!\n\nBreed: " + rabbitBreed +
                "\nAge: " + rabbitAge +
                "\nGender: " + rabbitGender +
                "\n\nA rabbit profile and adoption application can be connected here."
            );

        });

    });


    // INITIAL DISPLAY
    filterRabbits();

});
