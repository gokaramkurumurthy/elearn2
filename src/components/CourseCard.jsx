function CourseCard({ course }) {
  return (
    <div className="card">
      <img src={course.image} alt={course.title} />

      <h3>{course.title}</h3>
      <p>Instructor: {course.instructor}</p>
      <h3>₹{course.price}</h3>

      <button onClick={() => alert("Enrolled Successfully!")}>
        Enroll Now
      </button>
    </div>
  );
}

export default CourseCard;