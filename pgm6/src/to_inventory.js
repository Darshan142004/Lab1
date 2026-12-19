import React, { useState, useEffect } from 'react';
import axios from 'axios';

function DisplayInventory() {

    const [inventory, setInventory] = useState([]);

    const getInventory = async () => {
        try {
            const response = await axios.get('http://localhost:8000');
            setInventory(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getInventory();

        window.addEventListener('inventoryUpdated', getInventory);

        return () => {
            window.removeEventListener('inventoryUpdated', getInventory);
        };
    }, []);

    return (
        <div>
            <h1>Inventory Management</h1>

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Product Name</th>
                        <th>Quantity</th>
                        <th>Price</th>
                    </tr>
                </thead>

                <tbody>
                    {inventory.map(item => (
                        <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.prodname}</td>
                            <td>{item.qty}</td>
                            <td>{item.price}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

function AddInventory() {

    const [id, setId] = useState(0);
    const [name, setName] = useState('');
    const [qty, setQty] = useState(0);
    const [price, setPrice] = useState(0);

    const SubmitEvent = async (e) => {
        e.preventDefault();

        const fo = {
            id: id,
            prodname: name,
            qty: qty,
            price: price
        };

        try {
            await axios.post('http://localhost:8000/add', fo);

            window.dispatchEvent(new Event('inventoryUpdated'));

            setId(0);
            setName('');
            setQty(0);
            setPrice(0);

            alert('Inventory item added successfully');
        } catch (error) {
            console.log(error);
            alert('Unable to add inventory item');
        }
    };

    return (
        <div>
            <h1>Inventory Management1</h1>

            <form onSubmit={SubmitEvent}>

                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Product Name</th>
                            <th>Quantity</th>
                            <th>Price</th>
                        </tr>
                    </thead>

                    <tbody>
                        <tr>
                            <td>
                                <input
                                    type="number"
                                    value={id}
                                    onChange={(e) => setId(e.target.value)}
                                    required
                                />
                            </td>

                            <td>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </td>

                            <td>
                                <input
                                    type="number"
                                    value={qty}
                                    onChange={(e) => setQty(e.target.value)}
                                    required
                                />
                            </td>

                            <td>
                                <input
                                    type="number"
                                    value={price}
                                    onChange={(e) => setPrice(e.target.value)}
                                    required
                                />
                            </td>
                        </tr>

                        <tr>
                            <td colSpan="4">
                                <button type="submit">Submit</button>
                            </td>
                        </tr>
                    </tbody>
                </table>

            </form>
        </div>
    );
}

export { DisplayInventory, AddInventory };