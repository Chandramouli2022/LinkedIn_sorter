console.log("Popup Loaded");

async function loadOptions() {
    try {
        const { options } = await chrome.storage.local.get("options");

        console.log("Loaded options:", options);

        if (!options) return;

        document.getElementById("priority").checked =
            options.priority ?? true;

        document.getElementById("excludeCompanies").checked =
            options.excludeCompanies ?? true;

        document.getElementById("exclude").value =
            (options.exclude || []).join(", ");

        document.getElementById("excludeSkills").checked =
            options.excludeRoles ?? true;

        document.getElementById("exclude_skills").value =
            (options.excludeSkills || []).join(", ");
    }
    catch (err) {
        console.error("Error loading options:", err);
    }
}

loadOptions();

document
    .getElementById("apply_btn_linkedin_filter")
    .addEventListener("click", async () => {

        try {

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

            console.log("Saving:", options);

            await chrome.storage.local.set({ options });

            console.log("Options saved.");

            // Verify save
            const all = await chrome.storage.local.get(null);
            console.log("Storage contents:", all);

            const [tab] = await chrome.tabs.query({

                active: true,
                currentWindow: true

            });

            chrome.tabs.sendMessage(tab.id, {

                action: "applyFilters",
                options

            });

        }
        catch (err) {
            console.error(err);
        }

    });