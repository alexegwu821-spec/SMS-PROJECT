document.addEventListener("DOMContentLoaded", function () {

    // =================================
    // SEARCH STUDENT RECORDS
    // =================================

    const searchInput = document.getElementById("studentSearch");
    const studentTable = document.getElementById("studentTable");
    const emptyMessage = document.getElementById("emptyMessage");

    if (searchInput && studentTable) {

        const studentRows = studentTable.querySelectorAll("tbody tr");

        searchInput.addEventListener("input", function () {

            const searchTerm = searchInput.value.toLowerCase().trim();
            let visibleRows = 0;

            studentRows.forEach(function (row) {

                const rowText = row.textContent.toLowerCase();
                const matches = rowText.includes(searchTerm);

                row.hidden = !matches;

                if (matches) {
                    visibleRows++;
                }

            });

            if (emptyMessage) {
                emptyMessage.hidden = visibleRows !== 0;
            }

        });

    }


    // =================================
    // DARK MODE TOGGLE
    // =================================

    const themeToggle = document.getElementById("themeToggle");

    function updateThemeIcon() {

        if (!themeToggle) return;

        const icon = themeToggle.querySelector(".material-symbols-outlined");

        if (!icon) return;

        icon.textContent = document.body.classList.contains("dark-mode")
            ? "light_mode"
            : "dark_mode";

    }

    // Restore previously selected theme.
    try {

        const savedTheme = localStorage.getItem("academiaTheme");

        if (savedTheme === "dark") {
            document.body.classList.add("dark-mode");
        }

    } catch (error) {
        console.warn("Theme preference could not be restored.");
    }

    updateThemeIcon();

    if (themeToggle) {

        themeToggle.addEventListener("click", function () {

            document.body.classList.toggle("dark-mode");

            const isDark = document.body.classList.contains("dark-mode");

            try {
                localStorage.setItem(
                    "academiaTheme",
                    isDark ? "dark" : "light"
                );
            } catch (error) {
                console.warn("Theme preference could not be saved.");
            }

            updateThemeIcon();

        });

    }


    // =================================
    // ENROLL STUDENT BUTTON
    // =================================

    const enrollButton = document.getElementById("enrollButton");

    if (enrollButton) {

        enrollButton.addEventListener("click", function () {

            window.location.href = "add-student.html";

        });

    }


    // =================================
    // EXPORT STUDENT RECORDS TO CSV
    // =================================

    const exportButton = document.getElementById("exportButton");

    if (exportButton && studentTable) {

        exportButton.addEventListener("click", function () {

            const rows = Array.from(studentTable.rows);

            const csvContent = rows
                .filter(function (row) {
                    return !row.hidden;
                })
                .map(function (row) {

                    return Array.from(row.cells)
                        .map(function (cell) {

                            const value = cell.innerText
                                .replace(/\s+/g, " ")
                                .trim()
                                .replace(/"/g, '""');

                            return '"' + value + '"';

                        })
                        .join(",");

                })
                .join("\n");

            const blob = new Blob(
                ["\uFEFF" + csvContent],
                { type: "text/csv;charset=utf-8;" }
            );

            const downloadUrl = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = downloadUrl;
            link.download = "academia-student-records.csv";

            document.body.appendChild(link);
            link.click();
            link.remove();

            URL.revokeObjectURL(downloadUrl);

        });

    }

});