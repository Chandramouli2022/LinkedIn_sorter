console.log("Popup Loaded");

document
    .getElementById("apply_btn_linkedin_filter")
    .addEventListener("click", async () => {

        const options = {

            priority:
                document.getElementById("priority").checked,

            excludeCompanies:
                document.getElementById("excludeCompanies").checked,

            exclude:
                document
                    .getElementById("exclude")
                    .value
                    .split(",")
                    .map(x => x.trim())
                    .filter(Boolean),

            excludeRoles:
                document.getElementById("excludeSkills").checked,

            excludeSkills:
                document
                    .getElementById("exclude_skills")
                    .value
                    .split(",")
                    .map(x => x.trim())
                    .filter(Boolean)

        };

        const [tab] = await chrome.tabs.query({

            active: true,
            currentWindow: true

        });

        chrome.tabs.sendMessage(tab.id, {

            action: "applyFilters",
            options

        });

    });