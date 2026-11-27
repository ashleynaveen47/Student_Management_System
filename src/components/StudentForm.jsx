function StudentForm({ onAddStudent, editingStudent, onUpdateStudent, onCancelEdit }) {

    const [formData, setFormData] = React.useState({
        name: "",
        rollNumber: "",
        email: "",
        phone: "",
        department: "",
        course: ""
    });

    React.useEffect(() => {
        if (editingStudent) {
            setFormData(editingStudent);
        } else {
            setFormData({
                name: "",
                rollNumber: "",
                email: "",
                phone: "",
                department: "",
                course: ""
            });
        }
    }, [editingStudent]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (
            !formData.name.trim() ||
            !formData.rollNumber.trim() ||
            !formData.email.trim() ||
            !formData.phone.trim() ||
            !formData.department ||
            !formData.course
        ) {
            alert("Please fill in all fields!");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            alert("Please enter a valid email address!");
            return;
        }

        if (!/^[0-9]{10}$/.test(formData.phone)) {
            alert("Phone number must contain exactly 10 digits!");
            return;
        }

        if (editingStudent) {
            onUpdateStudent(formData);
            alert("Student details updated successfully!");
        } else {
            onAddStudent(formData);
            alert("Student registered successfully!");
        }

        setFormData({
            name: "",
            rollNumber: "",
            email: "",
            phone: "",
            department: "",
            course: ""
        });
    };

    return (
        <div className="form-section">

            <h2 className="section-title">
                {editingStudent ? "✏️ Edit Student" : "➕ Student Registration"}
            </h2>

            <form onSubmit={handleSubmit}>

                <div className="form-grid">

                    <div className="input-group">
                        <label>Student Name</label>
                        <input
                            type="text"
                            name="name"
                            placeholder="Enter student name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>Roll Number</label>
                        <input
                            type="text"
                            name="rollNumber"
                            placeholder="Enter roll number"
                            value={formData.rollNumber}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="Enter email address"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>Phone Number</label>
                        <input
                            type="tel"
                            name="phone"
                            placeholder="10-digit phone number"
                            value={formData.phone}
                            onChange={handleChange}
                            maxLength="10"
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>Department</label>
                        <select
                            name="department"
                            value={formData.department}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select Department</option>
                            <option value="CSE">Computer Science</option>
                            <option value="IT">Information Technology</option>
                            <option value="ECE">Electronics</option>
                            <option value="EEE">Electrical Engineering</option>
                            <option value="MECH">Mechanical Engineering</option>
                        </select>
                    </div>

                    <div className="input-group">
                        <label>Course</label>
                        <select
                            name="course"
                            value={formData.course}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select Course</option>
                            <option value="B.E CSE">B.E CSE</option>
                            <option value="B.Tech IT">B.Tech IT</option>
                            <option value="B.E ECE">B.E ECE</option>
                            <option value="B.E EEE">B.E EEE</option>
                            <option value="B.E Mechanical">B.E Mechanical</option>
                        </select>
                    </div>

                </div>

                <button type="submit" className="primary-btn">
                    {editingStudent ? "Update Student" : "Register Student"}
                </button>

                {editingStudent && (
                    <button
                        type="button"
                        className="delete-btn"
                        onClick={onCancelEdit}
                        style={{ marginLeft: "10px" }}
                    >
                        Cancel
                    </button>
                )}

            </form>

        </div>
    );
}
