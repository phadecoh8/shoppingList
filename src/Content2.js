import React from 'react'
import ItemList from './ItemList';

const Content2 = ({ items, handleCheck, handleDelete }) => {
    return (
        <>
            {items.length ? (
                <ItemList
                    items={items}
                    handleCheck={handleCheck}
                    handleDelete={handleDelete}
                />
            ) : (
                <p style={
                    {
                        marginTop: '2rem',
                        fontFamily: 'sans-serif'
                    }
                }> Your list is Empty. Try adding new lists </p>
            )
            }
        </>
    )
}

export default Content2
