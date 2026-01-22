import { useEffect, useState } from "react"

const useFetch = (url:string) => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        const getData = async () => {
            try {
                const response = await fetch(url);
                const result = await response.json();
                setData(result);
            } catch (error) {
                setError(true);
            } finally {
                setLoading(false);
            }

        }
        getData();

    }, [url])

    return [data, loading, error]
}
export default useFetch;