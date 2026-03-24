import React from "react";
import { useNavigate } from "react-router-dom";
import "./Profile.css";

const AccountDetails = () => {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    return <h3>Please login first</h3>;
  }

const handleDelete = async () => {
  console.log("Delete button clicked");

  const confirmDelete = window.confirm(
    "Are you sure you want to delete your profile?"
  );

  if (!confirmDelete) {
    console.log("User cancelled delete");
    return;
  }

  try {
    const response = await fetch(
      `http://localhost:8080/api/visitors/delete/${user.id}`,
      {
        method: "DELETE",
      }
    );

    if (response.ok) {
      console.log("Profile deleted successfully");

      localStorage.removeItem("user");
      alert("Profile deleted successfully");

      navigate("/");
    } else {
      alert("Failed to delete profile");
    }
  } catch (error) {
    console.error("Error deleting profile", error);
  }
};


  return (
    <div>
      <h1>ACCOUNT DETAILS</h1>

      <div className="container details-container">
        <table className="table profile-table">
          <tbody>

            <tr>
              <th>Id</th>
              <td>{user.id}</td>
            </tr>

            <tr>
              <th>First Name</th>
              <td>{user.firstname}</td>
            </tr>

            <tr>
              <th>Last Name</th>
              <td>{user.lastname}</td>
            </tr>

            <tr>
              <th>Phone</th>
              <td>{user.phone}</td>
            </tr>

            <tr>
              <th>Whatsapp</th>
              <td>{user.whatsapp}</td>
            </tr>

            <tr>
              <th>Email</th>
              <td>{user.email}</td>
            </tr>

            <tr>
              <th>Date of Birth</th>
              <td>{user.dob}</td>
            </tr>

            <tr>
              <th>Country</th>
              <td>{user.contry}</td>
            </tr>

            <tr>
              <th>State</th>
              <td>{user.state}</td>
            </tr>

            <tr>
              <th>City</th>
              <td>{user.city}</td>
            </tr>

            <tr>
              <th>Gender</th>
              <td>{user.gender}</td>
            </tr>

            <tr>
              <th>Action</th>
              <td>
               

                <button
  className="btn btn-outline-danger me-2"
  onClick={handleDelete}
>
  Delete My Profile
</button>


                <button
                  className="btn btn-outline-success"
                  onClick={() => navigate(-1)}
                >
                  Back
                </button>
              </td>
            </tr>

          </tbody>
        </table>
      </div>
    </div>

  );
};

export default AccountDetails;

