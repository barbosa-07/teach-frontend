import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router";
import Counter from "./counter/Counter";
import Home from "./home";
import Layout from "./layout";
import { Login, Register } from "./auth";
import Workflows from "./workflows";
import EditWorkflow from "./workflows/edit";
import LessonPage from "./lessons";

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
          <Route path="workflow" element={<Workflows />} />
          <Route path="workflow/new" element={<EditWorkflow />} />
          <Route path="workflow/:id" element={<EditWorkflow />} />
          <Route path="lesson" element={<LessonPage />} />
        </Route>
      </RouterRoutes>
    </BrowserRouter>
  );
};

export default Routes;
