import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Studentprofile() {
	const [profile, setProfile] = useState({ name: "", email: "", department: "" }); // Dynamic profile data
	const [clubs, setClubs] = useState([]); // Dynamic club memberships
	const [events, setEvents] = useState([]); // Dynamic event participation
	const [isLoading, setIsLoading] = useState(true); // Loading state
	const [error, setError] = useState(""); // Error state
	const [isEditing, setIsEditing] = useState(false); // Edit profile modal state
	const [editForm, setEditForm] = useState({ name: "", email: "", department: "" }); // Edit form state
	const navigate = useNavigate();

	// Dummy profile data with internet images
	useEffect(() => {
		const dummyProfile = {
			name: "Alex Johnson",
			email: "alex.johnson@university.edu",
			department: "Computer Science",
			avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop"
		};

		const dummyClubs = [
			{
				name: "Tech Club",
				image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=400&auto=format&fit=crop",
				status: "Active Member",
				joinDate: "2024-09-15"
			},
			{
				name: "Drama Club",
				image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=400&auto=format&fit=crop",
				status: "Active Member",
				joinDate: "2024-10-01"
			},
			{
				name: "Photography Club",
				image: "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?q=80&w=400&auto=format&fit=crop",
				status: "Active Member",
				joinDate: "2024-11-10"
			}
		];

		const dummyEvents = [
			{
				title: "Tech Talk: AI & Machine Learning",
				image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=400&auto=format&fit=crop",
				status: "Registered"
			},
			{
				title: "Cultural Night: Dance & Music",
				image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=400&auto=format&fit=crop",
				status: "Attended"
			},
			{
				title: "Hackathon 2025",
				image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=400&auto=format&fit=crop",
				status: "Registered"
			}
		];

		setProfile(dummyProfile);
		setClubs(dummyClubs);
		setEvents(dummyEvents);
		setEditForm(dummyProfile);
		setIsLoading(false);
	}, []);

	// Handle back button navigation
	const handleBack = () => {
		console.log("Navigating back to dashboard"); // Debug: Log navigation
		navigate("/StudentDashboard");
	};

	// Handle edit profile form submission
	const handleEditSubmit = async (e) => {
		e.preventDefault();
		try {
			const token = localStorage.getItem("token");
			if (!token) {
				console.log("No token found, redirecting to login"); // Debug: Log redirect
				navigate("/"); // Redirect to login if no token
				return;
			}

			// Backend: Update user profile
			// Endpoint: PUT /api/profile
			// Headers: Authorization: Bearer ${token}
			// Body: { name, email, department }
			// Expected response: { success: true, message: "Profile updated", name, email, department }
			const response = await fetch(`${process.env.REACT_APP_API_URL}/api/profile`, {
				method: "PUT",
				headers: {
					Authorization: `Bearer ${token}`,
					"Content-Type": "application/json",
				},
				body: JSON.stringify(editForm),
			});
			const data = await response.json();

			if (response.ok) {
				console.log("Profile updated:", data); // Debug: Log success
				setProfile(data); // Update profile state
				localStorage.setItem("studentName", data.name); // Update localStorage for consistency
				setIsEditing(false); // Close edit modal
				alert("Profile updated successfully!"); // Temporary feedback
			} else {
				console.error("Failed to update profile:", data.message);
				alert(`Error: ${data.message || "Failed to update profile"}`);
			}
		} catch (err) {
			console.error("Error updating profile:", err);
			alert(`Network error: ${err.message}`);
		}
	};

	const styles = {
		container: {
			padding: "30px",
			flex: 1,
			maxWidth: "1200px",
			margin: "0 auto",
			fontFamily: "Arial, sans-serif",
		},
		header: {
			display: "flex",
			alignItems: "center",
			gap: "16px",
			marginBottom: "30px",
		},
		backButton: {
			padding: "8px 16px",
			borderRadius: "8px",
			border: "none",
			background: "#4cafef",
			color: "#fff",
			fontWeight: "600",
			cursor: "pointer",
			transition: "background 0.2s ease",
		},
		title: {
			fontSize: "30px",
			fontWeight: "700",
			margin: 0,
			color: "#333",
		},
		profileSection: {
			display: "flex",
			justifyContent: "space-between",
			alignItems: "center",
			backgroundColor: "white",
			padding: "20px",
			borderRadius: "12px",
			boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
			marginBottom: "30px",
		},
		profileInfo: {
			display: "flex",
			alignItems: "center",
			gap: "24px",
		},
		avatar: {
			width: "100px",
			height: "100px",
			borderRadius: "50%",
			objectFit: "cover",
			border: "2px solid #f0f0f0",
		},
		userInfo: {
			display: "flex",
			flexDirection: "column",
			gap: "8px",
		},
		name: {
			fontSize: "24px",
			fontWeight: "600",
			margin: 0,
			color: "#333",
		},
		email: {
			fontSize: "16px",
			color: "#555",
			margin: 0,
		},
		department: {
			fontSize: "16px",
			color: "#555",
			margin: 0,
		},
		editButton: {
			padding: "10px 20px",
			borderRadius: "8px",
			border: "none",
			background: "#4cafef",
			color: "#fff",
			fontWeight: "600",
			cursor: "pointer",
			transition: "background 0.2s ease",
		},
		sectionTitle: {
			fontSize: "20px",
			fontWeight: "600",
			marginBottom: "24px",
			marginTop: "32px",
			color: "#333",
		},
		clubList: {
			display: "grid",
			gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
			gap: "20px",
			marginBottom: "48px",
		},
		clubCard: {
			padding: "20px",
			borderRadius: "12px",
			backgroundColor: "white",
			boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
			transition: "transform 0.2s ease, box-shadow 0.2s ease",
		},
		clubImage: {
			width: "100%",
			height: "100px",
			borderRadius: "8px",
			objectFit: "cover",
			marginBottom: "12px",
			border: "1px solid #eee",
		},
		clubName: {
			fontSize: "16px",
			fontWeight: "600",
			margin: "0 0 8px 0",
			color: "#333",
		},
		clubStatus: {
			fontSize: "14px",
			color: "#16a34a",
			marginBottom: "8px",
		},
		clubDate: {
			fontSize: "14px",
			color: "#777",
		},
		eventList: {
			display: "grid",
			gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
			gap: "20px",
		},
		eventCard: {
			display: "flex",
			gap: "20px",
			padding: "20px",
			borderRadius: "12px",
			backgroundColor: "white",
			boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
			alignItems: "center",
			transition: "transform 0.2s ease, box-shadow 0.2s ease",
		},
		eventImage: {
			width: "100px",
			height: "100px",
			borderRadius: "8px",
			objectFit: "cover",
			border: "1px solid #eee",
		},
		eventInfo: {
			display: "flex",
			flexDirection: "column",
			justifyContent: "center",
			flex: 1,
		},
		eventName: {
			fontSize: "16px",
			fontWeight: "600",
			margin: "0 0 8px 0",
			color: "#333",
		},
		eventStatus: {
			fontSize: "14px",
			color: "#16a34a",
		},
		modalOverlay: {
			position: "fixed",
			top: 0,
			left: 0,
			width: "100vw",
			height: "100vh",
			backgroundColor: "rgba(0,0,0,0.7)",
			display: "flex",
			justifyContent: "center",
			alignItems: "center",
			zIndex: 1000,
		},
		modalContent: {
			background: "#fff",
			borderRadius: "12px",
			padding: "25px",
			width: "90%",
			maxWidth: "500px",
			maxHeight: "85vh",
			overflowY: "auto",
			boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
		},
		modalTitle: {
			fontSize: "22px",
			fontWeight: "600",
			margin: "0 0 20px 0",
			color: "#333",
		},
		modalForm: {
			display: "flex",
			flexDirection: "column",
			gap: "16px",
		},
		modalInput: {
			padding: "10px",
			borderRadius: "8px",
			border: "1px solid #ccc",
			fontSize: "16px",
		},
		modalButton: {
			padding: "10px 20px",
			borderRadius: "8px",
			border: "none",
			background: "#4cafef",
			color: "#fff",
			fontWeight: "600",
			cursor: "pointer",
			transition: "background 0.2s ease",
		},
		closeBtn: {
			float: "right",
			cursor: "pointer",
			fontWeight: "bold",
			fontSize: "20px",
			color: "#333",
		},
		error: {
			color: "#d32f2f",
			fontSize: "14px",
			textAlign: "center",
			margin: "20px 0",
		},
		loading: {
			fontSize: "16px",
			textAlign: "center",
			color: "#666",
			margin: "20px 0",
		},
	};

	return (
		<div style={styles.container}>
			<div style={styles.header}>
				<button
					style={styles.backButton}
					onClick={handleBack}
					aria-label="Back to dashboard"
				>
					←
				</button>
				<h1 style={styles.title}>Profile</h1>
			</div>

			{/* Loading and Error States */}
			{isLoading && <div style={styles.loading}>Loading profile...</div>}
			{error && <div style={styles.error}>{error}</div>}

			{!isLoading && !error && (
				<>
					<div style={styles.profileSection}>
						<div style={styles.profileInfo}>
							<img
								src={profile.avatar || "/src/assets/fallback-image.jpg"}
								alt="Profile"
								style={styles.avatar}
								onError={(e) => (e.target.src = "/src/assets/fallback-image.jpg")} // Backend: Provide a fallback image
							/>
							<div style={styles.userInfo}>
								<h2 style={styles.name}>{profile.name}</h2>
								<p style={styles.email}>{profile.email}</p>
								<p style={styles.department}>{profile.department}</p>
							</div>
						</div>
						<button
							style={styles.editButton}
							onClick={() => setIsEditing(true)}
							aria-label="Edit profile"
						>
							Edit Profile
						</button>
					</div>

					<section>
						<h3 style={styles.sectionTitle}>Club Memberships</h3>
 					<div style={styles.clubList} className="rs-3">
							{clubs.length === 0 ? (
								<p style={styles.email}>No club memberships yet.</p>
							) : (
								clubs.map((club, index) => (
									<div
										style={styles.clubCard}
										key={index}
										role="button"
										tabIndex={0}
										onKeyDown={(e) => e.key === "Enter" && navigate(`/clubs`)}
										onClick={() => navigate(`/clubs`)}
										aria-label={`View ${club.name} details`}
									>
										<img
											src={club.image || "/src/assets/fallback-image.jpg"}
											alt={club.name}
											style={styles.clubImage}
											onError={(e) => (e.target.src = "/src/assets/fallback-image.jpg")} // Backend: Provide a fallback image
										/>
										<div style={styles.clubStatus}>{club.status}</div>
										<div style={styles.clubName}>{club.name}</div>
										<div style={styles.clubDate}>{club.joinDate}</div>
									</div>
								))
							)}
						</div>
					</section>

					<section>
						<h3 style={styles.sectionTitle}>Event Participation</h3>
 						<div style={styles.eventList} className="rs-2">
							{events.length === 0 ? (
								<p style={styles.email}>No event participation yet.</p>
							) : (
								events.map((event, index) => (
									<div
										style={styles.eventCard}
										key={index}
										role="button"
										tabIndex={0}
										onKeyDown={(e) => e.key === "Enter" && navigate(`/events`)}
										onClick={() => navigate(`/events`)}
										aria-label={`View ${event.title} details`}
									>
										<img
											src={event.image || "/src/assets/fallback-image.jpg"}
											alt={event.title}
											style={styles.eventImage}
											onError={(e) => (e.target.src = "/src/assets/fallback-image.jpg")} // Backend: Provide a fallback image
										/>
										<div style={styles.eventInfo}>
											<div style={styles.eventName}>{event.title}</div>
											<div style={styles.eventStatus}>{event.status}</div>
										</div>
									</div>
								))
							)}
						</div>
					</section>
				</>
			)}

			{/* Edit Profile Modal */}
			{isEditing && (
				<div style={styles.modalOverlay} onClick={() => setIsEditing(false)}>
					<div
						style={styles.modalContent}
						onClick={(e) => e.stopPropagation()} // Prevent closing on inner click
					>
						<span
							style={styles.closeBtn}
							onClick={() => setIsEditing(false)}
							role="button"
							tabIndex={0}
							onKeyDown={(e) => e.key === "Enter" && setIsEditing(false)}
							aria-label="Close modal"
						>
							✖
						</span>
						<h2 style={styles.modalTitle}>Edit Profile</h2>
						<form style={styles.modalForm} onSubmit={handleEditSubmit}>
							<input
								type="text"
								value={editForm.name}
								onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
								style={styles.modalInput}
								placeholder="Name"
								required
								aria-label="Name"
							/>
							<input
								type="email"
								value={editForm.email}
								onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
								style={styles.modalInput}
								placeholder="Email"
								required
								aria-label="Email"
							/>
							<input
								type="text"
								value={editForm.department}
								onChange={(e) => setEditForm({ ...editForm, department: e.target.value })}
								style={styles.modalInput}
								placeholder="Department"
								required
								aria-label="Department"
							/>
							<button type="submit" style={styles.modalButton} aria-label="Save profile changes">
								Save Changes
							</button>
						</form>
					</div>
				</div>
			)}
		</div>
	);
}