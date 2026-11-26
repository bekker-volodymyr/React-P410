import { RouterProvider } from "react-router";
import { router } from "./router";
import ThemeProvider from "./context/ThemeContext";

function App() {
  return (
    <ThemeProvider>
      {/* Toasters ... */}

      <RouterProvider router={router} />
    </ThemeProvider>
  );
}

export default App;
