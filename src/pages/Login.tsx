
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Hospital, Fingerprint } from "lucide-react";
import { toast } from "sonner";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const success = await login(email, password);
      if (success) {
        navigate("/dashboard");
      }
    } catch (error) {
      console.error("Login error:", error);
      toast.error("An unexpected error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-medical-primary to-medical-dark flex flex-col justify-center items-center p-4 md:p-8">
      <div className="w-full max-w-md bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="p-8">
          <div className="flex flex-col items-center space-y-2 mb-8">
            <div className="flex items-center text-medical-primary">
              <Hospital className="h-8 w-8" />
              <Fingerprint className="h-8 w-8" />
            </div>
            <h1 className="text-2xl font-bold text-center text-gray-800">MediAssist</h1>
            <p className="text-sm text-gray-600 text-center">Emergency Healthcare System</p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <Label htmlFor="password">Password</Label>
                <a href="#" className="text-xs text-medical-primary hover:underline">
                  Forgot password?
                </a>
              </div>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <Button
              className="w-full bg-medical-primary hover:bg-medical-dark"
              type="submit"
              disabled={isLoading}
            >
              {isLoading ? "Logging in..." : "Log in"}
            </Button>
            
            <div className="mt-4">
              <div className="text-sm text-gray-600 text-center">
                <p>Demo accounts:</p>
                <p className="mt-1 font-semibold">admin@mediassist.com / admin123</p>
                <p className="font-semibold">doctor@mediassist.com / doctor123</p>
                <p className="font-semibold">nurse@mediassist.com / nurse123</p>
              </div>
            </div>
          </form>
        </div>
      </div>
      
      <div className="mt-8 text-white text-sm text-center">
        <p>© 2025 MediAssist. All rights reserved.</p>
      </div>
    </div>
  );
};

export default Login;
