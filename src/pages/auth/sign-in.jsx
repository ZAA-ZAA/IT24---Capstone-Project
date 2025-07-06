import { useState } from "react";
import {
  Card,
  Input,
  Button,
  Typography,
  Alert,
} from "@material-tailwind/react";
import { useAuth } from "@/context/AuthContext";

export function SignIn() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Use local sample data instead of backend API
      const result = login(username, password);
      
      if (result.success) {
        // Login successful - navigation is handled in AuthContext
      } else {
        setError(result.message || "Invalid username or password");
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* Left side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white">
        <Card className="w-full max-w-md p-8 shadow-xl">
          <div className="text-center mb-8">
            <Typography variant="h3" className="font-bold text-gray-900 mb-2">
              Divine Life Memorial Park
            </Typography>
            <Typography variant="paragraph" color="blue-gray" className="text-lg font-normal">
              Cemetery Management System
            </Typography>
            {/* Sample login credentials for testing */}
            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <Typography variant="small" color="blue-gray" className="font-medium mb-2">
                Sample Login Credentials:
              </Typography>
              <Typography variant="small" color="blue-gray" className="text-xs">
                Admin: admin / 123<br/>
                Staff: staff / 123<br/>
                Cashier: cashier / 123<br/>
                Customer: customer / 123
              </Typography>
            </div>
        </div>
          <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
            {error && (
              <Alert color="red" variant="ghost">
                {error}
              </Alert>
            )}
            <div>
              <Typography variant="small" color="blue-gray" className="mb-2 font-medium">
                Username
            </Typography>
            <Input
              size="lg"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="!border-t-blue-gray-200 focus:!border-t-blue-500"
              labelProps={{
                className: "before:content-none after:content-none",
              }}
            />
            </div>
            <div>
              <Typography variant="small" color="blue-gray" className="mb-2 font-medium">
              Password
            </Typography>
            <Input
              type="password"
              size="lg"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="!border-t-blue-gray-200 focus:!border-t-blue-500"
              labelProps={{
                className: "before:content-none after:content-none",
              }}
            />
          </div>
            <Button 
              type="submit" 
              className="mt-4" 
              color="blue" 
              size="lg"
              fullWidth
              disabled={loading}
            >
              {loading ? "Signing In..." : "Sign In"}
            </Button>
          </form>
        </Card>
      </div>
      
      {/* Right side - Image */}
      <div className="hidden lg:block lg:w-1/2 bg-blue-gray-900">
        <div className="h-full w-full bg-cover bg-center" style={{ 
          backgroundImage: "url('/img/memorial-park.jpg')",
          position: "relative" 
        }}>
          <div className="absolute inset-0 bg-blue-gray-900/75">
            <div className="flex h-full items-center justify-center p-8">
              <Typography variant="lead" className="text-white text-center opacity-80">
                "A place of peace, remembrance, and eternal rest. Managing sacred spaces with dignity and respect."
              </Typography>
            </div>
          </div>
          </div>
      </div>
      </div>
  );
}

export default SignIn;
