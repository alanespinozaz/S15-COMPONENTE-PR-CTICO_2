/* ===========================================================
    GESTIÓN DE CURSOS (localStorage)
=========================================================== */

/* Obtener cursos */
export const getCourses = () => {
  return JSON.parse(localStorage.getItem("courses")) || [];
};

/* Guardar cursos */
export const saveCourses = (list) => {
  localStorage.setItem("courses", JSON.stringify(list));
};

/* Agregar curso */
export const addCourse = (course) => {
  const list = getCourses();
  list.push(course);
  saveCourses(list);
};

/* Obtener curso por ID */
export const getCourseById = (id) => {
  const list = getCourses();
  return list.find((c) => c.id == id);
};

/* Actualizar curso */
export const updateCourse = (id, data) => {
  const list = getCourses();
  const index = list.findIndex((c) => c.id == id);

  if (index !== -1) {
    list[index] = { ...list[index], ...data };
    saveCourses(list);
  }
};

/* Eliminar curso */
export const deleteCourse = (id) => {
  const list = getCourses().filter((c) => c.id != id);
  saveCourses(list);
};

/* ===========================================================
    EXPORTACIÓN COMPATIBLE CON TUS IMPORTS
=========================================================== */

/* Export requerido por TeacherCreateEvaluation, TeacherEditEvaluation, etc. */
export const courses = getCourses();
