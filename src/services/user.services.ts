function createuser(userData: createUserSchema) {
  try {
    if (!userData.name) {
      const err = new Error("Name is required");
      (err as Error & { statusCode: number }).statusCode = 400;
      throw err;
    }

    if (!userData.email) {
      const err = new Error("Email is required");
      (err as Error & { statusCode: number }).statusCode = 400;
      throw err;
    }

    if (!userData.password) {
      const err = new Error("Password is required");
      (err as Error & { statusCode: number }).statusCode = 400;
      throw err;
    }
  } catch (error) {
    console.log(error);

    throw error;
  }
}
function getUserByID() {}
function getUserByMail() {}
function getUserByUsername() {}
