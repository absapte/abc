import React, { useEffect, useState } from "react";

const MyEnrollments = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [note, setNote] = useState("");

  const userId = localStorage.getItem("userId");

  // Fetch enrollments
  const fetchEnrollments = async () => {
    try {
      const res = await fetch(`http://localhost:3000/enrollments?userId=${encodeURIComponent(userId)}`);
      if (!res.ok) throw new Error("Failed to fetch enrollments");
      const data = await res.json();
      setEnrollments(data);
    } catch (err) {
      console.error("Fetch error:", err);
      alert("Could not fetch enrollments. Is the JSON Server running?");
    }
  };

  useEffect(() => {
    if (!userId) {
      alert("Please login first");
      window.location.href = "/signin";
      return;
    }
    fetchEnrollments();
  }, [userId]);

  // Delete enrollment
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this enrollment?")) return;

    try {
      const res = await fetch(`http://localhost:3000/enrollments/${id}`, { method: "DELETE" });
      if (res.ok) {
        fetchEnrollments();
      } else {
        alert("Delete failed: enrollment not found");
      }
    } catch (err) {
      console.error("Delete error:", err);
      alert("Server error");
    }
  };

  // Start editing
  const handleEdit = (enrollment) => {
    setEditingId(enrollment.id);
    setNote(enrollment.note || "");
  };

  // Save updated note
  const handleUpdate = async (id) => {
    try {
      const res = await fetch(`http://localhost:3000/enrollments/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ note }),
      });

      if (res.ok) {
        setEditingId(null);
        fetchEnrollments();
      } else {
        alert("Update failed: enrollment not found");
      }
    } catch (err) {
      console.error("Update error:", err);
      alert("Server error");
    }
  };

  return (
    <div className="container py-5">
      <h2>My Enrolled Courses</h2>

      {enrollments.length === 0 ? (
        <p className="text-danger">No enrollments found</p>
      ) : (
        <table className="table table-bordered mt-3">
          <thead>
            <tr>
              <th>#</th>
              <th>Course</th>
              <th>Level</th>
              <th>Price</th>
              <th>Date</th>
              <th>Note</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {enrollments.map((e, i) => (
              <tr key={e.id}>
                <td>{i + 1}</td>
                <td>{e.courseTitle}</td>
                <td>{e.level || "-"}</td>
                <td>${e.price}</td>
                <td>{e.date || "-"}</td>
                <td>
                  {editingId === e.id ? (
                    <input
                      type="text"
                      className="form-control"
                      value={note}
                      onChange={(ev) => setNote(ev.target.value)}
                    />
                  ) : (
                    e.note || "-"
                  )}
                </td>
                <td>
                  {editingId === e.id ? (
                    <>
                      <button className="btn btn-success btn-sm me-2" onClick={() => handleUpdate(e.id)}>
                        Save
                      </button>
                      <button className="btn btn-secondary btn-sm" onClick={() => setEditingId(null)}>
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button className="btn btn-primary btn-sm me-2" onClick={() => handleEdit(e)}>
                        Edit
                      </button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(e.id)}>
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default MyEnrollments;
