
import { useRef } from "react";
import useAppStore from "../stores/useAppStore";

function ProfilePage() {
  const { profile, updateProfile } = useAppStore();

  // Uncontrolled Inputs using useRef
  const nameRef = useRef(null);
  const emailRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedProfile = {
      fullName: nameRef.current.value,
      email: emailRef.current.value,
    };

    updateProfile(updatedProfile);

    alert("Profile updated successfully!");
  };

  return (
    <main className="container profile-page">
      <div className="profile-card">
        <div className="profile-avatar">
          {profile.fullName.charAt(0).toUpperCase()}
        </div>

        <h1>Patient Profile</h1>
        <p>Manage your personal information</p>

        <form onSubmit={handleSubmit}>
          <div className="profile-info">
            <div>
              <label>Full Name</label>
              <input
                type="text"
                ref={nameRef}
                defaultValue={profile.fullName}
                required
                minLength={3}
              />
            </div>

            <div>
              <label>Email</label>
              <input
                type="email"
                ref={emailRef}
                defaultValue={profile.email}
                required
              />
            </div>

            <div>
              <span>Account Type</span>
              <strong>Patient</strong>
            </div>
          </div>

          <button type="submit" className="primary-button">
            Save Changes
          </button>
        </form>
      </div>
    </main>
  );
}

export default ProfilePage;
