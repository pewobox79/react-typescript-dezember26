import { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);

    //Der Setter von useState() ersetzt den bisherigen State-Wert vollständig. Bei einem Objekt müssen die unveränderten Eigenschaften daher übernommen werden.
    const increment = () => {
        setCount(prevCount => prevCount + 1);
        setCount(prevCount => prevCount + 1);
    };

    const decrement = () => {
        setCount(prevCount => prevCount - 1);
    };

    const reset = () => {
        setCount(0);
    };

    return (
        <div>
            <h2>Counter: {count}</h2>

            <button onClick={increment}>+1</button>
            <button onClick={decrement}>-1</button>
            <button onClick={reset}>Reset</button>
        </div>
    );
}

export default Counter;