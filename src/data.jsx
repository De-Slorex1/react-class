import React from 'react'
import { allQuotes } from './data/data';
import { all } from './styles/style';
import Profile from '/profile.jpg'

function Data() {

    return (
        <div className='px-8 py-8'>

        <h3 className='text-3xl font-bold text-red-500 underline'>QUOTES OF THE DAY</h3>

        <div>
            {allQuotes.quotes.map((item, index) => (
                <div key={item.id} className={` ${item.id % 2 === 0 ? 'bg-amber-400' : 'bg-red-400'} p-6 rounded-2xl my-3`}>
                    <div style={all.containerStyling}>
                        <img src={Profile} loading='lazy' alt='profile' />
                    </div>
                    <span span className='text-xl font-bold'>{item.quote}</span>
                    <p className='text-xl font-bold'><span className='text-xl font-light'>Author:</span> {item.author}</p>
                    <button style={all.btnStyling}>Read more</button>
                </div>
            ))}
        </div>

        </div>
    )
}

export default Data;
