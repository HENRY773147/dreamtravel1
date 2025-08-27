import React, { useState } from "react";
import axios from "axios";

export default function GuideProfileForm() {
  const [guide, setGuide] = useState({
    username: "",
    password: "",
    name: "",
    age: "",
    offer: "",
    price: "",
    bestFor: "",
    languages: "",
    photoBase64: "", // store base64 image string
  });

  const [preview, setPreview] = useState(null); // preview image

  const handleChange = (e) => {
    setGuide({ ...guide, [e.target.name]: e.target.value });
  };

  // handle image file select and convert to base64 for preview and submit
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
      setGuide({ ...guide, photoBase64: reader.result });
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formattedGuide = {
      ...guide,
      age: parseInt(guide.age),
      bestFor: guide.bestFor.split(",").map((s) => s.trim()),
      languages: guide.languages.split(",").map((s) => s.trim()),
    };

    try {
      await axios.post("http://localhost:5000/register", formattedGuide);
      alert("Guide profile created!");
    } catch (err) {
      console.error(err);
      alert("Failed to create guide profile.");
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Create Guide Profile</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        {[
          { name: "username", placeholder: "Username", type: "text" },
          { name: "password", placeholder: "Password", type: "password" },
          { name: "name", placeholder: "Full Name", type: "text" },
          { name: "age", placeholder: "Age", type: "number" },
          { name: "offer", placeholder: "Offer (e.g. 20% off)", type: "text" },
          { name: "price", placeholder: "Price per day (e.g. $50)", type: "text" },
          { name: "bestFor", placeholder: "Best For (e.g. Jungle, Foreign)", type: "text" },
          { name: "languages", placeholder: "Languages (e.g. English, Tamil)", type: "text" },
        ].map(({ name, placeholder, type }) => (
          <input
            key={name}
            name={name}
            type={type}
            placeholder={placeholder}
            onChange={handleChange}
            style={styles.input}
            required={["username", "password", "name", "age"].includes(name)}
          />
        ))}

        <label style={styles.imageLabel}>
          {preview ? (
            <img src={preview} alt="Profile Preview" style={styles.imagePreview} />
          ) : (
            <div style={styles.imagePlaceholder}>Click to upload profile photo</div>
          )}
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            style={{ display: "none" }}
          />
        </label>

        <button type="submit" style={styles.button}>
          Submit Profile
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: 480,
    margin: "40px auto",
    padding: 30,
    borderRadius: 15,
    background: "white",
    boxShadow: "0 10px 30px rgba(0, 128, 0, 0.15)",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  title: {
    textAlign: "center",
    marginBottom: 25,
    color: "#2f6627",
    fontWeight: "700",
    fontSize: 28,
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
  },
  input: {
    padding: "12px 15px",
    fontSize: 16,
    borderRadius: 8,
    border: "2px solid #a9d18e",
    outline: "none",
    transition: "border-color 0.3s ease, box-shadow 0.3s ease",
    backgroundColor: "#f7fff7",
    color: "#2f6627",
    fontWeight: "600",
    boxShadow: "inset 1px 1px 3px rgba(0,0,0,0.05)",
  },
  button: {
    padding: "14px 0",
    fontSize: 18,
    borderRadius: 10,
    border: "none",
    backgroundColor: "#2f6627",
    color: "white",
    fontWeight: "700",
    cursor: "pointer",
    transition: "background-color 0.35s ease",
    boxShadow: "0 5px 15px rgba(47, 102, 39, 0.4)",
  },
  imageLabel: {
    display: "block",
    cursor: "pointer",
    width: 150,
    height: 150,
    margin: "0 auto 20px",
    borderRadius: "50%",
    overflow: "hidden",
    border: "3px solid #2f6627",
    backgroundColor: "#e6f4ea",
    textAlign: "center",
    lineHeight: "150px",
    color: "#2f6627",
    fontWeight: "600",
    fontSize: 14,
  },
  imagePreview: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  },
  imagePlaceholder: {
    paddingTop: 50,
  },
};
