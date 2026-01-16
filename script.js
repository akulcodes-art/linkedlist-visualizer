let linkedList = [];

function insertNode() {
    const value = document.getElementById("valueInput").value;
    if (value === "") return;

    linkedList.push(value);
    document.getElementById("valueInput").value = "";
    renderList();
}

function deleteNode() {
    const value = document.getElementById("valueInput").value;
    if (value === "") return;

    linkedList = linkedList.filter(node => node != value);
    document.getElementById("valueInput").value = "";
    renderList();
}

function renderList() {
    const container = document.getElementById("listContainer");
    container.innerHTML = "";

    linkedList.forEach((value, index) => {
        const node = document.createElement("div");
        node.className = "node";
        node.innerText = value;
        container.appendChild(node);

        if (index !== linkedList.length - 1) {
            const arrow = document.createElement("div");
            arrow.className = "arrow";
            arrow.innerHTML = "→";
            container.appendChild(arrow);
        }
    });
}
