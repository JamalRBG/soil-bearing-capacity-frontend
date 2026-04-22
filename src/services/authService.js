const API_BASE_URL = `${process.env.REACT_APP_API_URL}/api/v1/users`;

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

export const getCurrentUser = async () => {

    try {
        const token = localStorage.getItem("authToken");

        const response = await fetch(`${API_BASE_URL}/me/`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Token ${token}`
            }
        });

        if (!response.ok) {
            throw new Error("Failed to fetch user info");
        }

        const data = await response.json();
        return data;
        
    }catch (error) {
        console.error("Error fetching user info:", error);
        throw error;
    }
 
};
