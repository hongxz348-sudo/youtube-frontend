import { BrowserRouter } from "react-router-dom";
import { Toaster } from "@/components/ui/toast";
import AppRoutes from "./routes/AppRoutes";


export default function App() {
  return (
    <>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>

      <Toaster />
    </>
  );
}
