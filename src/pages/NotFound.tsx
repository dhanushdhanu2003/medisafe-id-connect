
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Hospital } from "lucide-react";

const NotFound = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center max-w-md p-8 bg-white rounded-lg shadow-lg">
        <div className="flex justify-center mb-4">
          <div className="rounded-full p-4 bg-medical-light">
            <Hospital className="h-12 w-12 text-medical-primary" />
          </div>
        </div>
        <h1 className="text-4xl font-bold mb-4 text-medical-primary">404</h1>
        <p className="text-xl text-gray-600 mb-6">Oops! Page not found</p>
        <p className="text-gray-500 mb-8">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        <Button 
          onClick={() => navigate("/dashboard")} 
          className="bg-medical-primary hover:bg-medical-dark"
        >
          Return to Dashboard
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
