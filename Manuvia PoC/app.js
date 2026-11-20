// Dados de demonstração. Edite esta lista para adaptar o sistema ao seu estoque.
const inventoryItems = [
  { id: "EQ-001", name: "Motor elétrico WEG 5CV", type: "Equipamento", status: "Em uso" },
  { id: "EQ-002", name: "Bomba centrífuga 2 pol.", type: "Equipamento", status: "No estoque" },
  { id: "EQ-003", name: "Esmerilhadeira angular", type: "Equipamento", status: "Movido para Manutenção" },
  { id: "EQ-004", name: "Compressor de ar 10 pés", type: "Equipamento", status: "No estoque" },
  { id: "EQ-005", name: "Máquina de solda MIG", type: "Equipamento", status: "Em uso" },
  { id: "EQ-006", name: "Multímetro digital", type: "Equipamento", status: "No estoque" },
  { id: "EQ-008", name: "Furadeira de impacto", type: "Equipamento", status: "Em uso" },
  { id: "MT-014", name: "Rolamento SKF 6205", type: "Material", status: "Movido para Produção" },
  { id: "MT-018", name: "Graxa industrial 1kg", type: "Material", status: "No estoque" },
  { id: "MT-020", name: "Correia industrial A-42", type: "Material", status: "Em uso" },
  { id: "MT-022", name: "Disco de corte 7 pol.", type: "Material", status: "No estoque" },
  { id: "MT-025", name: "Óleo lubrificante ISO 68", type: "Material", status: "Em uso" }
];

const dateElement = document.getElementById("today-date");
if (dateElement) {
  dateElement.textContent = new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit", month: "short", year: "numeric"
  }).format(new Date());
}

const total = inventoryItems.length;
const inUse = inventoryItems.filter(item => item.status === "Em uso").length;
const stored = inventoryItems.filter(item => item.status === "No estoque").length;

[["total-items", total], ["inventory-total", total],
 ["in-use-items", inUse], ["inventory-use", inUse],
 ["stored-items", stored], ["inventory-stock", stored]].forEach(([id, value]) => {
  const element = document.getElementById(id);
  if (element) element.textContent = value;
});

const searchInput = document.getElementById("inventory-search");
const statusFilter = document.getElementById("status-filter");
const inventoryList = document.getElementById("inventory-list");

function statusClass(status) {
  if (status === "Em uso") return "status-use";
  if (status === "No estoque") return "status-stock";
  return "status-moved";
}

function iconClass(type) {
  return type === "Material" ? "green-thumb" : "";
}

function renderInventory() {
  if (!inventoryList) return;
  const term = searchInput.value.trim().toLocaleLowerCase("pt-BR");
  const selectedStatus = statusFilter.value;
  const filtered = inventoryItems.filter(item => {
    const matchesText = item.id.toLocaleLowerCase("pt-BR").includes(term) ||
      item.name.toLocaleLowerCase("pt-BR").includes(term);
    const matchesStatus = !selectedStatus ||
      (selectedStatus === "Movido para" ? item.status.startsWith("Movido para") : item.status === selectedStatus);
    return matchesText && matchesStatus;
  });

  inventoryList.innerHTML = filtered.map(item => `
    <tr>
      <td><span class="item-id">${item.id}</span></td>
      <td><div class="item-cell">
        <span class="item-thumb ${iconClass(item.type)}">${item.type === "Equipamento" ? "⚙" : "◈"}</span>
        <span><strong>${item.name}</strong><small>${item.type}</small></span>
      </div></td>
      <td><span class="status ${statusClass(item.status)}">${item.status}</span></td>
    </tr>
  `).join("");

  const count = document.getElementById("results-count");
  const empty = document.getElementById("empty-state");
  if (count) count.textContent = `${filtered.length} ${filtered.length === 1 ? "item encontrado" : "itens encontrados"}`;
  if (empty) empty.hidden = filtered.length !== 0;
  inventoryList.parentElement.style.display = filtered.length ? "" : "none";
}

if (searchInput && statusFilter && inventoryList) {
  searchInput.addEventListener("input", renderInventory);
  statusFilter.addEventListener("change", renderInventory);
  document.getElementById("clear-filters").addEventListener("click", () => {
    searchInput.value = "";
    statusFilter.value = "";
    renderInventory();
    searchInput.focus();
  });
  renderInventory();

  if (window.location.hash === "#pesquisa") {
    window.setTimeout(() => searchInput.focus(), 100);
  }
}
