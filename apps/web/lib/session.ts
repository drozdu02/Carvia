export const LOGIN_WITH_EXPIRED_SESSION = "/login?session=expired";

export const redirectToLoginClient = () => {
  if (typeof window !== "undefined") {
    window.location.assign(LOGIN_WITH_EXPIRED_SESSION);
  }
};
