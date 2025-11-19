export default function CourseCard({ title, description, teacher, onClick }) {
  return (
    <div
      className="card cursor-pointer hover:shadow-xl transition"
      onClick={onClick}
    >
      <h3 className="text-lg font-semibold text-primary">{title}</h3>
      <p className="text-slate-600 mt-1">{description}</p>
      {teacher && (
        <p className="mt-2 text-sm text-slate-500">
          Docente: <strong>{teacher}</strong>
        </p>
      )}
    </div>
  );
}
