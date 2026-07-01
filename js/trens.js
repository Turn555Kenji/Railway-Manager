const formTrain = document.getElementById("form-train");
const fieldName = document.getElementById("name");
const fieldLine = document.getElementById("line");
const fieldDirection = document.getElementById("direction");
const fieldDeparture = document.getElementById("departure");
const fieldArrival = document.getElementById("arrival");
const fieldPlatform = document.getElementById("platform");
const trainList = document.getElementById("list-trains");

let editingId = null;

// line select

function populateLineSelect() {
    const lines = getLines();

    fieldLine.innerHTML = "<option value=\"\">Selecione uma linha</option>";

    lines.forEach(function (line) {
        const option = document.createElement("option");
        option.value = line.id;
        option.textContent = line.name;
        fieldLine.appendChild(option);
    });
}

// forms

function validateForm() {
    if (fieldName.value.trim() === "") {
        alert("Informe o nome do trem.");
        return false;
    }

    if (fieldLine.value === "") {
        alert("Selecione uma linha.");
        return false;
    }

    if (fieldDeparture.value === "" || fieldArrival.value === "") {
        alert("Informe os horários de partida e chegada.");
        return false;
    }

    if (fieldArrival.value <= fieldDeparture.value) {
        alert("O horário de chegada deve ser depois do horário de partida.");
        return false;
    }

    if (fieldPlatform.value === "" || Number(fieldPlatform.value) < 1) {
        alert("Informe uma plataforma válida.");
        return false;
    }

    return true;
}


formTrain.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!validateForm()) {
        return;
    }

    const trainData = {
        name: fieldName.value.trim(),
        idline: fieldLine.value,
        direction: fieldDirection.value,
        departure: fieldDeparture.value,
        arrival: fieldArrival.value,
        platform: fieldPlatform.value
    };

    if (editingId) {
        editTrain(editingId, trainData);
        editingId = null;
    } else {
        addTrain(trainData);
    }

    formTrain.reset();
    renderTrains();
});

//edit

function startEditing(id) {
    const trains = getTrains();
    const train = trains.find(function (t) {
        return t.id === id;
    });

    if (!train) {
        return;
    }

    editingId = id;

    fieldName.value = train.name;
    fieldLine.value = train.idline;
    fieldDirection.value = train.direction;
    fieldDeparture.value = train.departure;
    fieldArrival.value = train.arrival;
    fieldPlatform.value = train.platform;

    fieldName.scrollIntoView({ behavior: "smooth" });
}


function removeTrainWithConfirm(id, name) {
    const confirmed = confirm("Remover o trem \"" + name + "\"?");

    if (confirmed) {
        removeTrain(id);
        renderTrains();
    }
}

//renderlist

function renderTrains() {
    const trains = getTrains();

    trainList.innerHTML = "";

    if (trains.length === 0) {
        trainList.innerHTML = "<p>Nenhum trem escalado ainda.</p>";
        return;
    }

    trains.forEach(function (train) {
        const line = searchLine(train.idline);
        const lineName = line ? line.name : "Linha removida";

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
        schedule.textContent = train.departure + " → " + train.arrival;

        meta.appendChild(document.createTextNode(lineName + " · "));
        meta.appendChild(badge);
        meta.appendChild(document.createTextNode(" · "));
        meta.appendChild(schedule);
        meta.appendChild(document.createTextNode(" · Plataforma " + train.platform));

        info.appendChild(name);
        info.appendChild(meta);

        const actions = document.createElement("div");
        actions.className = "list-item-acoes";

        const btnEdit = document.createElement("button");
        btnEdit.className = "btn-edit";
        btnEdit.textContent = "Editar";
        btnEdit.addEventListener("click", function () {
            startEditing(train.id);
        });

        const btnRemove = document.createElement("button");
        btnRemove.className = "btn-remove";
        btnRemove.textContent = "Remover";
        btnRemove.addEventListener("click", function () {
            removeTrainWithConfirm(train.id, train.name);
        });

        actions.appendChild(btnEdit);
        actions.appendChild(btnRemove);

        item.appendChild(info);
        item.appendChild(actions);

        trainList.appendChild(item);
    });
}

//--------------------

populateLineSelect();
renderTrains();