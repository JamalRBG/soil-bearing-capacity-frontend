// src/services/calculationService.js

const API_BASE_URL = `${process.env.REACT_APP_API_URL}/api/v1/calculations`;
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

    const data = await response.json();

    if (!response.ok) {
      throw new Error("Backend Validation Error:", data);
    }

    return data;

  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};