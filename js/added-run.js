// Shared helpers for activities added through "Add File(s)" / "Add Folder".
// Used by portfolio.html (View Activity) and code.html (View Code / Run Activity).
window.AddedRun = (() => {
    // Database settings: these names identify where this portfolio stores uploaded activities.
    const DB_NAME = "RyanPortfolioActivities";
    const STORE = "activities";

    // File types: tell the browser how to open common HTML, CSS, JavaScript, and image files.
    const MIME = {
        html: "text/html", htm: "text/html", css: "text/css",
        js: "text/javascript", json: "application/json", txt: "text/plain",
        svg: "image/svg+xml", png: "image/png", jpg: "image/jpeg",
        jpeg: "image/jpeg", gif: "image/gif", webp: "image/webp", ico: "image/x-icon"
    };
    const TEXT_EXT = /\.(html?|css|js|mjs|json|txt|md|xml|svg|csv|java|py|php|c|cpp|h|cs|sql|ts|jsx|tsx|vue|ini|yml|yaml)$/i;

    // Handles the ext task for this activity or page.

    function ext(name) { return (name.split(".").pop() || "").toLowerCase(); }
    // Handles the norm task for this activity or page.
    function norm(path) { return String(path).replace(/\\/g, "/"); }

    // Finds one saved activity using its ID.

    function getActivity(id) {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(DB_NAME);
            request.onerror = () => reject(request.error);
            request.onsuccess = () => {
                const db = request.result;
                if (!db.objectStoreNames.contains(STORE)) { db.close(); resolve(null); return; }
                const get = db.transaction(STORE, "readonly").objectStore(STORE).get(id);
                get.onsuccess = () => { db.close(); resolve(get.result || null); };
                get.onerror = () => { db.close(); reject(get.error); };
            };
        });
    }

    // Checks whether a file is a text/code file that can be shown in the code viewer.

    function isTextFile(file) {
        return TEXT_EXT.test(file.name) || (file.type || "").startsWith("text/");
    }

    // Pick the page to run: index.html, then activityN.html, then the shallowest .html file.
    // Chooses the main HTML page that should open when an activity is run.
    function findMainIndex(files) {
        const htmls = files
            .map((f, i) => ({ i, path: norm(f.path), name: f.name }))
            .filter(f => /\.html?$/i.test(f.name));
        if (!htmls.length) return -1;
        htmls.sort((a, b) => {
            const depth = a.path.split("/").length - b.path.split("/").length;
            if (depth) return depth;
            const rank = f => /^index\.html?$/i.test(f.name) ? 0 : /^activity/i.test(f.name) ? 1 : 2;
            return rank(a) - rank(b);
        });
        return htmls[0].i;
    }

    // Turns a saved file into a browser-readable file object.

    function blobFor(file) {
        const type = MIME[ext(file.name)] || file.type || "application/octet-stream";
        return new Blob([file.blob], { type });
    }

    // Open one saved HTML file with its sibling CSS/JS/images wired up through blob URLs.
    // Opens the selected activity and connects its related files.
    async function runActivity(activity, fileIndex) {
        const files = activity.files;
        const index = fileIndex === undefined ? findMainIndex(files) : fileIndex;
        const chosen = files[index];
        if (!chosen) return false;

        const win = window.open("", "_blank");
        const go = url => { if (win) win.location.href = url; else window.open(url, "_blank"); };

        if (!/\.html?$/i.test(chosen.name)) {
            const url = URL.createObjectURL(blobFor(chosen));
            if (win) win.close();
            const a = document.createElement("a");
            a.href = url; a.download = chosen.name; a.click();
            setTimeout(() => URL.revokeObjectURL(url), 30000);
            return true;
        }

        const urls = new Map();
        for (const item of files) urls.set(norm(item.path), URL.createObjectURL(blobFor(item)));
        const base = norm(chosen.path).split("/").slice(0, -1).join("/");

        let html = await chosen.blob.text();
        html = html.replace(/\b(src|href)=("|')([^"'#]+)\2/gi, (match, attr, quote, rawPath) => {
            if (/^(https?:|data:|blob:|mailto:|javascript:|#|\/\/)/i.test(rawPath)) return match;
            const clean = decodeURIComponent(rawPath.split("?")[0]).replace(/^\.\//, "");
            const found = [base ? base + "/" + clean : clean, clean].map(p => urls.get(p)).find(Boolean);
            return found ? attr + "=" + quote + found + quote : match;
        });

        go(URL.createObjectURL(new Blob([html], { type: "text/html" })));
        setTimeout(() => urls.forEach(u => URL.revokeObjectURL(u)), 10 * 60 * 1000);
        return true;
    }

    return { getActivity, isTextFile, findMainIndex, runActivity };
})();
