import React, { useMemo, useState } from 'react'

export default function Test() {


    const [counter, setCounter] = useState(0)
    const [list, setList] = useState(['bana'])

    function heavyCalculation(limit = 10) {
        let total = 0;

        for (let i = 1; i <= limit; i++) {
            total = counter + i
        }

        return total;
    }

    function add() {
        setList([...list, 'new'])
    }

    return (
        <div>
            <h1>{heavyCalculation()} </h1>
            <h1>counter:{counter}</h1>
            <button onClick={() => setCounter(counter + 1)}>+</button>
            <hr />
            <button onClick={add}>+add</button>
            <ul>{list.map(item => <li>{item}</li>)}</ul>
        </div>
    )
}
