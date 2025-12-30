import React from 'react'

const Card = ({el, idx}) => {
    return (
        <div key={idx}>
            <div>
                <a href={el.url} target='_blank'>
                    <div className='h-40 w-44 overflow-hidden p-2'>
                        <img src={el.download_url} alt="" className='h-full w-full object-cover rounded-2xl' />
                    </div>
                    <h2 className='mt-3 mb-3 text-center font-bold'>{el.author}</h2>
                </a>
            </div>
        </div>
    )
}

export default Card