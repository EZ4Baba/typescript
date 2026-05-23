const url: string = "https://www.course-api.com/react-tours-project";

type DataType = {
  id: string;
  name: string;
  info: string;
  image: string;
  price: number;
};

async function fetchData(url: string): Promise<DataType[]> {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data: DataType[] = await response.json();
    return data;
  } catch (error) {
    error instanceof Error
      ? console.error("Error fetching data:", error.message)
      : console.error("Error fetching data:", error);
    return [];
  }
}

const data = await fetchData(url);
data.map((item: DataType) => {
  console.log(item.name);
});
