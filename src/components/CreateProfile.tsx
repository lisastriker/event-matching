import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { User, Mail, Lock, Calendar, AlertCircle } from 'lucide-react';
import { useApp } from './AppContext';
import { toast } from 'sonner@2.0.3';

const allergyOptions = ['Peanuts', 'Shellfish', 'Dairy', 'Gluten', 'Eggs', 'Soy', 'None'];

export function CreateProfile() {
  const [name, setName] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [allergies, setAllergies] = useState<string[]>([]);
  const navigate = useNavigate();
  const { addUser } = useApp();

  const handleAllergyChange = (allergy: string, checked: boolean) => {
    if (allergy === 'None') {
      setAllergies(checked ? ['None'] : []);
    } else {
      setAllergies((prev) => {
        const filtered = prev.filter((a) => a !== 'None');
        return checked ? [...filtered, allergy] : filtered.filter((a) => a !== allergy);
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !dateOfBirth || !email || !password) {
      toast.error('Please fill in all required fields');
      return;
    }

    const newUser = {
      id: 'user-' + Date.now(),
      name,
      email,
      dateOfBirth,
      foodAllergies: allergies,
    };

    addUser(newUser);
    toast.success('Profile created successfully! Please login.');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <User size={28} className="text-white" />
            </div>
            <h1 className="text-blue-600 mb-2">Create Your Profile</h1>
            <p className="text-gray-600">Tell us a bit about you so we can match you with the right activities</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="flex items-center gap-2">
                <User size={18} className="text-blue-600" />
                Full Name
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-12"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="dob" className="flex items-center gap-2">
                <Calendar size={18} className="text-blue-600" />
                Date of Birth
              </Label>
              <Input
                id="dob"
                type="date"
                value={dateOfBirth}
                onChange={(e) => setDateOfBirth(e.target.value)}
                className="h-12"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email-create" className="flex items-center gap-2">
                <Mail size={18} className="text-blue-600" />
                Email
              </Label>
              <Input
                id="email-create"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password-create" className="flex items-center gap-2">
                <Lock size={18} className="text-blue-600" />
                Password
              </Label>
              <Input
                id="password-create"
                type="password"
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-12"
              />
            </div>

            <div className="space-y-3">
              <Label className="flex items-center gap-2">
                <AlertCircle size={18} className="text-blue-600" />
                Food Allergies (Select all that apply)
              </Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {allergyOptions.map((allergy) => (
                  <div key={allergy} className="flex items-center space-x-2">
                    <Checkbox
                      id={allergy}
                      checked={allergies.includes(allergy)}
                      onCheckedChange={(checked) =>
                        handleAllergyChange(allergy, checked as boolean)
                      }
                    />
                    <label
                      htmlFor={allergy}
                      className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                    >
                      {allergy}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-12 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600"
            >
              Create Profile
            </Button>

            <div className="text-center">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="text-sm text-blue-600 hover:underline"
              >
                Already have an account? Login
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
