import { useState, useEffect, FormEvent } from "react";
import { Car, Lock, Save, LayoutDashboard, ChevronLeft } from "lucide-react";

export default function AdminDashboard() {
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [availability, setAvailability] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });

  const fetchAvailability = async () => {
    try {
      const res = await fetch("/api/availability");
      const data = await res.json();
      // data map usually holds pure string values from redis if they were stringified, but we'll parse it
      const parsedData: Record<string, boolean> = {};
      Object.keys(data).forEach(key => {
        parsedData[key] = data[key] === "true" || data[key] === true;
      });
      setAvailability(parsedData);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchAvailability();
    }
  }, [isAuthenticated]);

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (password) {
      setIsAuthenticated(true);
    }
  };

  const toggleAvailability = (carName: string) => {
    setAvailability((prev) => {
      // If it doesn't exist, assume standard is true (available). Toggling it makes it false (booked).
      const currentStatus = prev[carName] ?? true; 
      return { ...prev, [carName]: !currentStatus };
    });
  };

  const handleSave = async () => {
    setLoading(true);
    setMessage({ text: "", type: "" });
    try {
      const res = await fetch("/api/availability", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password, updates: availability }),
      });
      
      const result = await res.json();
      if (!res.ok) {
        throw new Error(result.error || "Failed to update");
        if (res.status === 401) {
             setIsAuthenticated(false); // Wrong password
        }
      }
      setMessage({ text: "Availability successfully updated!", type: "success" });
    } catch (err: any) {
      setMessage({ text: err.message, type: "error" });
      if (err.message.includes('Unauthorized') || err.message.includes('Invalid Password')) {
          setIsAuthenticated(false);
      }
    } finally {
      setLoading(false);
      setTimeout(() => setMessage({ text: "", type: "" }), 3000);
    }
  };

  // Hardcoded fleet list to build the admin panels
  const fleetNames = [
    "Toyota Vios", "Toyota Wigo", "Toyota Avanza", "Mitsubishi Xpander",
    "Toyota Rush", "Toyota Hi-Ace Grandia", "Toyota Fortuner", 
    "Mitsubishi Montero", "Suzuki Ertiga", "Nissan Navara"
  ];

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-brand-light flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-md">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-brand-primary/10 text-brand-primary rounded-full flex items-center justify-center">
              <Lock size={32} />
            </div>
          </div>
          <h1 className="text-2xl font-display font-bold text-center mb-6">Admin Login</h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-sm font-bold text-brand-secondary">Password</label>
              <input 
                type="password" 
                className="w-full mt-1 px-4 py-3 bg-brand-light border border-gray-100 rounded-xl focus:outline-none focus:border-brand-primary"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="w-full bg-brand-secondary hover:bg-brand-primary text-white py-3 rounded-xl font-bold transition-colors">
              Access Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-light">
      <nav className="bg-white shadow-sm border-b border-gray-100 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <a href="/" className="text-brand-gray hover:text-brand-primary"><ChevronLeft size={24} /></a>
          <LayoutDashboard size={24} className="text-brand-primary" />
          <span className="font-display font-bold text-xl">Fleet Availability</span>
        </div>
        <button 
          onClick={handleSave}
          disabled={loading}
          className="bg-brand-primary hover:bg-brand-primary/90 text-white px-6 py-2.5 rounded-full font-bold flex items-center gap-2 transition-all disabled:opacity-50"
        >
          {loading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Save size={18} />}
          Save Changes
        </button>
      </nav>

      <div className="max-w-4xl mx-auto p-6 mt-8">
        {message.text && (
          <div className={`mb-6 p-4 rounded-xl text-sm font-bold text-center ${message.type === 'error' ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
            {message.text}
          </div>
        )}

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          {fleetNames.map((car, index) => {
            const isAvailable = availability[car] ?? true;
            return (
              <div key={car} className={`flex items-center justify-between p-6 ${index !== fleetNames.length - 1 ? 'border-b border-gray-100' : ''}`}>
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl ${isAvailable ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                    <Car size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{car}</h3>
                    <p className={`text-sm font-medium ${isAvailable ? 'text-green-600' : 'text-red-600'}`}>
                      {isAvailable ? "Available" : "Booked"}
                    </p>
                  </div>
                </div>
                
                <button
                  onClick={() => toggleAvailability(car)}
                  className={`relative inline-flex h-8 w-16 items-center rounded-full transition-colors ${isAvailable ? 'bg-green-500' : 'bg-gray-200'}`}
                >
                  <span className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${isAvailable ? 'translate-x-9' : 'translate-x-1'}`} />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
