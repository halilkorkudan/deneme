import { useState } from 'react';
import axios from 'axios';

function App() {
    const [file, setFile] = useState(null);

    const handleUpload = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('photo', file);

        try {
            const res = await axios.post('http://localhost:5000/upload', formData);
            alert(res.data.message);
        } catch (err) {
            console.error(err);
            alert('Yükleme başarısız!');
        }
    };

    return (
        <div style={{ padding: '2rem' }}>
            <h1>Fotoğraf Yükle</h1>
            <form onSubmit={handleUpload}>
                <input type="file" onChange={e => setFile(e.target.files[0])} />
                <button type="submit">Yükle</button>
            </form>
        </div>
    );
}

export default App;
