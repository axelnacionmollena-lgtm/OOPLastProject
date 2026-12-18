// ===== Leaflet map: 10 locations around Manolo Fortich =====
// The plaza and gym coordinates are fixed (see PLAZA and GYM below).
// The remaining places are looked up by their place names using OpenStreetMap.

// Marker positions placed inside the circles drawn on the user's Leaflet screenshot:
//   RED circle   = Manolo Fortich Centennial Plaza (the park south of the church)
//   GREEN circle = Manolo Fortich Municipal Gymnasium (the building east of the courts)
// The pin tip (the exact point of the marker) sits at the centre of each circle.
// To fine-tune later, click anywhere on the map: it shows the coordinates of that spot.
const PLAZA = [8.36785, 124.86603];
const GYM = [8.36834, 124.86678];

// HOME: put your exact house coordinates here to place the Home marker inside your circled spot.
// How to get them: open Google Maps, right-click your house, then click the numbers at the top
// of the menu (they are copied). Paste them below, for example: [8.40123, 124.88456]
// This is the GREEN circle spot from the screenshot (your home), estimated from the map.
// To fine-tune: click the exact spot on the map and paste the coordinates it shows here.
const HOME = [8.3908, 124.8788];

const map = L.map("map", {
    scrollWheelZoom: true
}).setView([8.3681, 124.8664], 18);

const osmTiles = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
    maxZoom: 19,
    crossOrigin: true
});

const esriTiles = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
    { attribution: "Tiles &copy; Esri", maxZoom: 19 }
);

osmTiles.addTo(map);
let backupEnabled = false;
osmTiles.on("tileerror", function () {
    if (backupEnabled) return;
    backupEnabled = true;
    if (map.hasLayer(osmTiles)) map.removeLayer(osmTiles);
    esriTiles.addTo(map);
});

// Exactly 10 markers. Plaza and Gym use the verified coordinates above.
const locations = [
    { name: "Home - Lingion", lat: HOME ? HOME[0] : NaN, lon: HOME ? HOME[1] : NaN },
    { name: "Northern Bukidnon State College (NBSC)", query: "Northern Bukidnon State College, Manolo Fortich, Bukidnon, Philippines" },
    { name: "Jollibee Manolo Fortich", query: "Jollibee Manolo Fortich, Bukidnon, Philippines" },
    { name: "Manolo Fortich Centennial Plaza", lat: PLAZA[0], lon: PLAZA[1] },
    { name: "Manolo Fortich Municipal Gymnasium", lat: GYM[0], lon: GYM[1] },
    { name: "Immaculate Conception Church", query: "Immaculate Conception Church, Manolo Fortich, Bukidnon, Philippines" },
    { name: "Manolo Fortich Municipal Police Station", query: "Manolo Fortich Municipal Police Station, Bukidnon, Philippines" },
    { name: "Manolo Fortich Fire Station", query: "Manolo Fortich Fire Station, Bukidnon, Philippines" },
    { name: "Manolo Fortich Municipal Hall", query: "Manolo Fortich Municipal Hall, Bukidnon, Philippines" },
    { name: "Manolo Fortich Public Market", query: "Public Market, Manolo Fortich, Bukidnon, Philippines" }
];

// Handles the addMarker task for this activity or page.

function addMarker(place, lat, lon) {
    L.marker([lat, lon]).addTo(map).bindPopup(
        "<strong>" + place.name + "</strong>"
    );
}

// Handles the findPlace task for this activity or page.

async function findPlace(query) {
    const url = "https://nominatim.openstreetmap.org/search?format=json&limit=1&q="
        + encodeURIComponent(query);
    const response = await fetch(url, { headers: { "Accept": "application/json" } });
    if (!response.ok) throw new Error("OpenStreetMap search returned " + response.status);
    const results = await response.json();
    if (!results.length) return null;
    return { lat: Number(results[0].lat), lon: Number(results[0].lon) };
}

// Handles the loadMarkers task for this activity or page.

async function loadMarkers() {
    const status = document.getElementById("map-status");
    const bounds = [];
    let shown = 0;
    let failed = [];

    for (const place of locations) {
        let point = null;
        if (Number.isFinite(place.lat) && Number.isFinite(place.lon)) {
            point = { lat: place.lat, lon: place.lon };
        } else if (place.query) {
            status.textContent = "Loading map locations... " + (shown + 1) + "/10";
            try {
                point = await findPlace(place.query);
            } catch (error) {
                console.warn("Could not find " + place.name, error);
            }
            // Respect OpenStreetMap Nominatim's public service usage policy.
            await new Promise(resolve => setTimeout(resolve, 1100));
        }

        if (point && Number.isFinite(point.lat) && Number.isFinite(point.lon)) {
            addMarker(place, point.lat, point.lon);
            bounds.push([point.lat, point.lon]);
            shown++;
        } else {
            failed.push(place.name);
        }
    }

    // Keep the view focused on the selected Manolo Fortich places.
    if (bounds.length > 1) map.fitBounds(bounds, { padding: [28, 28], maxZoom: 16 });
    else map.setView(PLAZA, 16);

    if (failed.length === 0) {
        status.textContent = "10 of 10 location markers loaded. Select a marker to see its name.";
    } else {
        status.textContent = shown + " of 10 markers loaded. Could not locate: " + failed.join(", ") + ". Check your internet connection and reload the page.";
    }
}

// Click anywhere on the map to get its coordinates (useful for placing HOME exactly).
// The popup shows the numbers in the format needed by the HOME constant at the top of this file.
map.on("click", function (event) {
    const lat = event.latlng.lat.toFixed(5);
    const lon = event.latlng.lng.toFixed(5);
    const text = "[" + lat + ", " + lon + "]";

    const box = document.createElement("div");
    const label = document.createElement("div");
    label.textContent = "Coordinates (paste into HOME):";
    const code = document.createElement("strong");
    code.textContent = text;
    const copyButton = document.createElement("button");
    copyButton.type = "button";
    copyButton.textContent = "Copy";
    copyButton.style.marginTop = "6px";
    copyButton.addEventListener("click", async function () {
        try {
            await navigator.clipboard.writeText(text);
            copyButton.textContent = "Copied!";
        } catch (error) {
            copyButton.textContent = "Select the numbers and press Ctrl+C";
        }
    });
    box.append(label, code, document.createElement("br"), copyButton);

    L.popup().setLatLng(event.latlng).setContent(box).openOn(map);
});

// Ensure Leaflet calculates the correct map size when opened in a browser window.
window.addEventListener("load", function () {
    setTimeout(function () { map.invalidateSize(); }, 150);
});
window.addEventListener("resize", function () { map.invalidateSize(); });

loadMarkers();
