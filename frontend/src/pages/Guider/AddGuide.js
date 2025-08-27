import { useState } from 'react';
import axios from 'axios';
//import '../Vehicle/AddVehicle.css';
import './AddGuide.css';

const AddGuide = () => {
  const [guide, setGuide] = useState({
    username: '',
    password: '',
    name: '',
    age: '',
    offer: '',
    price: '',
    bestFor: '',
    languages: '',
    photoBase64: '',
    phone: '',  // add phone to state
  });

  const [preview, setPreview] = useState(null);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setGuide({ ...guide, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
      setGuide((prev) => ({ ...prev, photoBase64: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formattedGuide = {
      ...guide,
      age: parseInt(guide.age),
      bestFor: guide.bestFor.split(',').map((s) => s.trim()),
      languages: guide.languages.split(',').map((s) => s.trim()),
      phone: guide.phone.trim(), // include phone in submission
    };

    try {
      await axios.post('http://localhost:5000/register', formattedGuide);
      setMessage("✅ Guide added successfully!");
      setGuide({
        username: '',
        password: '',
        name: '',
        age: '',
        offer: '',
        price: '',
        bestFor: '',
        languages: '',
        photoBase64: '',
        phone: '',
      });
      setPreview(null);
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to add guide");
    }
  };

  return (
    <div className="add-guide-form">
      <h2>Add Guide</h2>
      {message && <div className="alert alert-info">{message}</div>}

      <form onSubmit={handleSubmit}>
        {[
          { name: "username", label: "Username", type: "text" },
          { name: "password", label: "Password", type: "password" },
          { name: "name", label: "Full Name", type: "text" },
          { name: "age", label: "Age", type: "number" },
          { name: "offer", label: "Offer (e.g., 10% Off)", type: "text" },
          { name: "price", label: "Price per day (e.g., $50)", type: "text" },
          { name: "bestFor", label: "Best For (e.g., Jungle, Beach)", type: "text" },
          { name: "languages", label: "Languages (e.g., English, Tamil)", type: "text" },
          { name: "phone", label: "Phone Number", type: "text" }, // new phone input
        ].map(({ name, label, type }) => (
          <div className="form-group" key={name}>
            <label>{label}:</label>
            <input
              type={type}
              name={name}
              value={guide[name]}
              onChange={handleChange}
              className="form-control"
              required={["username", "password", "name", "age"].includes(name)}
            />
          </div>
        ))}

        <div className="form-group">
          <label>Profile Photo:</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="form-control"
          />
          {preview && <img src={preview} alt="Preview" className="image-preview" />}
        </div>

        <button type="submit" className="btn btn-primary mt-3">Add Guide</button>
      </form>
    </div>
  );
};

export default AddGuide;
