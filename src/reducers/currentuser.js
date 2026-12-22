import { jwtDecode } from "jwt-decode";

// Start from the saved session, so refreshing a private page doesn't look signed out
const savedUser = () => {
  try {
    const profile = JSON.parse(localStorage.getItem("Profile"));
    const stillValid = jwtDecode(profile.token).exp * 1000 > Date.now();
    return profile.existingUser && stillValid ? profile : null;
  } catch {
    return null;
  }
};

const currentuserreducer = (state = savedUser(), action) => {
  switch (action.type) {
    case "FETCH_CURRENT_USER":
      return action.payload;
    default:
      return state;
  }
};

export default currentuserreducer;
