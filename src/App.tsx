/**
 * Main Application Component
 * 
 * This is the root component of the Insurance Claims Management System.
 * It provides the main layout structure and renders the application routes.
 * 
 * @component
 * @returns {JSX.Element} The main application component
 */
import AppRoutes from "./routes";

function App() {
  return (
    <div>
      <main>
        <AppRoutes />
      </main>
    </div>
  );
}

export default App;
