import { RouterProvider } from "react-router-dom";
import router from "./Routes";
import { LanguageProvider } from "./Pages/Website/Context/LanguageContext";

function App() {
  return (
    <LanguageProvider>
      <RouterProvider router={router} />
    </LanguageProvider>
  );
}

export default App;
