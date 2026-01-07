import { useState } from "react";



export default function Count() {
    const [count, setCount] = useState(0);

    const incCount = () => {
        setCount(count + 1);
    }
    return (
        <div>
            <h3>Count: {count}</h3>
            <button onClick={incCount}>increase</button>
        </div>

    )
}