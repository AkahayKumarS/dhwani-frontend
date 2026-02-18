export const auth = {
  isLoggedIn: () => {
    return !!localStorage.getItem("token");
  },

  logout: () => {
    localStorage.clear();
    window.location.href = "/login";
  },
};
