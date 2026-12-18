// Add activity files or folders to the portfolio using IndexedDB.
// Files are stored in this browser on this computer (not uploaded to a server).
(() => {
    // Database settings: these names identify where this portfolio stores uploaded activities.
    const DB_NAME = "RyanPortfolioActivities";
    const DB_VERSION = 1;
    const STORE = "activities";
    const fileInput = document.getElementById("activity-files");
    const folderInput = document.getElementById("activity-folder");
    const output = document.getElementById("added-projects");
    const status = document.getElementById("upload-status");

    if (!fileInput || !folderInput || !output || !status) return;

    // Opens the browser database where added activity files are saved.

    function openDB() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(DB_NAME, DB_VERSION);
            request.onupgradeneeded = () => {
                const db = request.result;
                if (!db.objectStoreNames.contains(STORE)) {
                    db.createObjectStore(STORE, { keyPath: "id" });
                }
            };
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }
    

    // Saves one selected activity and its files in the browser database.

    async function saveActivity(activity) {
        const db = await openDB();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE, "readwrite");
            tx.objectStore(STORE).put(activity);
            tx.oncomplete = () => { db.close(); resolve(); };
            tx.onerror = () => { db.close(); reject(tx.error); };
        });
    }

    // Reads all activities that were saved in this browser.

    async function getActivities() {
        const db = await openDB();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE, "readonly");
            const request = tx.objectStore(STORE).getAll();
            request.onsuccess = () => { db.close(); resolve(request.result || []); };
            request.onerror = () => { db.close(); reject(request.error); };
        });
    }

    // Deletes the selected activity from browser storage.

    async function deleteActivity(id) {
        const db = await openDB();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE, "readwrite");
            tx.objectStore(STORE).delete(id);
            tx.oncomplete = () => { db.close(); resolve(); };
            tx.onerror = () => { db.close(); reject(tx.error); };
        });
    }

    // Converts special characters so file names can be safely displayed as text.

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, ch => ({
            "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
        })[ch]);
    }

    // Creates a unique ID so each saved activity can be identified.

    function makeId() {
        return Date.now().toString(36) + Math.random().toString(36).slice(2);
    }

    // Collects the selected files, asks for an activity name, and saves them.

    async function addSelection(fileList, isFolder) {
        const selected = Array.from(fileList || []);
        if (!selected.length) return;

        const suggested = isFolder
            ? (selected[0].webkitRelativePath || selected[0].name).split("/")[0]
            : (selected.length === 1 ? selected[0].name.replace(/\.[^.]+$/, "") : "New Activity");
        const title = window.prompt("Enter the activity name:", suggested);
        if (!title || !title.trim()) {
            status.textContent = "Cancelled. No activity was added.";
            return;
        }

        status.textContent = "Saving " + selected.length + " file(s)...";
        try {
            const activity = {
                id: makeId(),
                title: title.trim(),
                addedAt: new Date().toISOString(),
                files: selected.map(file => ({
                    name: file.name,
                    path: file.webkitRelativePath || file.name,
                    type: file.type || "application/octet-stream",
                    size: file.size,
                    blob: file
                }))
            };
            await saveActivity(activity);
            await renderActivities();
            status.textContent = "Successfully added: " + title.trim() + " (" + selected.length + " file(s)).";
        } catch (error) {
            console.error(error);
            status.textContent = "Could not save files. Your browser storage may be full.";
        }
    }

    // Displays the saved activities as cards on the Portfolio page.

    async function renderActivities() {
        const activities = await getActivities();
        output.innerHTML = "";
        if (!activities.length) {
            output.innerHTML = '<p class="section-description">No added activities yet. Use Add File(s) or Add Folder above.</p>';
            return;
        }

        activities.sort((a, b) => b.addedAt.localeCompare(a.addedAt));
        for (const activity of activities) {
            const card = document.createElement("article");
            card.className = "card project-card";
            const hasPage = window.AddedRun.findMainIndex(activity.files) !== -1;
            const hasCode = activity.files.some(file => window.AddedRun.isTextFile(file));
            const fileList = activity.files.map(file => escapeHTML(file.path)).join(", ");
            card.innerHTML =
                '<p class="activity-number">ADDED ACTIVITY</p>' +
                '<h2>' + escapeHTML(activity.title) + '</h2>' +
                '<p>' + activity.files.length + ' file(s): ' + fileList + '</p>' +
                '<div class="added-actions">' +
                (hasPage ? '<button class="btn run-activity" type="button">View Activity</button>' : '') +
                (hasCode ? '<a class="btn btn-outline" href="code.html?added=' + encodeURIComponent(activity.id) + '">View Code</a>' : '') +
                '<button class="btn btn-outline remove-activity" type="button">Remove Activity</button>' +
                '</div>';

            const runButton = card.querySelector(".run-activity");
            if (runButton) runButton.addEventListener("click", () => window.AddedRun.runActivity(activity));
            card.querySelector(".remove-activity").addEventListener("click", async () => {
                if (confirm('Remove "' + activity.title + '" from your added activities?')) {
                    await deleteActivity(activity.id);
                    await renderActivities();
                    status.textContent = "Activity removed.";
                }
            });
            output.appendChild(card);
        }
    }

    fileInput.addEventListener("change", async () => {
        await addSelection(fileInput.files, false);
        fileInput.value = "";
    });
    folderInput.addEventListener("change", async () => {
        await addSelection(folderInput.files, true);
        folderInput.value = "";
    });

    renderActivities().catch(error => {
        console.error(error);
        status.textContent = "Could not load saved activities in this browser.";
    });
})();
