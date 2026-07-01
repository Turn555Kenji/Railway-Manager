const LINE = "lines";
const TRAINS = "trains";

// getters/setters

function getData(key) {
    const data = localStorage.getItem(key);

    if (!data) {
        return [];
    }

    return JSON.parse(data);
}

function setData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function generateId() {
    return Date.now().toString();
}

// line related

function getLines() {
    return getData(LINE);
}

function setLines(lines) {
    setData(LINE, lines);
}

function searchLine(id) {
    const lines = getLines();
    return lines.find(function (line) {
        return line.id === id;
    });
}

function addLine(line) {
    const lines = getLines();
    line.id = generateId();
    lines.push(line);
    setLines(lines);
}

function editLine(id, newData) {
    const lines = getLines();

    const index = lines.findIndex(function (line) {
        return line.id === id;
    });

    if (index === -1) {
        return;
    }

    lines[index] = Object.assign({}, lines[index], newData);
    setLines(lines);
}

function removeLine(id) {
    const lines = getLines().filter(function (line) {
        return line.id !== id;
    });

    setLines(lines);

    // tirar trem relacionado da escalação
    const trains = getTrains().filter(function (train) {
        return train.idline !== id;
    });

    setTrains(trains);
}

// train unit related

function getTrains() {
    return getData(TRAINS);
}

function setTrains(trains) {
    setData(TRAINS, trains);
}

function addTrain(train) {
    const trains = getTrains();
    train.id = generateId();
    trains.push(train);
    setTrains(trains);
}

function editTrain(id, newData) {
    const trains = getTrains();

    const index = trains.findIndex(function (train) {
        return train.id === id;
    });

    if (index === -1) {
        return;
    }

    trains[index] = Object.assign({}, trains[index], newData);
    setTrains(trains);
}

function removeTrain(id) {
    const trains = getTrains().filter(function (train) {
        return train.id !== id;
    });

    setTrains(trains);
}