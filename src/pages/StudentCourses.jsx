import { getCourses } from "../data/courses";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import CourseCard from "../components/CourseCard";

export default function StudentCourses() {
  const navigate = useNavigate();
  const courses = getCourses();

  return (
    <>
      <Navbar />

      <div className="max-w-4xl mx-auto mt-8">
        <h2 className="text-2xl font-bold text-primary mb-6">Mis Cursos</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {courses.map((c) => (
            <CourseCard
              key={c.id}
              title={c.title}
              description={c.description}
              teacher={c.teacher}
              onClick={() => navigate(`/student/course/${c.id}`)}
            />
          ))}
        </div>
      </div>
    </>
  );
}
