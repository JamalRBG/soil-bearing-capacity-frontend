// src/services/calculationService.js

const API_BASE_URL = "http://127.0.0.1:8000/api/v1/calculations";
// Later we will move this to .env

export const calculateBearingCapacity = async (formData) => {

  try {
    const token = localStorage.getItem("authToken");

    const response = await fetch(`${API_BASE_URL}/calculate/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Token ${token}`
      },
      body: JSON.stringify(formData)
    });

    if (!response.ok) {
      throw new Error("Failed to calculate bearing capacity");
    }

    const data = await response.json();

    return data;

  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};