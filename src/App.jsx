import { Toaster } from "@/components/ui/toast";
import AppRoutes from "./routes/AppRoutes";
import PersistentPlayer from "@/components/layout/PersistentPlayer";


export default function App() {
  return (
    <>
      <AppRoutes />
      <PersistentPlayer />

      <Toaster />
    </>
  );  
}
