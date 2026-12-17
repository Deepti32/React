function StudentCard({ student, deleteStudent }) {

  return (

    <div>

      <h3>{student.name}</h3>

      <p>{student.course}</p>

      <button
        onClick={() => deleteStudent(student.id)}
      >
        Delete
      </button>

    </div>

  );

}

export default StudentCard;