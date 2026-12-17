// SEARCH BAR

const searchBar = document.getElementById("searchBar");

searchBar.addEventListener("keyup", function () {

    const searchText = searchBar.value.toLowerCase();

    const rows = document.querySelectorAll(".projectRow");

    rows.forEach(function (row) {

        const title =
            row.cells[0].textContent.toLowerCase();

        if (title.includes(searchText)) {
            row.style.display = "";
        }
        else {
            row.style.display = "none";
        }

    });

});

// POPUP

const popup = document.getElementById("popup");
const closePopup = document.getElementById("closePopup");

const popupTitle =
    document.getElementById("popupTitle");

const popupDescription =
    document.getElementById("popupDescription");

const popupTechnology =
    document.getElementById("popupTechnology");


closePopup.addEventListener("click", function () {

    popup.style.display = "none";

});

window.addEventListener("click", function (event) {

    if (event.target === popup) {
        popup.style.display = "none";
    }

});

fetch("/api/projects")
    .then(response => response.json())
    .then(projects => {

        const tableBody =
            document.getElementById("projectTableBody");

        projects.forEach(project => {

            const row = document.createElement("tr");

            row.classList.add("projectRow");

            row.dataset.title = project.title;
            row.dataset.description = project.description;
            row.dataset.technology = project.technology;

            row.innerHTML = `
                <td>${project.title}</td>
                <td>${project.shortDescription}</td>
                <td>${project.technology}</td>
            `;

            row.addEventListener("click", function () {

    popupTitle.textContent =
        project.title;

    popupDescription.textContent =
        project.description;

    popupTechnology.textContent =
        project.technology;

    popup.style.display = "block";

});

tableBody.appendChild(row);

        });

    });