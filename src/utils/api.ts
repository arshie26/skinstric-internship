const BASE_URL = "https://us-central1-api-skinstric-ai.cloudfunctions.net";

export type Scores = Record<string, number>;

export type Analysis = {
    race: Scores;
    age: Scores;
    gender: Scores;
};

async function post(path: string, body: object) {
    const response = await fetch(`${BASE_URL}/${path}`, {
        method: "POST",
        headers: {
            "Accept": "application/json",
            "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
    });

    if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
    }
    return response.json();
}

export async function submitUser(name: string, location: string) {
    await post("skinstricPhaseOne", { name, location });
    localStorage.setItem("skinstricUser", JSON.stringify({ name, location }));
}

export async function analyzeImage(dataUrl: string) {
    const result = await post("skinstricPhaseTwo", { image: dataUrl.split(",")[1] });
    localStorage.setItem("skinstricAnalysis", JSON.stringify(result.data));
    localStorage.removeItem("skinstricActual");
}
