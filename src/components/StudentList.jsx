function StudentList({ students, onEdit, onDelete }) {

    const [search, setSearch] = React.useState("");

    const filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(search.toLowerCase()) ||
        student.rollNumber.toLowerCase().includes(search.toLowerCase()) ||
        student.department.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="list-section">

            <h2 className="section-title">
                Registered Students
            </h2>

            <input
                type="text"
                className="search-box"
                placeholder="🔍 Search by name, roll number or department..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <div className="table-wrapper">

                <table>

                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Roll Number</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Department</th>
                            <th>Course</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {filteredStudents.length > 0 ? (

                            filteredStudents.map(student => (

                                <StudentCard
                                    key={student.id}
                                    student={student}
                                    onEdit={onEdit}
                                    onDelete={onDelete}
                                />

                            ))

                        ) : (

                            <tr>
                                <td colSpan="7" className="empty-message">
                                    No students found.
                                </td>
                            </tr>

                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );
}
