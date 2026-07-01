const formLine = document.getElementById("form-line");
const fieldName = document.getElementById("name");
const fieldColor = document.getElementById("color");
const fieldOrigin = document.getElementById("origin");
const fieldLastStop = document.getElementById("last-stop");
const containerStops = document.getElementById("stops");
const btnAddStop = document.getElementById("btn-add-stop");
const lineList = document.getElementById("list-lines");

let editingId = null;

//add paradas

function createStopField(value) {
    const div = document.createElement("div");
    div.className = "stop";

    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = "Ex: Ponta Grossa";
    input.value = value || "";

    const btnRemove = document.createElement("button");
    btnRemove.type = "button";
    btnRemove.className = "btn-remove-stop";
    btnRemove.textContent = "Remover";

    btnRemove.addEventListener("click", function () {
        div.remove();
    });

    div.appendChild(input);
    div.appendChild(btnRemove);

    return div;
}

btnAddStop.addEventListener("click", function () {
    containerStops.appendChild(createStopField(""));
});

function getStopsFromForm() {
    const inputs = containerStops.querySelectorAll("input");
    const stops = [];

    inputs.forEach(function (input) {
        if (input.value.trim() !== "") {
            stops.push(input.value.trim());
        }
    });

    return stops;
}

function clearStops() {
    containerStops.innerHTML = "";
    containerStops.appendChild(createStopField(""));
}

//forms

function validateForm() {
    if (fieldName.value.trim() === "") {
        alert("Informe o nome da linha.");
        return false;
    }

    if (fieldOrigin.value.trim() === "") {
        alert("Informe a estação de origem.");
        return false;
    }

    if (fieldLastStop.value.trim() === "") {
        alert("Informe a estação de destino.");
        return false;
    }

    return true;
}

formLine.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!validateForm()) {
        return;
    }

    const lineData = {
        name: fieldName.value.trim(),
        color: fieldColor.value,
        origin: fieldOrigin.value.trim(),
        lastStop: fieldLastStop.value.trim(),
        stops: getStopsFromForm()
    };

    if (editingId) {
        editLine(editingId, lineData);
        editingId = null;
    } else {
        addLine(lineData);
    }

    formLine.reset();
    clearStops();
    renderLines();
});

// edit

function startEditing(id) {
    const line = searchLine(id);

    if (!line) {
        return;
    }

    editingId = id;

    fieldName.value = line.name;
    fieldColor.value = line.color;
    fieldOrigin.value = line.origin;
    fieldLastStop.value = line.lastStop;

    containerStops.innerHTML = "";

    if (line.stops.length === 0) {
        containerStops.appendChild(createStopField(""));
    } else {
        line.stops.forEach(function (stop) {
            containerStops.appendChild(createStopField(stop));
        });
    }

    fieldName.scrollIntoView({ behavior: "smooth" });
}

function removeLineWithConfirm(id) {
    const line = searchLine(id);
    const confirmed = confirm("Remover a linha \"" + line.name + "\"? Os trens vinculados a ela também serão removidos.");

    if (confirmed) {
        removeLine(id);
        renderLines();
    }
}

//render list

function renderLines() {
    const lines = getLines();

    lineList.innerHTML = "";

    if (lines.length === 0) {
        lineList.innerHTML = "<p>Nenhuma linha cadastrada ainda.</p>";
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
        meta.textContent = line.origin + " → " + line.lastStop + " · " + line.stops.length + " paradas";

        info.appendChild(name);
        info.appendChild(meta);

        const actions = document.createElement("div");
        actions.className = "list-item-acoes";

        const btnEdit = document.createElement("button");
        btnEdit.className = "btn-edit";
        btnEdit.textContent = "Editar";
        btnEdit.addEventListener("click", function () {
            startEditing(line.id);
        });

        const btnRemove = document.createElement("button");
        btnRemove.className = "btn-remove";
        btnRemove.textContent = "Remover";
        btnRemove.addEventListener("click", function () {
            removeLineWithConfirm(line.id);
        });

        actions.appendChild(btnEdit);
        actions.appendChild(btnRemove);

        item.appendChild(color);
        item.appendChild(info);
        item.appendChild(actions);

        lineList.appendChild(item);
    });
}

//------------

renderLines();