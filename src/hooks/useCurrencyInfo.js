
import { useEffect, useState } from "react";

const useCurrencyInfo = (currencyFrom) => {

    const [data, setData] = useState({})

    let url = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currencyFrom.toLowerCase()}.json`;

    useEffect( () => {
        fetch(url)
        .then( (res) => res.json())
        .then( (res) => setData(res[currencyFrom]));
    }, [currencyFrom])

    return data;
}

export default useCurrencyInfo;