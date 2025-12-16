function generatePassword() {
    const length = 12;
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+"
    let password = "";

    for(let i = 0; i < length; i++) {
        const randomChars = chars[Math.floor(Math.random() * chars.length)];
        password += randomChars;

        document.getElementById("password").value = password;
    }
}