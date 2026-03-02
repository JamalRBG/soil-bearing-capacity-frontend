const API_BASE_URL = "http://127.0.0.1:8000/api/v1/users";

export const registerUser = async (userData) => {
    const response = await fetch(`${API_BASE_URL}/register/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(userData)
    });

    if (!response.ok) {
        throw new Error("Failed to register user");
    }

    return await response.json();
};

export const loginUser = async (credentials) => {
    const response = await fetch(`${API_BASE_URL}/login/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(credentials)
    });

    if (!response.ok) {
        throw new Error("Failed to login");
    }

    const data = await response.json();

    // Store token in localStorage
    localStorage.setItem("authToken", data.token);
    return data;
    
};