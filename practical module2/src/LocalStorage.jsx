import React, { useState, useEffect } from 'react';

const LocalStorage= () => {
    const [data, setData] = useState({
        name: "",
         age: "" 
        });
    const [allData, setAllData] = useState([]);
    const [id, setId] = useState('');

    useEffect(() => {
        const storedData = localStorage.getItem('users');
        if (storedData) {
            setAllData(JSON.parse(storedData));
        }
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setData({ 
            ...data, 
            [name]: value
         });
    }

    const saveData = (e) => {
        e.preventDefault();

        let updatedData;
        if (id !== "") {
            updatedData = allData.map((item, index) => {
                if (index === id) {
                    return data;
                }
                return item;
            });
        } else {
           
            updatedData = [
                ...allData,
                 data
                ];
        }

        setAllData(updatedData);
        localStorage.setItem('users', JSON.stringify(updatedData));
        setData({
            name: "",
             age: "" 
            });
        setId('');
    }

    const delData = (index) => {
        const updatedData = allData.filter((item, i) => i !== index);
        setAllData(updatedData);
        localStorage.setItem('users', JSON.stringify(updatedData));
    }

    const editData = (index) => {
        setData(allData[index]);
        setId(index);
    }

    return (
        <div>
            <form onSubmit={saveData}>
                Name: <input type="text" name="name" value={data.name} onChange={handleChange} /><br /><br />
                Age: <input type="text" name="age" value={data.age} onChange={handleChange} /><br /><br />
                <input type="submit" value="Save" />
            </form>

            <br /><br />
            <table border="1">
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Name</th>
                        <th>Age</th>
                        <th>Edit</th>
                        <th>Delete</th>
                    </tr>
                </thead>
                <tbody>
                    {
                    allData.map((item, index) => (
                        <tr key={index}>
                            <td>{index + 1}</td>
                            <td>{item.name}</td>
                            <td>{item.age}</td>
                            <td><button onClick={() => editData(index)}>Edit</button></td>
                            <td><button onClick={() => delData(index)}>Delete</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default LocalStorage;
