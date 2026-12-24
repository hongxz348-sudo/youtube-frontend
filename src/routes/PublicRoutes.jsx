import { Route } from "react-router-dom";

import Home from "@/pages/Home";
import Watch from "@/pages/Watch";

export const publicRoutes = [
  <Route key="home" index element={<Home />} />,
  <Route key="watch" path="watch/:id" element={<Watch />} />,
];
