import { BrowserRouter, Routes, Route } from "react-router-dom";

/* ---------- PÚBLICAS ---------- */
import Login from "./pages/Login";
import Register from "./pages/Register";

/* ---------- DASHBOARD ---------- */
import Dashboard from "./pages/Dashboard";

/* ---------- ESTUDIANTE ---------- */
import StudentCourses from "./pages/StudentCourses";
import StudentCourseView from "./pages/StudentCourseView";
import StudentGrades from "./pages/StudentGrades";
import StudentLibrary from "./pages/StudentLibrary";
import StudentCases from "./pages/StudentCases";
import StudentCaseDetail from "./pages/StudentCaseDetail";
import StudentCaseQuiz from "./pages/StudentCaseQuiz";
import StudentEvaluations from "./pages/StudentEvaluations";
import StudentExam from "./pages/StudentExam";
import StudentScenarioExam from "./pages/StudentScenarioExam";
import StudentProgress from "./pages/StudentProgress";
import StudentSatisfaction from "./pages/StudentSatisfaction";
import StudentSUS from "./pages/StudentSUS";
import StudentFeedback from "./pages/StudentFeedback";

/* ---------- DOCENTE ---------- */
import TeacherCourses from "./pages/TeacherCourses";
import TeacherCreateCourse from "./pages/TeacherCreateCourse";
import TeacherEditCourse from "./pages/TeacherEditCourse";
import UploadMaterials from "./pages/UploadMaterials";

/* FEEDBACK DOCENTE */
import TeacherFeedback from "./pages/TeacherFeedback";
import TeacherFeedbackWrite from "./pages/TeacherFeedbackWrite";

/* MÉTRICAS DOCENTE */
import TeacherSatisfactionResults from "./pages/TeacherSatisfactionResults";
import TeacherSUSResults from "./pages/TeacherSUSResults";

/* CASOS CLÍNICOS DOCENTE */
import TeacherCases from "./pages/TeacherCases";
import TeacherCreateCase from "./pages/TeacherCreateCase";
import TeacherEditCase from "./pages/TeacherEditCase";
import TeacherCaseQuestions from "./pages/TeacherCaseQuestions";

/* EVALUACIONES DOCENTE */
import TeacherEvaluations from "./pages/TeacherEvaluations";
import TeacherCreateEvaluation from "./pages/TeacherCreateEvaluation";
import TeacherEditEvaluation from "./pages/TeacherEditEvaluation";
import TeacherQuestions from "./pages/TeacherQuestions";

/* BIBLIOTECA DOCENTE */
import TeacherLibrary from "./pages/TeacherLibrary";
import TeacherUploadLibrary from "./pages/TeacherUploadLibrary";

/* PROTECCIÓN */
import ProtectRoute from "./utils/ProtectRoute";


export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>

        {/* LOGIN - REGISTRO */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* DASHBOARD */}
        <Route path="/dashboard" element={<ProtectRoute><Dashboard /></ProtectRoute>} />

        {/* ==================== ESTUDIANTE ==================== */}

        <Route path="/student/courses" element={<ProtectRoute><StudentCourses /></ProtectRoute>} />
        <Route path="/student/course/:id" element={<ProtectRoute><StudentCourseView /></ProtectRoute>} />
        <Route path="/student/grades" element={<ProtectRoute><StudentGrades /></ProtectRoute>} />
        <Route path="/student/library" element={<ProtectRoute><StudentLibrary /></ProtectRoute>} />
        <Route path="/student/cases" element={<ProtectRoute><StudentCases /></ProtectRoute>} />
        <Route path="/student/case/:id" element={<ProtectRoute><StudentCaseDetail /></ProtectRoute>} />
        <Route path="/student/case/:id/quiz" element={<ProtectRoute><StudentCaseQuiz /></ProtectRoute>} />
        <Route path="/student/evaluations" element={<ProtectRoute><StudentEvaluations /></ProtectRoute>} />
        <Route path="/student/exam/:id" element={<ProtectRoute><StudentExam /></ProtectRoute>} />
        <Route path="/student/exam-scenario/:id" element={<ProtectRoute><StudentScenarioExam /></ProtectRoute>} />
        <Route path="/student/progress" element={<ProtectRoute><StudentProgress /></ProtectRoute>} />
        <Route path="/student/satisfaction" element={<ProtectRoute><StudentSatisfaction /></ProtectRoute>} />
        <Route path="/student/sus" element={<ProtectRoute><StudentSUS /></ProtectRoute>} />
        <Route path="/student/feedback" element={<ProtectRoute><StudentFeedback /></ProtectRoute>} />

        {/* ==================== DOCENTE ==================== */}

        {/* Cursos */}
        <Route path="/teacher/courses" element={<ProtectRoute><TeacherCourses /></ProtectRoute>} />
        <Route path="/teacher/create" element={<ProtectRoute><TeacherCreateCourse /></ProtectRoute>} />
        <Route path="/teacher/edit/:id" element={<ProtectRoute><TeacherEditCourse /></ProtectRoute>} />
        <Route path="/teacher/upload/:id" element={<ProtectRoute><UploadMaterials /></ProtectRoute>} />

        {/* Feedback */}
        <Route path="/teacher/feedback" element={<ProtectRoute><TeacherFeedback /></ProtectRoute>} />
        <Route path="/teacher/feedback/:id" element={<ProtectRoute><TeacherFeedback /></ProtectRoute>} />
        <Route path="/teacher/feedback/write/:id" element={<ProtectRoute><TeacherFeedbackWrite /></ProtectRoute>} />

        {/* Métricas */}
        <Route path="/teacher/satisfaction" element={<ProtectRoute><TeacherSatisfactionResults /></ProtectRoute>} />
        <Route path="/teacher/sus" element={<ProtectRoute><TeacherSUSResults /></ProtectRoute>} />

        {/* Casos clínicos */}
        <Route path="/teacher/cases" element={<ProtectRoute><TeacherCases /></ProtectRoute>} />
        <Route path="/teacher/cases/create" element={<ProtectRoute><TeacherCreateCase /></ProtectRoute>} />
        <Route path="/teacher/cases/edit/:id" element={<ProtectRoute><TeacherEditCase /></ProtectRoute>} />
        <Route path="/teacher/cases/questions/:id" element={<ProtectRoute><TeacherCaseQuestions /></ProtectRoute>} />

        {/* Evaluaciones */}
        <Route path="/teacher/evaluations" element={<ProtectRoute><TeacherEvaluations /></ProtectRoute>} />
        <Route path="/teacher/evaluations/create" element={<ProtectRoute><TeacherCreateEvaluation /></ProtectRoute>} />
        <Route path="/teacher/evaluations/edit/:id" element={<ProtectRoute><TeacherEditEvaluation /></ProtectRoute>} />
        <Route path="/teacher/evaluations/questions/:id" element={<ProtectRoute><TeacherQuestions /></ProtectRoute>} />

        {/* Biblioteca */}
        <Route path="/teacher/library" element={<ProtectRoute><TeacherLibrary /></ProtectRoute>} />
        <Route path="/teacher/library/upload" element={<ProtectRoute><TeacherUploadLibrary /></ProtectRoute>} />

      </Routes>
    </BrowserRouter>
  );
}
