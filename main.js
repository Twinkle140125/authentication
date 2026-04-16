document.addEventListener("DOMContentLoaded", () => {
  handlePageAccess();
});

function handlePageAccess() {
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  const currentPage = window.location.pathname.split("/").pop();

  // Protect home page
  if (currentPage === "home.html" && !isLoggedIn) {
    window.location.href = "index.html";
  }

  // Prevent logged-in users from going back to login/signup
  if ((currentPage === "index.html" || currentPage === "signup.html") && isLoggedIn) {
    window.location.href = "home.html";
  }

  // Show user info on home page
  if (currentPage === "home.html" && isLoggedIn) {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      const welcome = document.getElementById("welcome");
      if (welcome) {
        welcome.innerText = "Welcome, " + user.name;
      }
    }
  }
}