import users from "../data/users.json";

// Retrieve a user by ID, independently of authentication.
export function getUserById(userId) {
  return users.find(user => user.id === userId);
}