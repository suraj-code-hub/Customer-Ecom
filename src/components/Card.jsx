import React from 'react'

const Card = (Props) => {
    return (
        <>
            <div>
                <div className="card bg-gray-500 w-96 shadow-sm border p-4">
                    <figure>
                        <img
                            src={Props.img}
                            alt="img" />
                    </figure>
                    <div className="card-body">
                        <h1 className="card-title">
                            Product
                            <div className="badge badge-secondary">NEW</div>
                        </h1>
                        <h4>{Props.title}</h4>
                        <p>{Props.tittle}</p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Card
