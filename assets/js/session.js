/* ===============================
   COOKIE SESSION MANAGEMENT
================================ */

// Create session cookie
function setSession(role) {
    const token = Math.random().toString(36).substring(2);
    document.cookie = `bikeRentSession=${role}|${token}; path=/`;
}

// Read session cookie
function getSession() {
    const cookies = document.cookie.split('; ');
    const session = cookies.find(c => c.startsWith('bikeRentSession='));
    return session ? session.split('=')[1] : null;
}

// Delete session cookie
function clearSession() {
    document.cookie = "bikeRentSession=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
}

/* ===============================
   LOGIN / LOGOUT
================================ */

function login() {
    const username = document.getElementById("username").value;
    const role = document.getElementById("role").value;

    if (!username) {
        alert("Please enter username");
        return;
    }

    setSession(role);
    updateUI();
}

function logout() {
    clearSession();
    updateUI();
}

/* ===============================
   UI HANDLING
================================ */

function updateUI() {
    const session = getSession();
    const status = document.getElementById("status");
    const loginForm = document.getElementById("loginForm");
    const logoutSection = document.getElementById("logoutSection");

    if (session) {
        const role = session.split('|')[0];
        status.className = "alert alert-success text-center";
        status.innerHTML = `Logged in as <strong>${role}</strong>`;
        loginForm.classList.add("d-none");
        logoutSection.classList.remove("d-none");
    } else {
        status.className = "alert alert-info text-center";
        status.innerHTML = "Not logged in";
        loginForm.classList.remove("d-none");
        logoutSection.classList.add("d-none");
    }
}

// Auto check when page loads
document.addEventListener("DOMContentLoaded", updateUI);
