
import { useEffect, useMemo, useState } from "react";
import DoctorCard from "../components/DoctorCard";
import useAppStore from "../stores/useAppStore";

function DoctorsPage() {
  const { doctors, fetchDoctors, loading, error } = useAppStore();

  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState("All");

  useEffect(() => {
    fetchDoctors();
  }, [fetchDoctors]);

  const specialties = [
    "All",
    ...new Set(doctors.map((doctor) => doctor.specialty)),
  ];

  const filteredDoctors = useMemo(() => {
    return doctors.filter((doctor) => {
      const matchesSearch =
        doctor.name.toLowerCase().includes(search.toLowerCase()) ||
        doctor.specialty.toLowerCase().includes(search.toLowerCase());

      const matchesSpecialty =
        specialty === "All" || doctor.specialty === specialty;

      return matchesSearch && matchesSpecialty;
    });
  }, [doctors, search, specialty]);

  return (
    <main className="container">
      <section className="hero-section">
        <span className="hero-label">YOUR HEALTH, OUR PRIORITY</span>

        <h1>
          Find the Best Doctors <br />
          For Your Health
        </h1>

        <p>
          Book appointments with trusted doctors and take care
          of your health with confidence.
        </p>
      </section>

      <section className="doctors-section">
        <div className="section-heading">
          <div>
            <h2>Our Doctors</h2>
            <p>Find the right specialist for you</p>
          </div>

          <span>{filteredDoctors.length} Doctors</span>
        </div>

        <div className="filters">
          <input
            type="text"
            placeholder="Search by doctor name or specialty..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={specialty}
            onChange={(e) => setSpecialty(e.target.value)}
          >
            {specialties.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        {loading && <p className="state-message">Loading doctors...</p>}

        {error && (
          <p className="error-message">
            Failed to load doctors: {error}
            <button onClick={fetchDoctors}>Retry</button>
          </p>
        )}

        {!loading && !error && filteredDoctors.length === 0 && (
          <p className="state-message">
            No doctors found. Try another search.
          </p>
        )}

        {!loading && !error && filteredDoctors.length > 0 && (
          <div className="doctors-grid">
            {filteredDoctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default DoctorsPage;
