export async function readData(fileName) {
    
    const url = new URL(`../data/${fileName}`, import.meta.url);
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`Не удалось загрузить ${fileName} (HTTP ${response.status})`);
    }

    return response.json();
}
