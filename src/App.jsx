function App() {
    const [students, setStudents] = React.useState([]);
    const [editingStudent, setEditingStudent] = React.useState(null);

    // Add new student
    const addStudent = (student) => {
        setStudents([...students, {
            ...student,
            id: Date.now()
        }]);
    };

    // Delete student
    const deleteStudent = (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this student?"
        );

        if (confirmDelete) {
            setStudents(students.filter(student => student.id !== id));
        }
    };

    // Edit student
    const editStudent = (student) => {
        setEditingStudent(student);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    // Update student
    const updateStudent = (updatedStudent) => {
        setStudents(students.map(student =>
            student.id === updatedStudent.id
                ? updatedStudent
                : student
        ));

        setEditingStudent(null);
    };

    // Cancel editing
    const cancelEdit = () => {
        setEditingStudent(null);
    };

    return (
        <div>
            <Navbar />

            <div className="container">

                <div className="heading">
                    <h1>Student Management Dashboard</h1>
                    <p>Manage student registrations and academic records.</p>
                </div>

                {/* Dashboard Statistics */}

                <div className="stats">

                    <div className="stat-card">
                        <h3>Total Students</h3>
                        <h2>{students.length}</h2>
                    </div>

                    <div className="stat-card">
                        <h3>Registered Courses</h3>
                        <h2>
                            {new Set(students.map(s => s.course)).size}
                        </h2>
                    </div>

                    <div className="stat-card">
                        <h3>Academic Records</h3>
                        <h2>{students.length}</h2>
                    </div>

                </div>

                {/* Registration Form */}

                <StudentForm
                    onAddStudent={addStudent}
                    editingStudent={editingStudent}
                    onUpdateStudent={updateStudent}
                    onCancelEdit={cancelEdit}
                />

                {/* Student List */}

                <StudentList
                    students={students}
                    onEdit={editStudent}
                    onDelete={deleteStudent}
                />

            </div>
        </div>
    );
}
