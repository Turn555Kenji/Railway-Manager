const statLines = document.getElementById("stat-lines");
const statStations = document.getElementById("stat-stations");
const statTrains = document.getElementById("stat-trains");
const listLinePreview = document.getElementById("list-lines");
const listTrainPreview = document.getElementById("list-trains");

const PREVIEW_LIMIT = 3;

// stats related

function countUniqueStations(lines) {
    const stations = new Set();

    lines.forEach(function (line) {
        stations.add(line.origin);
        stations.add(line.lastStop);

        line.stops.forEach(function (stp) {
            stations.add(stp);
        });
    });

    return stations.size;
}

function updateStats() {
    const lines = getLines();
    const trains = getTrains();

    statLines.textContent = lines.length;
    statStations.textContent = countUniqueStations(lines);
    statTrains.textContent = trains.length;
}

// line preview

function renderLinePrev() {
    const lines = getLines().slice(0, PREVIEW_LIMIT);

    listLinePreview.innerHTML = "";

    if (lines.length === 0) {
        listLinePreview.innerHTML = "<p>Nenhuma linha cadastrada ainda.</p>";
        return;
    }

    lines.forEach(function (line) {
        const item = document.createElement("div");
        item.className = "list-item";

        const color = document.createElement("div");
        color.className = "list-item-color";
        color.style.backgroundColor = line.color;

        const info = document.createElement("div");
        info.className = "list-item-info";

        const name = document.createElement("span");
        name.className = "list-item-name";
        name.textContent = line.name;

        const meta = document.createElement("span");
        meta.className = "list-item-meta";
        meta.textContent = (line.stops.length + 2) + " estações - " + line.origin + " → " + line.lastStop;

        info.appendChild(name);
        info.appendChild(meta);
        info.appendChild(color);
        item.appendChild(info);

        listLinePreview.appendChild(item);
    });
}

// train preview

function renderTrainPrev() {
    const trains = getTrains().slice(0, PREVIEW_LIMIT);

    listTrainPreview.innerHTML = "";

    if (trains.length === 0) {
        listTrainPreview.innerHTML = "<p>Nenhum trem escalado ainda.</p>";
        return;
    }

    trains.forEach(function (train) {
        const line = searchLine(train.idline);
        const lineName = line ? line.name : "linha removida";

        const item = document.createElement("div");
        item.className = "list-item";

        const info = document.createElement("div");
        info.className = "list-item-info";

        const name = document.createElement("span");
        name.className = "list-item-name";
        name.textContent = train.name;

        const meta = document.createElement("span");
        meta.className = "list-item-meta";

        const badge = document.createElement("span");
        badge.className = train.direction === "ida" ? "badge badge-ida" : "badge badge-volta";
        badge.textContent = train.direction;

        const schedule = document.createElement("span");
        schedule.className = "mono";
        schedule.textContent = train.departure;

        meta.appendChild(document.createTextNode(lineName + " · "));
        meta.appendChild(badge);
        meta.appendChild(document.createTextNode(" · "));
        meta.appendChild(schedule);

        info.appendChild(name);
        info.appendChild(meta);
        item.appendChild(info);

        listTrainPreview.appendChild(item);
    });
}

//----------------------

updateStats();
renderLinePrev();
renderTrainPrev();