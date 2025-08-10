import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router";

const Routes = () => {
  return (
    <BrowserRouter>
      <RouterRoutes>
        <Route path="/" element={<div>Home</div>} />
        <Route path="/about" element={<div>About</div>} />
        <Route path="/contact" element={<div>Contact</div>} />
      </RouterRoutes>
    </BrowserRouter>
  );
};

export default Routes;
