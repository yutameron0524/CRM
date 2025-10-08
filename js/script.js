document.addEventListener("DOMContentLoaded", () => {
 const nameInput = document.getElementById("name");
 const emailInput = document.getElementById("email");
 const memoInput = document.getElementById("memo");
 const addBtn = document.getElementById("addBtn");
 const customerList = document.getElementById("customerList");

 let customers = [];

 function renderList() {
  customerList.innerHTML = "";
  
  customers.forEach((c) => {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${c.name}</strong><br>${c.email}<br><small>${c.memo}</small>`;
    customerList.appendChild(li);
  });
 }
 addBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const memo = memoInput.value.trim();

  if (!name || !email) {
    alert("名前とメールは必須です");
    return;
  }
  const newCustomer = { name, email, memo };
  customers.push(newCustomer);

  renderList();

  nameInput.value = "";
  emailInput.value = "";
  memoInput.value = "";
 });
 renderList();
});