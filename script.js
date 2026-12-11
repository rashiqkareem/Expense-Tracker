// ---------- 1. DATA (used by all pages) ----------
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function save() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

const saveBtn = document.getElementById("save-btn");

if (saveBtn) {
  saveBtn.addEventListener("click", function () {
    const titleInput = document.getElementById("title");
    const amountInput = document.getElementById("amount");
    const message = document.getElementById("message");

    const title = titleInput.value.trim();
    const amount = Number(amountInput.value);
    const type = document.getElementById("type").value;

    if (title === "" || amount <= 0) {
      message.className = "alert alert-danger mt-3";
      message.textContent = "Please enter a title and an amount above 0.";
      return;
    }

    transactions.push({
      id: Date.now(),
      title: title,
      amount: amount,
      type: type
    });

    save();

    titleInput.value = "";
    amountInput.value = "";
    message.className = "alert alert-success mt-3";
    message.textContent = "Saved! Check the Dashboard or History.";
  });
}

function renderDashboard() {
  const incomeBox = document.getElementById("total-income");
  if (!incomeBox) return;

  const income = transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  incomeBox.textContent = income;
  document.getElementById("total-expense").textContent = expense;
  document.getElementById("balance").textContent = income - expense;
}

function deleteTransaction(id) {
  transactions = transactions.filter(t => t.id !== id);
  save();
  renderHistory();
}

function renderHistory() {
  const list = document.getElementById("list");
  if (!list) return;

  const filterValue = document.getElementById("filter").value;

  let items = transactions;
  if (filterValue !== "all") {
    items = transactions.filter(t => t.type === filterValue);
  }

  list.innerHTML = "";

  if (items.length === 0) {
    const empty = document.createElement("li");
    empty.className = "list-group-item text-muted";
    empty.textContent = "No transactions yet.";
    list.appendChild(empty);
    return;
  }

  items.forEach(t => {
    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";

    const title = document.createElement("span");
    title.textContent = t.title;

    const amount = document.createElement("span");
    amount.className = "amount-" + t.type;
    amount.textContent = (t.type === "income" ? "+" : "-") + "₹" + t.amount;

    const delBtn = document.createElement("button");
    delBtn.className = "btn btn-sm btn-outline-danger";
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", () => deleteTransaction(t.id));

    const right = document.createElement("div");
    right.className = "d-flex align-items-center gap-3";
    right.appendChild(amount);
    right.appendChild(delBtn);

    li.appendChild(title);
    li.appendChild(right);
    list.appendChild(li);
  });
}

const filter = document.getElementById("filter");
if (filter) {
  filter.addEventListener("change", renderHistory);
}

renderDashboard();
renderHistory();