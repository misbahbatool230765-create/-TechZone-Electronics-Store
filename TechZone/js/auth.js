// Authentication (Demo only - frontend demonstration)
const Auth = {
  getUsers() {
    const users = localStorage.getItem("techzone_users");
    return users ? JSON.parse(users) : [];
  },

  saveUsers(users) {
    localStorage.setItem("techzone_users", JSON.stringify(users));
  },

  getCurrentUser() {
    const user = localStorage.getItem("techzone_current_user");
    return user ? JSON.parse(user) : null;
  },

  setCurrentUser(user) {
    if (user) {
      localStorage.setItem("techzone_current_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("techzone_current_user");
    }
    this.updateNavbar();
  },

  signup(name, email, password) {
    const users = this.getUsers();
    if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
      return { success: false, message: "Email already registered. Please login." };
    }

    const newUser = {
      id: Date.now(),
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: password // Demo only - never store plain passwords in real apps
    };

    users.push(newUser);
    this.saveUsers(users);
    return { success: true, message: "Account created successfully! Please login." };
  },

  login(email, password) {
    const users = this.getUsers();
    const user = users.find(
      u => u.email.toLowerCase() === email.toLowerCase().trim() && u.password === password
    );

    if (user) {
      this.setCurrentUser({ id: user.id, name: user.name, email: user.email });
      return { success: true, message: "Login successful!", user };
    }
    return { success: false, message: "Invalid email or password." };
  },

  logout() {
    this.setCurrentUser(null);
  },

  isLoggedIn() {
    return this.getCurrentUser() !== null;
  },

  updateNavbar() {
    const user = this.getCurrentUser();
    const authLinks = document.querySelectorAll(".auth-links");
    const userInfo = document.querySelectorAll(".user-info");
    const userNameEls = document.querySelectorAll(".user-name");

    if (user) {
      authLinks.forEach(el => el.style.display = "none");
      userInfo.forEach(el => el.style.display = "flex");
      userNameEls.forEach(el => el.textContent = user.name.split(" ")[0]);
    } else {
      authLinks.forEach(el => el.style.display = "flex");
      userInfo.forEach(el => el.style.display = "none");
    }
  }
};

// Validate email format
function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}