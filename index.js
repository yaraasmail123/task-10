// ✅ تحميل المستخدمين من localStorage أو إنشاء مصفوفة فاضية
let users = JSON.parse(localStorage.getItem("users")) || [];

// ✅ دالة التحقق من الإيميل
function isValidEmail(email) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
}

// ✅ عناصر الصفحات
const signupPage = document.getElementById("signupPage");
const loginPage = document.getElementById("loginPage");
const homePage = document.getElementById("homePage");

// ✅ أزرار التنقل
document.getElementById("goToLogin").addEventListener("click", () => {
  signupPage.classList.add("hidden");
  loginPage.classList.remove("hidden");
});

document.getElementById("goToSignup").addEventListener("click", () => {
  loginPage.classList.add("hidden");
  signupPage.classList.remove("hidden");
});

// ✅ زر التسجيل
document.getElementById("signupBtn").addEventListener("click", () => {
  let name = document.getElementById("signupName").value.trim();
  let email = document.getElementById("signupEmail").value.trim();
  let password = document.getElementById("signupPassword").value.trim();

  let nameError = document.getElementById("nameError");
  let emailError = document.getElementById("emailError");
  let passError = document.getElementById("passError");

  nameError.textContent = "";
  emailError.textContent = "";
  passError.textContent = "";

  let valid = true;

  if (name === "") {
    nameError.textContent = "Name is required";
    valid = false;
  }

  if (!isValidEmail(email)) {
    emailError.textContent = "All inputs are required";
    valid = false;
  } else if (users.some(user => user.email === email)) {
    emailError.textContent = "Email already exists!";
    valid = false;
  }

  if (password.length < 6) {
    passError.textContent = "Password must be at least 6 characters";
    valid = false;
  }

  if (!valid) return;

  let newUser = { name, email, password };
  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));

  alert("Registration successful! You can now login.");
  signupPage.classList.add("hidden");
  loginPage.classList.remove("hidden");
});

// ✅ زر تسجيل الدخول
document.getElementById("loginBtn").addEventListener("click", () => {
  let email = document.getElementById("loginEmail").value.trim();
  let password = document.getElementById("loginPassword").value.trim();

  let emailError = document.getElementById("loginEmailError");
  let passError = document.getElementById("loginPassError");

  emailError.textContent = "";
  passError.textContent = "";

  let foundUser = users.find(user => user.email === email && user.password === password);

  if (!isValidEmail(email)) {
    emailError.textContent = "All inputs are required";
    return;
  }

  if (!foundUser) {
    passError.textContent = "Incorrect email or password";
    return;
  }

  localStorage.setItem("currentUser", JSON.stringify(foundUser));
  showHome(foundUser.name);
});

// ✅ عرض صفحة الهوم
function showHome(username) {
  loginPage.classList.add("hidden");
  signupPage.classList.add("hidden");
  homePage.classList.remove("hidden");
  document.getElementById("welcomeMsg").textContent = `Welcome, ${username}!`;
}

// ✅ تسجيل الخروج
document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem("currentUser");
  homePage.classList.add("hidden");
  loginPage.classList.remove("hidden");
});

// ✅ لما الصفحة تفتح
const currentUser = JSON.parse(localStorage.getItem("currentUser"));
if (currentUser) {
  showHome(currentUser.name);
}