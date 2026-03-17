const { useEffect, useState } = require("react")

const useFetch = (url)  => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    useEffect(()=>{
        fetch(url).then(data => data.json()).catch(err => setError(err)).then(data => setData(data)).finally(setLoading(false))
        
    },[url])

    return { data, loading, error };
}

export default useFetch