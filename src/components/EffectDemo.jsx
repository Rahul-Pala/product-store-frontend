import { useState, useEffect } from "react";

function EffectDemo() {
    const [count, setCount] = useState(0);
    const [stock, setStock] = useState(0);

    useEffect(() => {
        console.log("Effect executed");
    }, [count]);

    return (
        <div>
            <h2>Effect Demo</h2>

            <p>Count: {count}</p>
            <p>Stock: {stock}</p>

            <button onClick={() => setCount(count + 1)}>
                Increase Count
            </button>

            <button onClick={() => setStock(stock + 1)}>
                Increase Stock
            </button>
        </div>
    );
}

export default EffectDemo;