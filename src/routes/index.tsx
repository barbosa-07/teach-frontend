import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router";
import Counter from "../pages/counter/Counter";
import Home from "../pages/counter/home";
import Layout from "./layout";
import { Login, Register } from "../pages/auth";

// Placeholder components for Workflow and Lesson pages
const WorkflowPage = () => (
  <div className="p-6 max-w-7xl mx-auto">
    <div className="mb-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Workflow</h1>
      <p className="text-gray-600">
        Manage your teaching workflows and processes
      </p>
    </div>
    <div className="bg-white p-6 rounded-lg shadow-sm border">
      <p className="text-gray-600">
        Workflow management features coming soon...
      </p>
    </div>
  </div>
);

const LessonPage = () => (
  <div className="p-6 max-w-7xl mx-auto">
    <div className="mb-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Lessons</h1>
      <p className="text-gray-600">Create and manage your AI-powered lessons</p>
    </div>
    <div className="bg-white p-6 rounded-lg shadow-sm border">
      <p className="text-gray-600">Lesson creation tools coming soon...</p>
    </div>
  </div>
);

const Routes = () => {
  return (
    <BrowserRouter>
      <RouterRoutes>
        {/* Public routes outside app layout */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* App routes with sidebar layout */}
        <Route path="/app" element={<Layout />}>
          <Route index element={<Counter />} />
          <Route path="workflow" element={<WorkflowPage />} />
          <Route path="lesson" element={<LessonPage />} />
        </Route>
      </RouterRoutes>
    </BrowserRouter>
  );
};

export default Routes;
