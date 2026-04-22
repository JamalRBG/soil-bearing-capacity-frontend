// src/services/calculationService.js

const API_BASE_URL = `${process.env.REACT_APP_API_URL}/api/v1/calculations`;


export const getCalculationHistory = async () => {
    try {
        const token = localStorage.getItem("authToken");
        const response = await fetch(`${API_BASE_URL}/my-calculations/`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Token ${token}`
            }
        }); 

        if (!response.ok) {
            throw new Error("Failed to fetch calculation history");
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error fetching calculation history:", error);
        throw error;
    }
};

export const getCalculationDetails = async (id) => {
    try {
        const token = localStorage.getItem("authToken");
        const response = await fetch(`${API_BASE_URL}/my-calculations/${id}/`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Token ${token}`
            }
        });

        if (!response.ok) {
            throw new Error("Failed to fetch calculation details");
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error fetching calculation details:", error);
        throw error;
    }
};

export const downloadCalculationPdf = async (id) => {
    try {
        const token = localStorage.getItem("authToken");

        const response = await fetch(`${API_BASE_URL}/my-calculations/${id}/pdf/`,
            {
                method: "GET",
                headers: {
                    "Authorization": `Token ${token}`
                }
            }
        );

        if (!response.ok) {
            throw new Error("Failed to download PDF");
        }

        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = `calculation_${id}.pdf`;
        document.body.appendChild(link);
        link.click();
        link.remove();

        window.URL.revokeObjectURL(url);
    } catch (error) {
        console.error("Error downloading PDF:", error);
        throw error;
    }
};
