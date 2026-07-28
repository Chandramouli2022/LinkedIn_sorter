function getJobs() {
    return [...document.querySelectorAll('[componentkey^="job-card-component-ref-"]')];
}

function getContainer() {
    const jobs = getJobs();
    return jobs.length ? jobs[0].parentElement : null;
}

function excludeCompanies(list) {

    if (!list?.length)
        return;

    const jobs = getJobs();

    jobs.forEach(job => {

        const company = job.querySelector(".artdeco-entity-lockup__subtitle")
            ?.textContent
            .trim()
            .toLowerCase() || "";

        const match = list.some(c =>
            company.includes(c.toLowerCase())
        );

        if (match) {
            job.style.backgroundColor = "#0ab1ff";
        }

    });

}

function excludeSkills(list) {

    if (!list?.length)
        return;

    const excluded = list.map(skill =>
        skill.toLowerCase().replace(/[.\s]/g, "")
    );

    const jobs = getJobs();

    jobs.forEach(job => {

        let matchCount = 0;

        const text = job.textContent
            .toLowerCase()
            .replace(/[.\s]/g, "");

        excluded.forEach(skill => {

            if (text.includes(skill))
                matchCount++;

        });

        if (matchCount === 0)
            return;

        const opacity = Math.min(matchCount * 0.35, 1);

        job.style.backgroundColor =
            `rgba(255,98,0,${opacity})`;

    });

}

function sortByPriority() {

    const container = getContainer();
    if (!container) return;

    const jobs = getJobs();

    const priorities = {
        "easy apply": 0,
        "saved": 1,
        "viewed": 2,
        "applied": 3,
        "selected": 4,
        "dismissed": 5
    };

    function getPriority(job) {

        const text = job.textContent.toLowerCase();

        for (const [status, priority] of Object.entries(priorities)) {

            if (text.includes(status)) {
                job.style.backgroundColor = "lightgreen";
                return priority;
            }

        }

        return -1;
    }

    jobs.sort((a, b) => getPriority(a) - getPriority(b));

    jobs.forEach(job => container.appendChild(job));
}

function enableSelectedHighlight() {

    if (!document.getElementById("linkedin-highlight-style")) {

        const style = document.createElement("style");

        style.id = "linkedin-highlight-style";

        style.textContent = `
            .custom-job-selected{
                background:#76dfff !important;
            }
        `;

        document.head.appendChild(style);
    }

    getJobs().forEach(job => {

        job.addEventListener("click", () => {

            document
                .querySelectorAll(".custom-job-selected")
                .forEach(j =>
                    j.classList.remove("custom-job-selected")
                );

            job.classList.add("custom-job-selected");

        });

    });

}

chrome.runtime.onMessage.addListener((message) => {

    if (message.action !== "applyFilters")
        return;

    const { options } = message;

    if (options.excludeCompanies)
        excludeCompanies(options.exclude);

    if (options.excludeRoles)
        excludeSkills(options.excludeSkills);

    if (options.priority)
        sortByPriority();

    enableSelectedHighlight();

});