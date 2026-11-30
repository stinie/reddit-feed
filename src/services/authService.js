import users from "../data/users.json";

const DEMO_USER_ID = 1;

export function getCurrentUser() {
  return users.find(user => user.id === DEMO_USER_ID);
}