import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { GoogleLogin } from '@react-oauth/google';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card } from '../components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { BarChart3, TrendingUp, Map, Database, Lock, Users, Shield, Mail, Phone } from 'lucide-react';
import { toast } from 'sonner';
import { handleGoogleAuthResponse, handleDemoGoogleAuth, storeUserData, storeAuthToken } from '../../utils/authUtils';

export default function Login() {
  const navigate = useNavigate();
  const [authMode, setAuthMode] = useState<'password' | 'otp'>('password');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [contact, setContact] = useState('');
  const [otpMethod, setOtpMethod] = useState<'phone' | 'email'>('phone');
  const [otp, setOtp] = useState('');
  const [sentOtp, setSentOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [forgotPasswordOpen, setForgotPasswordOpen] = useState(false);
  const [resetContact, setResetContact] = useState('');
  const [resetMethod, setResetMethod] = useState<'phone' | 'email'>('email');
  const [resetOtp, setResetOtp] = useState('');
  const [resetOtpSent, setResetOtpSent] = useState(false);
  const [resetOtpCode, setResetOtpCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSendingReset, setIsSendingReset] = useState(false);
  const [lastResetSent, setLastResetSent] = useState<number | null>(null);
  const [countdown, setCountdown] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (lastResetSent && countdown > 0) {
      interval = setInterval(() => {
        const remaining = Math.max(0, 60 - Math.floor((Date.now() - lastResetSent) / 1000));
        setCountdown(remaining);
        if (remaining === 0) {
          clearInterval(interval);
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [lastResetSent, countdown]);

  useEffect(() => {
    if (lastResetSent) {
      setCountdown(Math.max(0, 60 - Math.floor((Date.now() - lastResetSent) / 1000)));
    }
  }, [lastResetSent]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (authMode === 'password') {
      if (username.match(/^\S+@\S+\.\S+$/) || username.match(/^\+[0-9]{10,15}$/) || username.match(/^[0-9]{10}$/)) {
        if (password.length >= 6) {
          toast.success('Login successful!');
          setTimeout(() => navigate('/dashboard'), 500);
        } else {
          toast.error('Password must be at least 6 characters.');
        }
      } else {
        toast.error('Enter a valid email or phone number.');
      }

      return;
    }

    if (authMode === 'otp') {
      if (!otpSent) {
        toast.error('Please send OTP first.');
        return;
      }

      if (otp === sentOtp) {
        toast.success('OTP verified. Login successful!');
        setTimeout(() => navigate('/dashboard'), 500);
      } else {
        toast.error('Invalid OTP. Try again.');
      }
    }
  };

  const handleSendOtp = () => {
    if (otpMethod === 'phone') {
      if (!contact.match(/^\+[0-9]{10,15}$/) && !contact.match(/^[0-9]{10}$/)) {
        toast.error('Enter a valid phone number (10 digits or +countrycode).');
        return;
      }
    } else {
      if (!contact.match(/^\S+@\S+\.\S+$/)) {
        toast.error('Enter a valid email address.');
        return;
      }
    }

    const generated = Math.floor(100000 + Math.random() * 900000).toString();
    setSentOtp(generated);
    setOtpSent(true);

    if (otpMethod === 'phone') {
      toast.success(`OTP sent to ${contact} (dev: ${generated})`);
    } else {
      toast.success(`OTP sent to ${contact} (email simulation, dev: ${generated})`);
    }
  };

  const handleGoogleSignInSuccess = (response: any) => {
    const result = handleGoogleAuthResponse(response);
    
    if (result.success) {
      const { user } = result;
      toast.success(`Welcome, ${user.name}!`);
      
      // Navigate to dashboard after successful authentication
      setTimeout(() => {
        navigate('/dashboard');
      }, 500);
    } else {
      toast.error(result.error || 'Google Sign-In failed. Please try again.');
      console.error('Google Sign-In Error:', result.error);
    }
  };

  const handleDemoGoogleSignIn = () => {
    const result = handleDemoGoogleAuth();
    
    if (result.success) {
      const { user } = result;
      toast.success(`Welcome, ${user.name}! (Demo Mode)`);
      
      // Navigate to dashboard after successful authentication
      setTimeout(() => {
        navigate('/dashboard');
      }, 500);
    } else {
      toast.error(result.error || 'Demo Sign-In failed. Please try again.');
      console.error('Demo Sign-In Error:', result.error);
    }
  };

  const handleGoogleSignInError = () => {
    toast.error('Google Sign-In failed. Click to use demo mode instead.');
    console.error('Google Sign-In Error: Failed to initialize or user cancelled');
  };

  const handleForgotPassword = () => {
    setForgotPasswordOpen(true);
  };

  const handleSendResetOtp = async () => {
    // Check rate limiting (don't allow sending more than once per minute)
    if (lastResetSent && Date.now() - lastResetSent < 60000) {
      const remainingTime = Math.ceil((60000 - (Date.now() - lastResetSent)) / 1000);
      toast.error(`Please wait ${remainingTime} seconds before requesting another code.`);
      return;
    }

    if (resetMethod === 'email') {
      if (!resetContact.match(/^\S+@\S+\.\S+$/)) {
        toast.error('Enter a valid email address.');
        return;
      }
    } else {
      if (!resetContact.match(/^\+[0-9]{10,15}$/) && !resetContact.match(/^[0-9]{10}$/)) {
        toast.error('Enter a valid phone number.');
        return;
      }
    }

    setIsSendingReset(true);

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      const generated = Math.floor(100000 + Math.random() * 900000).toString();
      setResetOtpCode(generated);
      setResetOtpSent(true);
      setLastResetSent(Date.now());

      if (resetMethod === 'email') {
        toast.success(`Password reset code sent to ${resetContact}. Check your email.`);
        console.log(`[DEV] Reset code for ${resetContact}: ${generated}`);
      } else {
        toast.success(`Password reset code sent to ${resetContact}. Check your messages.`);
        console.log(`[DEV] Reset code for ${resetContact}: ${generated}`);
      }
    } catch (error) {
      toast.error('Failed to send reset code. Please try again.');
    } finally {
      setIsSendingReset(false);
    }
  };

  const handleResetPassword = () => {
    if (!resetOtpSent) {
      toast.error('Please send reset code first.');
      return;
    }

    if (resetOtp !== resetOtpCode) {
      toast.error('Invalid reset code. Try again.');
      return;
    }

    if (newPassword.length < 6) {
      toast.error('Password must be at least 6 characters.');
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error('Passwords do not match.');
      return;
    }

    toast.success('Password reset successful! You can now login with your new password.');
    setForgotPasswordOpen(false);
    resetForgotPasswordForm();
  };

  const resetForgotPasswordForm = () => {
    setResetContact('');
    setResetOtp('');
    setResetOtpSent(false);
    setResetOtpCode('');
    setNewPassword('');
    setConfirmPassword('');
    setLastResetSent(null);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-950 via-blue-900 to-blue-800 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      {/* Floating Icons - Background Illustration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 opacity-20 animate-float">
          <BarChart3 className="w-16 h-16 text-white" />
        </div>
        <div className="absolute top-40 right-20 opacity-20 animate-float-delayed">
          <TrendingUp className="w-12 h-12 text-white" />
        </div>
        <div className="absolute bottom-32 left-20 opacity-20 animate-float">
          <Map className="w-14 h-14 text-white" />
        </div>
        <div className="absolute bottom-20 right-32 opacity-20 animate-float-delayed">
          <Database className="w-10 h-10 text-white" />
        </div>
        <div className="absolute top-1/2 right-10 opacity-20 animate-float">
          <Users className="w-16 h-16 text-white" />
        </div>
        <div className="absolute top-1/3 left-1/4 opacity-10 animate-float-delayed">
          <Shield className="w-20 h-20 text-white" />
        </div>
      </div>

      <Card className="w-full max-w-md relative z-10 p-8 bg-white/95 backdrop-blur shadow-2xl">
        {/* Logo and Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-linear-to-br from-blue-600 to-blue-700 p-4 rounded-2xl shadow-lg">
              <BarChart3 className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Political Intelligence Platform</h1>
          <p className="text-gray-600">Secure access to your campaign dashboard</p>
        </div>

        {/* Login Form */}
        <div className="space-y-4">
          <div className="flex gap-2 justify-center">
            <button
              type="button"
              className={`px-3 py-2 rounded-lg ${authMode === 'password' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-black'}`}
              onClick={() => setAuthMode('password')}
            >
              Email/Pass
            </button>
            <button
              type="button"
              className={`px-3 py-2 rounded-lg ${authMode === 'otp' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-black'}`}
              onClick={() => setAuthMode('otp')}
            >
              Phone OTP
            </button>
          </div>

          <div className="w-full">
            {import.meta.env.VITE_GOOGLE_TEST_MODE === 'true' ? (
              <Button 
                type="button" 
                onClick={handleDemoGoogleSignIn}
                className="w-full h-11 bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 font-medium"
              >
                <svg className="w-5 h-5 mr-2 inline" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Sign in with Google
              </Button>
            ) : (
              <GoogleLogin
                onSuccess={handleGoogleSignInSuccess}
                onError={handleGoogleSignInError}
                locale="en"
                theme="outline"
                text="signin_with"
              />
            )}
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            {authMode === 'password' && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="email">Email / Phone Number</Label>
                  <Input
                    id="email"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    type="text"
                    placeholder="Enter your email or phone"
                    className="h-11"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    type="password"
                    placeholder="Enter your password"
                    className="h-11"
                    required
                  />
                </div>
              </>
            )}

            {authMode === 'otp' && (
              <>
                <div className="flex gap-2 justify-center">
                  <button
                    type="button"
                    className={`px-3 py-2 rounded-lg ${otpMethod === 'phone' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-black'}`}
                    onClick={() => setOtpMethod('phone')}
                  >
                    Phone
                  </button>
                  <button
                    type="button"
                    className={`px-3 py-2 rounded-lg ${otpMethod === 'email' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-black'}`}
                    onClick={() => setOtpMethod('email')}
                  >
                    Email
                  </button>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact">{otpMethod === 'phone' ? 'Phone Number' : 'Email Address'}</Label>
                  <Input
                    id="contact"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    type={otpMethod === 'phone' ? 'tel' : 'email'}
                    placeholder={otpMethod === 'phone' ? 'Enter phone (10 digits or +countrycode)' : 'Enter email'}
                    className="h-11"
                    required
                  />
                </div>

                <div className="flex gap-2">
                  <Button type="button" onClick={handleSendOtp} className="flex-1 h-11 bg-blue-600 hover:bg-blue-700">
                    Send OTP
                  </Button>
                  <Input
                    id="otp"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    type="text"
                    placeholder="OTP"
                    className="h-11 flex-1"
                    maxLength={6}
                    required={otpSent}
                  />
                </div>
              </>
            )}

            <Button type="submit" className="w-full h-11 bg-blue-600 hover:bg-blue-700">
              <Lock className="w-4 h-4 mr-2" />
              {authMode === 'password' ? 'Login to Dashboard' : 'Verify OTP and Login'}
            </Button>

            <div className="text-center">
              <button
                type="button"
                onClick={handleForgotPassword}
                className="text-sm text-blue-600 hover:text-blue-700 hover:underline"
              >
                Forgot password?
              </button>
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="mt-8 pt-6 border-t text-center text-sm text-gray-500">
          <p className="flex items-center justify-center gap-2">
            <Shield className="w-4 h-4" />
            Secure • Encrypted • Compliant
          </p>
          <div className="mt-3">
            <a href="/worker-app" className="text-blue-600 hover:text-blue-700 text-xs hover:underline">
              Access Mobile Worker App →
            </a>
          </div>
        </div>
      </Card>

      {/* Forgot Password Dialog */}
      <Dialog open={forgotPasswordOpen} onOpenChange={(open) => {
        setForgotPasswordOpen(open);
        if (!open) {
          resetForgotPasswordForm();
        }
      }}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Reset Password</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="flex gap-2 justify-center">
              <button
                type="button"
                className={`px-3 py-2 rounded-lg ${resetMethod === 'email' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-black'}`}
                onClick={() => setResetMethod('email')}
              >
                <Mail className="w-4 h-4 inline mr-1" />
                Email
              </button>
              <button
                type="button"
                className={`px-3 py-2 rounded-lg ${resetMethod === 'phone' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-black'}`}
                onClick={() => setResetMethod('phone')}
              >
                <Phone className="w-4 h-4 inline mr-1" />
                Phone
              </button>
            </div>

            <div className="space-y-2">
              <Label htmlFor="resetContact">{resetMethod === 'email' ? 'Email Address' : 'Phone Number'}</Label>
              <Input
                id="resetContact"
                value={resetContact}
                onChange={(e) => setResetContact(e.target.value)}
                type={resetMethod === 'email' ? 'email' : 'tel'}
                placeholder={resetMethod === 'email' ? 'Enter your email' : 'Enter your phone'}
                className="h-11"
              />
            </div>

            {!resetOtpSent ? (
              <Button
                onClick={handleSendResetOtp}
                disabled={isSendingReset}
                className="w-full h-11 bg-blue-600 hover:bg-blue-700 disabled:opacity-50"
              >
                {isSendingReset ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Sending...
                  </>
                ) : (
                  `Send Reset Code to ${resetMethod === 'email' ? 'Email' : 'Phone'}`
                )}
              </Button>
            ) : (
              <>
                <div className="space-y-2">
                  <Label htmlFor="resetOtp">Reset Code</Label>
                  <Input
                    id="resetOtp"
                    value={resetOtp}
                    onChange={(e) => setResetOtp(e.target.value)}
                    type="text"
                    placeholder="Enter 6-digit code"
                    className="h-11"
                    maxLength={6}
                  />
                  <div className="text-xs text-gray-500 text-center">
                    Code sent to {resetContact}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="newPassword">New Password</Label>
                  <Input
                    id="newPassword"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    type="password"
                    placeholder="Enter new password (min 6 characters)"
                    className="h-11"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <Input
                    id="confirmPassword"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    type="password"
                    placeholder="Confirm new password"
                    className="h-11"
                  />
                </div>

                <div className="flex gap-2">
                  <Button
                    onClick={handleResetPassword}
                    className="flex-1 h-11 bg-blue-600 hover:bg-blue-700"
                  >
                    Reset Password
                  </Button>
                  <Button
                    onClick={handleSendResetOtp}
                    disabled={isSendingReset || countdown > 0}
                    variant="outline"
                    className="h-11 disabled:opacity-50"
                  >
                    {isSendingReset ? (
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                    ) : countdown > 0 ? (
                      `Resend (${countdown}s)`
                    ) : (
                      'Resend'
                    )}
                  </Button>
                </div>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}