document.addEventListener("DOMContentLoaded", function () {

    // NAVIGATION DROPDOWNS
    const dropdowns = document.querySelectorAll(".nav-dropdown");

    dropdowns.forEach(function (dropdown) {
        const toggle = dropdown.querySelector(":scope > .dropdown-toggle");

        if (!toggle) return;

        toggle.addEventListener("click", function (event) {
            event.stopPropagation();

            const willOpen = !dropdown.classList.contains("open");

            dropdowns.forEach(item => item.classList.remove("open"));

            if (willOpen) {
                dropdown.classList.add("open");
            }
        });
    });

    // ALL ABOUT PETS SUBMENUS
    document.querySelectorAll(".about-group-toggle").forEach(function (toggle) {
        toggle.addEventListener("click", function (event) {
            event.stopPropagation();

            const group = toggle.closest(".about-group");
            const willOpen = !group.classList.contains("open");

            group.parentElement.querySelectorAll(".about-group").forEach(function (item) {
                item.classList.remove("open");
            });

            if (willOpen) {
                group.classList.add("open");
            }
        });
    });

    // CLOSE DROPDOWNS WHEN CLICKING OUTSIDE
    document.addEventListener("click", function (event) {
        if (!event.target.closest(".nav-dropdown")) {
            dropdowns.forEach(item => item.classList.remove("open"));
        }
    });

    // FILTER ACCORDIONS
    document.querySelectorAll(".filter-toggle").forEach(function (toggle) {
        toggle.addEventListener("click", function () {
            toggle.closest(".filter-group").classList.toggle("open");
        });
    });

    // PET ELEMENTS
    const grid = document.getElementById("petGrid");
    const cards = Array.from(document.querySelectorAll(".pet-card"));
    const count = document.getElementById("petCount");
    const noResults = document.getElementById("noResults");

    const searchInput = document.getElementById("shelterSearch");
    const searchButton = document.getElementById("shelterSearchBtn");
    const sortSelect = document.getElementById("sortPets");
    const clearButton = document.getElementById("clearFilters");

    // GET SELECTED FILTER VALUES
    function selectedValues(selector) {
        return Array.from(
            document.querySelectorAll(selector + ":checked")
        ).map(input => input.value.toLowerCase());
    }

    // FILTER DOGS
    function filterPets() {
        const query = searchInput
            ? searchInput.value.trim().toLowerCase()
            : "";

        const breeds = selectedValues(".breed-filter");
        const ages = selectedValues(".age-filter");
        const genders = selectedValues(".gender-filter");

        let visibleCount = 0;

        cards.forEach(function (card) {
            const name = (card.dataset.name || "").toLowerCase();
            const breed = (card.dataset.breed || "").toLowerCase();
            const age = (card.dataset.age || "").toLowerCase();
            const gender = (card.dataset.gender || "").toLowerCase();

            const matchesSearch =
                !query ||
                name.includes(query) ||
                breed.includes(query);

            const matchesBreed =
                !breeds.length ||
                breeds.some(value => breed.includes(value));

            const matchesAge =
                !ages.length ||
                ages.includes(age);

            const matchesGender =
                !genders.length ||
                genders.includes(gender);

            const visible =
                matchesSearch &&
                matchesBreed &&
                matchesAge &&
                matchesGender;

            card.style.display = visible ? "flex" : "none";

            if (visible) {
                visibleCount++;
            }
        });

        if (count) {
            count.textContent = visibleCount;
        }

        if (noResults) {
            noResults.style.display = visibleCount ? "none" : "block";
        }
    }

    // SORT DOGS
    function sortPets() {
        if (!grid || !sortSelect) return;

        const sorted = [...cards];

        if (sortSelect.value === "name") {
            sorted.sort(function (a, b) {
                return (a.dataset.name || "").localeCompare(
                    b.dataset.name || ""
                );
            });
        }

        sorted.forEach(card => grid.appendChild(card));

        filterPets();
    }

    // FILTER EVENT LISTENERS
    document.querySelectorAll(
        ".breed-filter, .age-filter, .gender-filter"
    ).forEach(function (input) {
        input.addEventListener("change", filterPets);
    });

    // SEARCH EVENTS
    if (searchInput) {
        searchInput.addEventListener("input", filterPets);

        searchInput.addEventListener("keydown", function (event) {
            if (event.key === "Enter") {
                filterPets();
            }
        });
    }

    if (searchButton) {
        searchButton.addEventListener("click", filterPets);
    }

    // SORT EVENT
    if (sortSelect) {
        sortSelect.addEventListener("change", sortPets);
    }

    // CLEAR FILTERS
    if (clearButton) {
        clearButton.addEventListener("click", function () {

            document.querySelectorAll(
                ".breed-filter, .age-filter, .gender-filter"
            ).forEach(function (input) {
                input.checked = false;
            });

            if (searchInput) {
                searchInput.value = "";
            }

            if (sortSelect) {
                sortSelect.value = "newest";
            }

            sortPets();
        });
    }

    // FAVORITES
    document.querySelectorAll(
        ".heart-button, .favorite-button"
    ).forEach(function (button) {

        button.addEventListener("click", function () {

            const card = button.closest(".pet-card");

            if (!card) return;

            const heart = card.querySelector(".heart-button");

            const isFavorite = !heart.classList.contains("favorited");

            heart.classList.toggle("favorited", isFavorite);
            heart.textContent = isFavorite ? "♥" : "♡";

            const favoriteButton = card.querySelector(".favorite-button");

            if (favoriteButton) {
                favoriteButton.textContent = isFavorite
                    ? "♥ SAVED"
                    : "♧ SAVE PET";

                favoriteButton.classList.toggle("favorited", isFavorite);
            }
        });
    });

    // VIEW PROFILE
    document.querySelectorAll(".view-profile").forEach(function (button) {

        button.addEventListener("click", function () {

            const card = button.closest(".pet-card");

            if (!card) return;

            const name = card.dataset.name || "Dog";
            const breed = card.dataset.breed || "Not specified";
            const age = card.dataset.age || "Not specified";
            const gender = card.dataset.gender || "Not specified";

            alert(
                name +
                "\nBreed: " + breed +
                "\nAge: " + age +
                "\nGender: " + gender +
                "\n\nThis is a sample PAWS pet profile."
            );
        });
    });

    // MATCHING QUIZ BUTTONS
    document.querySelectorAll(
        ".purple-button, .match-banner button"
    ).forEach(function (button) {

        button.addEventListener("click", function () {
            alert("The PAWS pet-matching quiz will be available soon.");
        });
    });

    // INITIAL DISPLAY
    filterPets();

});