let transactions = [];
let myChart;

function addTransaction() {
  let text = document.getElementById("text").value;
  let amount = document.getElementById("amount").value;
  let category = document.getElementById("category").value;
  let type = document.getElementById("type").value;

  if (text === "" || amount === "") {
    alert("Please fill all fields");
    return;
  }

  let transaction = {
    text: text,
    amount: parseFloat(amount),
    category: category,
    type: type,
    date: new Date().toLocaleString()
  };

  transactions.push(transaction);

  updateUI();

  document.getElementById("text").value = "";
  document.getElementById("amount").value = "";
}

function updateUI() {
  let list = document.getElementById("transaction-list");
  let balance = document.getElementById("balance");
  let income = document.getElementById("income");
  let expense = document.getElementById("expense");
  let monthlyIncome = document.getElementById("monthly-income");
  let monthlyExpense = document.getElementById("monthly-expense");

  list.innerHTML = "";

  let total = 0;
  let totalIncome = 0;
  let totalExpense = 0;

  let food = 0;
  let travel = 0;
  let shopping = 0;
  let salary = 0;
  let study = 0;

  transactions.forEach(function(transaction, index) {
    let li = document.createElement("li");

    li.innerHTML = `
      <strong>${transaction.text}</strong><br>
      Amount: ₹${transaction.amount}<br>
      Category: ${transaction.category}<br>
      Type: ${transaction.type}<br>
      Date & Time: ${transaction.date}<br><br>
      <button onclick="deleteTransaction(${index})">Delete</button>
    `;

    if (transaction.type === "income") {
      li.classList.add("income-item");
      total += transaction.amount;
      totalIncome += transaction.amount;
    } else {
      li.classList.add("expense-item");
      total -= transaction.amount;
      totalExpense += transaction.amount;
    }

    if (transaction.category === "Food") {
      food += transaction.amount;
    } else if (transaction.category === "Travel") {
      travel += transaction.amount;
    } else if (transaction.category === "Shopping") {
      shopping += transaction.amount;
    } else if (transaction.category === "Salary") {
      salary += transaction.amount;
    } else if (transaction.category === "Study") {
      study += transaction.amount;
    }

    list.appendChild(li);
  });

  balance.innerText = total;
  income.innerText = totalIncome;
  expense.innerText = totalExpense;
  monthlyIncome.innerText = totalIncome;
  monthlyExpense.innerText = totalExpense;

  updateChart(food, travel, shopping, salary, study);
}

function deleteTransaction(index) {
  transactions.splice(index, 1);
  updateUI();
}

function updateChart(food, travel, shopping, salary, study) {
  const ctx = document.getElementById("expenseChart").getContext("2d");

  if (myChart) {
    myChart.destroy();
  }

  myChart = new Chart(ctx, {
    type: "pie",
    data: {
      labels: ["Food", "Travel", "Shopping", "Salary", "Study"],
      datasets: [{
        data: [food, travel, shopping, salary, study],
        backgroundColor: [
          "#ff6384",
          "#36a2eb",
          "#ffce56",
          "#4bc0c0",
          "#9966ff"
        ]
      }]
    }
  });
}