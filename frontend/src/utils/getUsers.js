export const getUsers = async () => {
    try {
        const response = await fetch('https://69ef194d112e1b968e23fe40.mockapi.io/api/users', {
            method: "GET",
            headers: {
                "Content-Type":"application/json",
            },
        });

        if (!response.ok) {
            throw new Error("Failed to fetch orders");
        }

        const data = await response.json();
        return data;

    } catch (error) {
        console.error("Error fetching order:", error);
        return [];
    }
};