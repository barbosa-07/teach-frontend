import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router";
import Counter from "../pages/counter/Counter";

const Routes = () => {
  return (
    <BrowserRouter>
      <RouterRoutes>
        <Route path="/" element={<div>Home</div>} />
        <Route path="/about" element={<div>About</div>} />
        <Route path="/contact" element={<div>Contact</div>} />
        <Route path="/counter" element={<Counter />} />
      </RouterRoutes>
    </BrowserRouter>
  );
};

export default Routes;
