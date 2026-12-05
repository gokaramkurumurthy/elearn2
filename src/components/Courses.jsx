import courses from "../data";
import CourseCard from "./CourseCard";

function Courses() {
  return (
    <section id="courses">
      <h2>Popular Courses</h2>

      <div className="course-container">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </section>
  );
}

export default Courses;