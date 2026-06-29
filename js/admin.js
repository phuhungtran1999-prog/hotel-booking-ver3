const adminAccount = {
  name: "Admin",
  email: "admin@hotel.com",
  password: "admin123",
  role: "admin",
};

function isAdminUser(user = currentUser) {
  return user?.role === "admin" || user?.email === adminAccount.email;
}

function ensureAdminAccount() {
  const hasAdmin = usersList.some((user) => user.email === adminAccount.email);
  if (!hasAdmin) {
    usersList.push(adminAccount);
    localStorage.setItem("hotel_users", JSON.stringify(usersList));
  }
}
