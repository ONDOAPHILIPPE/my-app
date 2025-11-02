// src/pages/Profile.jsx
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { db } from "../pages/firebase"; 
import { doc, updateDoc, setDoc } from "firebase/firestore";
import { updateProfile } from "firebase/auth";
import { auth } from "../pages/firebase";

const CLOUD_NAME = "dlbmywauh"; 
const UPLOAD_PRESET = "unsigned_preset";

const Profile = () => {
  const { user, setUser } = useAuth(); // ✅ include setUser
  const [displayName, setDisplayName] = useState(user?.displayName || "");
  const [photoURL, setPhotoURL] = useState(user?.photoURL || "");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  if (!user) return <p>Loading...</p>;

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", UPLOAD_PRESET);

    try {
      const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!data.secure_url) throw new Error("Image upload failed");

      setPhotoURL(data.secure_url);

      await updateProfile(auth.currentUser, { photoURL: data.secure_url });
      const userRef = doc(db, "users", user.uid);
      await setDoc(userRef, { displayName: displayName || user.displayName, photoURL: data.secure_url }, { merge: true });

      // ✅ Update context so UI updates immediately
      setUser((prev) => ({ ...prev, photoURL: data.secure_url, displayName: displayName || prev.displayName }));

      alert("✅ Profile picture updated successfully!");
    } catch (err) {
      console.error("Upload error:", err);
      alert("❌ Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  const handleUpdate = async () => {
    if (!displayName.trim()) {
      alert("⚠️ Please enter a valid name");
      return;
    }

    setSaving(true);
    try {
      await updateProfile(auth.currentUser, { displayName, photoURL: photoURL || null });
      const userRef = doc(db, "users", user.uid);
      await updateDoc(userRef, { displayName, photoURL: photoURL || null });

      // ✅ Update context
      setUser((prev) => ({ ...prev, displayName, photoURL: photoURL || prev.photoURL }));

      alert("✅ Profile updated successfully!");
    } catch (err) {
      console.error("Update error:", err);
      alert("❌ Failed to update profile.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-6">Profile</h1>

      <div className="bg-white p-6 rounded-lg shadow">
        <div className="flex flex-col items-center mb-6">
          <img
            src={photoURL || "https://via.placeholder.com/100"}
            alt="Profile"
            className="w-24 h-24 rounded-full mb-3 border border-gray-300"
          />
          <input type="file" accept="image/*" onChange={handleImageUpload} disabled={uploading} className="text-sm" />
          {uploading && <p className="text-sm text-gray-500 mt-2">Uploading...</p>}
        </div>

        <label className="block mb-2 font-semibold">Name:</label>
        <input
          type="text"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          className="border border-gray-300 p-2 w-full rounded-md mb-4"
          placeholder="Enter your name"
        />

        <button
          onClick={handleUpdate}
          disabled={saving}
          className={`w-full px-4 py-2 rounded-md text-white font-medium ${saving ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"}`}
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </div>
  );
};

export default Profile;
