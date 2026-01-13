const axios = require('axios');

(async () => {
    try {
        console.log("Attempting to register...");
        const res = await axios.post('http://localhost:5001/api/auth/register', {
            name: "Test Debugger",
            email: "debug@test.com",
            password: "Password1"
        });
        console.log("Success:", res.data);
    } catch (e) {
        if (e.response) {
            console.log("Error Status:", e.response.status);
            console.log("Error Data:", e.response.data);
        } else {
            console.log("Error:", e.message);
        }
    }
})();
