const people = [];
const expenses = [];

function addPerson() {
  const name = document.getElementById("personInput").value.trim();
  if (!name || people.includes(name)) return;
  people.push(name);
  updatePeopleUI();
}

function updatePeopleUI() {
  const payerSelect = document.getElementById("payerSelect");
  const participantsBox = document.getElementById("participantsBox");
  const peopleList = document.getElementById("peopleList");

  payerSelect.innerHTML = "";
  participantsBox.innerHTML = "";
  peopleList.innerHTML = "";

  people.forEach(person => {
    const option = document.createElement("option");
    option.value = person;
    option.textContent = person;
    payerSelect.appendChild(option);

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.value = person;
    checkbox.id = `chk-${person}`;

    const label = document.createElement("label");
    label.textContent = person;
    label.htmlFor = `chk-${person}`;

    participantsBox.appendChild(checkbox);
    participantsBox.appendChild(label);

    const tag = document.createElement("span");
    tag.textContent = person + " ";
    peopleList.appendChild(tag);
  });
}

function addExpense() {
  const name = document.getElementById("expenseName").value.trim();
  const amount = parseFloat(document.getElementById("expenseAmount").value);
  const payer = document.getElementById("payerSelect").value;
  const participants = Array.from(document.querySelectorAll("#participantsBox input:checked")).map(cb => cb.value);

  if (!name || isNaN(amount) || !payer || participants.length === 0) return;

  expenses.push({ name, amount, payer, participants });
  calculateSummary();
}

function calculateSummary() {
  const balances = {};
  people.forEach(p => balances[p] = 0);

  expenses.forEach(exp => {
    const share = exp.amount / exp.participants.length;
    exp.participants.forEach(p => {
      if (p !== exp.payer) balances[p] -= share;
      if (exp.payer) balances[exp.payer] += share;
    });
  });

  const summaryBox = document.getElementById("summaryBox");
  summaryBox.innerHTML = "";
  for (const [person, balance] of Object.entries(balances)) {
    const line = document.createElement("p");
    line.textContent = `${person}: ${balance.toFixed(2)} ${balance >= 0 ? 'gets' : 'owes'}`;
    summaryBox.appendChild(line);
  }
}