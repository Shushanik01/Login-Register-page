function logout() {
    sessionStorage.removeItem('currentUser');
    window.location.href = window.location.href.replace(/\/[^\/]*$/, '') || window.location.origin;
}

const currentUser = JSON.parse(sessionStorage.getItem('currentUser') || 'null');
if (!currentUser) {
    logout();
}