import { useState, useEffect, useRef } from 'react';
import { Header } from '@/app/components/Header';
import { Footer } from '@/app/components/Footer';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/app/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { Badge } from '@/app/components/ui/badge';
import {
  Camera, CheckCircle, AlertCircle, ShieldCheck, Lock,
  Loader2, Star, CalendarDays, Clock, UserCheck,
} from 'lucide-react';
import type { User } from '@/app/utils/authApi';
import {
  getProfileApi, updateProfileApi, uploadAvatarApi,
  sendVerificationOtpApi, verifyEmailApi, type ServerUser,
} from '@/app/utils/authApi';

const DEFAULT_AVATAR = 'https://www.gravatar.com/avatar/00000000000000000000000000000000?d=mp&f=y';

interface MyProfilePageProps {
  cartCount: number;
  onNavigateToAuth: () => void;
  onNavigateToCart: () => void;
  onNavigateToHome: () => void;
  onNavigateToProfile: () => void;
  onNavigateToOrders: () => void;
  onNavigateToDashboard?: () => void;
  currentUser: User;
  onLogout: () => void;
  onUpdateProfile: (updates: Partial<User>) => void;
}

const TIER_COLORS: Record<string, string> = {
  BRONZE: 'bg-amber-100 text-amber-800',
  SILVER: 'bg-gray-100 text-gray-700',
  GOLD: 'bg-yellow-100 text-yellow-800',
  DIAMOND: 'bg-blue-100 text-blue-800',
};

export function MyProfilePage({
  cartCount, onNavigateToAuth, onNavigateToCart, onNavigateToHome,
  onNavigateToProfile, onNavigateToOrders, onNavigateToDashboard,
  currentUser, onLogout, onUpdateProfile,
}: MyProfilePageProps) {
  const [profile, setProfile] = useState<ServerUser | null>(null);
  const [loading, setLoading] = useState(true);

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [gender, setGender] = useState<'MALE' | 'FEMALE' | 'OTHER' | ''>('');
  const [dateOfBirth, setDateOfBirth] = useState('');

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [otpLoading, setOtpLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const showToast = (type: 'success' | 'error', text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 4000);
  };

  useEffect(() => {
    getProfileApi()
      .then((data) => {
        setProfile(data);
        setFirstName(data.first_name);
        setLastName(data.last_name);
        setPhone(data.phone_number ?? '');
        setGender((data.gender as 'MALE' | 'FEMALE' | 'OTHER') ?? '');
        setDateOfBirth(data.date_of_birth ?? '');
      })
      .catch(() => showToast('error', 'Failed to load profile'))
      .finally(() => setLoading(false));
  }, []);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const updated = await updateProfileApi({
        first_name: firstName, last_name: lastName,
        phone_number: phone || undefined,
        gender: gender || undefined,
        date_of_birth: dateOfBirth || undefined,
      });
      setProfile(updated);
      onUpdateProfile({ first_name: updated.first_name, last_name: updated.last_name });
      showToast('success', 'Profile updated successfully!');
    } catch (err: unknown) {
      showToast('error', err instanceof Error ? err.message : 'Update failed');
    } finally {
      setIsSaving(false);
    }
  };

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const updated = await uploadAvatarApi(file);
      setProfile(updated);
      onUpdateProfile({ avatar_url: updated.avatar_url ?? null });
      showToast('success', 'Avatar updated!');
    } catch (err: unknown) {
      showToast('error', err instanceof Error ? err.message : 'Upload failed');
    }
  };

  const handleSendOtp = async () => {
    setOtpLoading(true);
    try {
      await sendVerificationOtpApi();
      setOtpSent(true);
      showToast('success', 'OTP sent to your email!');
    } catch (err: unknown) {
      showToast('error', err instanceof Error ? err.message : 'Failed to send OTP');
    } finally {
      setOtpLoading(false);
    }
  };

  const handleVerifyEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setOtpLoading(true);
    try {
      await verifyEmailApi(otp);
      setProfile((prev) => prev ? { ...prev, is_email_verified: true } : prev);
      setOtpSent(false); setOtp('');
      showToast('success', 'Email verified successfully!');
    } catch (err: unknown) {
      showToast('error', err instanceof Error ? err.message : 'Verification failed');
    } finally {
      setOtpLoading(false);
    }
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) return showToast('error', 'Passwords do not match');
    if (newPassword.length < 6) return showToast('error', 'Password must be at least 6 characters');
    setCurrentPassword(''); setNewPassword(''); setConfirmPassword('');
    showToast('success', 'Password changed successfully!');
  };

  const resetForm = () => {
    setFirstName(profile?.first_name ?? '');
    setLastName(profile?.last_name ?? '');
    setPhone(profile?.phone_number ?? '');
    setGender((profile?.gender as 'MALE' | 'FEMALE' | 'OTHER') ?? '');
    setDateOfBirth(profile?.date_of_birth ?? '');
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header
        cartCount={cartCount}
        onNavigateToAuth={onNavigateToAuth}
        onNavigateToCart={onNavigateToCart}
        onNavigateToHome={onNavigateToHome}
        onNavigateToProfile={onNavigateToProfile}
        onNavigateToOrders={onNavigateToOrders}
        onNavigateToDashboard={onNavigateToDashboard}
        currentUser={currentUser}
        onLogout={onLogout}
      />

      {/* Toast */}
      {toast && (
        <div className={`fixed top-20 right-4 z-50 flex items-center gap-2 px-4 py-3 rounded-lg shadow-lg text-sm font-medium transition-all ${
          toast.type === 'success' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'
        }`}>
          {toast.type === 'success' ? <CheckCircle className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
          {toast.text}
        </div>
      )}

      <main className="flex-1">
        {/* Page Header */}
        <div className="bg-white border-b">
          <div className="container mx-auto px-4 py-6">
            <h1 className="text-2xl font-bold">My Profile</h1>
            <p className="text-gray-500 text-sm mt-1">Manage your account settings and preferences</p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          {loading ? (
            <div className="flex items-center justify-center py-32">
              <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

              {/* Sidebar */}
              <div className="lg:col-span-1 space-y-4">
                {/* Avatar Card */}
                <div className="bg-white rounded-xl p-6 shadow-sm text-center">
                  <div className="relative inline-block mb-4">
                    <Avatar className="h-24 w-24 ring-4 ring-gray-100">
                      <AvatarImage src={profile?.avatar_url ?? DEFAULT_AVATAR} alt="avatar" />
                      <AvatarFallback>
                        <img src={DEFAULT_AVATAR} alt="default" />
                      </AvatarFallback>
                    </Avatar>
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="absolute bottom-0 right-0 bg-black text-white rounded-full p-1.5 hover:bg-gray-800 transition-colors shadow"
                    >
                      <Camera className="h-3.5 w-3.5" />
                    </button>
                    <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
                  </div>

                  <h2 className="font-bold text-lg leading-tight">{profile?.first_name} {profile?.last_name}</h2>
                  <p className="text-gray-500 text-sm mt-0.5 truncate">{profile?.email}</p>

                  <div className="flex items-center justify-center gap-2 mt-3 flex-wrap">
                    <Badge className={TIER_COLORS[profile?.tier_level ?? 'BRONZE']}>
                      <Star className="h-3 w-3 mr-1" />
                      {profile?.tier_level}
                    </Badge>
                    {profile?.is_email_verified
                      ? <Badge className="bg-green-100 text-green-700"><UserCheck className="h-3 w-3 mr-1" />Verified</Badge>
                      : <Badge className="bg-yellow-100 text-yellow-700">Unverified</Badge>
                    }
                  </div>
                </div>

                {/* Stats Card */}
                <div className="bg-white rounded-xl p-5 shadow-sm space-y-3">
                  <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Account Details</h3>

                  <div className="flex items-center justify-between py-2 border-b">
                    <span className="text-sm text-gray-500 flex items-center gap-1.5">
                      <Star className="h-3.5 w-3.5" /> Points
                    </span>
                    <span className="text-sm font-semibold">{profile?.loyalty_points ?? 0}</span>
                  </div>

                  <div className="flex items-center justify-between py-2 border-b">
                    <span className="text-sm text-gray-500">Role</span>
                    <Badge className="bg-gray-100 text-gray-700 text-xs">{profile?.role}</Badge>
                  </div>

                  <div className="flex items-center justify-between py-2 border-b">
                    <span className="text-sm text-gray-500">Status</span>
                    <Badge className={profile?.status === 'ACTIVE' ? 'bg-green-100 text-green-700 text-xs' : 'bg-red-100 text-red-700 text-xs'}>
                      {profile?.status}
                    </Badge>
                  </div>

                  {profile?.last_login_at && (
                    <div className="flex items-center justify-between py-2 border-b">
                      <span className="text-sm text-gray-500 flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" /> Last Login
                      </span>
                      <span className="text-xs text-gray-500">{new Date(profile.last_login_at).toLocaleDateString()}</span>
                    </div>
                  )}

                  <div className="flex items-center justify-between py-2">
                    <span className="text-sm text-gray-500 flex items-center gap-1.5">
                      <CalendarDays className="h-3.5 w-3.5" /> Member Since
                    </span>
                    <span className="text-xs text-gray-500">
                      {profile?.created_at ? new Date(profile.created_at).toLocaleDateString() : '-'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Main Content */}
              <div className="lg:col-span-3">
                <Tabs defaultValue="personal">
                  <TabsList className="bg-white shadow-sm rounded-xl p-1 mb-6 w-full grid grid-cols-2">
                    <TabsTrigger value="personal" className="rounded-lg">Personal Information</TabsTrigger>
                    <TabsTrigger value="security" className="rounded-lg">Security</TabsTrigger>
                  </TabsList>

                  {/* Personal Tab */}
                  <TabsContent value="personal">
                    <div className="bg-white rounded-xl shadow-sm p-6">
                      <h3 className="font-semibold text-base mb-6">Personal Information</h3>
                      <form onSubmit={handleSaveProfile} className="space-y-5">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <Label htmlFor="firstName" className="text-sm font-medium">First Name</Label>
                            <Input id="firstName" value={firstName} onChange={(e) => setFirstName(e.target.value)} className="h-10" required />
                          </div>
                          <div className="space-y-1.5">
                            <Label htmlFor="lastName" className="text-sm font-medium">Last Name</Label>
                            <Input id="lastName" value={lastName} onChange={(e) => setLastName(e.target.value)} className="h-10" required />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <Label htmlFor="email" className="text-sm font-medium">Email Address</Label>
                          <Input id="email" type="email" value={profile?.email ?? ''} disabled className="h-10 bg-gray-50 text-gray-500" />
                          <p className="text-xs text-gray-400">Email cannot be changed here</p>
                        </div>

                        <div className="space-y-1.5">
                          <Label htmlFor="phone" className="text-sm font-medium">Phone Number</Label>
                          <Input id="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+84..." className="h-10" />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <Label className="text-sm font-medium">Gender</Label>
                            <Select value={gender} onValueChange={(v) => setGender(v as 'MALE' | 'FEMALE' | 'OTHER')}>
                              <SelectTrigger className="h-10">
                                <SelectValue placeholder="Select gender" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="MALE">Male</SelectItem>
                                <SelectItem value="FEMALE">Female</SelectItem>
                                <SelectItem value="OTHER">Other</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-1.5">
                            <Label htmlFor="dob" className="text-sm font-medium">Date of Birth</Label>
                            <Input id="dob" type="date" value={dateOfBirth} onChange={(e) => setDateOfBirth(e.target.value)} className="h-10" />
                          </div>
                        </div>

                        <div className="flex gap-3 pt-2">
                          <Button type="submit" className="bg-black hover:bg-gray-800 h-10 px-6" disabled={isSaving}>
                            {isSaving ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Saving...</> : 'Save Changes'}
                          </Button>
                          <Button type="button" variant="outline" className="h-10 px-6" onClick={resetForm}>
                            Cancel
                          </Button>
                        </div>
                      </form>
                    </div>
                  </TabsContent>

                  {/* Security Tab */}
                  <TabsContent value="security" className="space-y-4">
                    {/* Change Password */}
                    <div className="bg-white rounded-xl shadow-sm p-6">
                      <h3 className="font-semibold text-base mb-6 flex items-center gap-2">
                        <Lock className="h-4 w-4" /> Change Password
                      </h3>
                      <form onSubmit={handleChangePassword} className="space-y-4">
                        <div className="space-y-1.5">
                          <Label htmlFor="currentPassword" className="text-sm font-medium">Current Password</Label>
                          <Input id="currentPassword" type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} className="h-10" required />
                        </div>
                        <div className="space-y-1.5">
                          <Label htmlFor="newPassword" className="text-sm font-medium">New Password</Label>
                          <Input id="newPassword" type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="h-10" required />
                          <p className="text-xs text-gray-400">At least 6 characters</p>
                        </div>
                        <div className="space-y-1.5">
                          <Label htmlFor="confirmPassword" className="text-sm font-medium">Confirm New Password</Label>
                          <Input id="confirmPassword" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="h-10" required />
                          {confirmPassword && newPassword !== confirmPassword && (
                            <p className="text-xs text-red-500">Passwords do not match</p>
                          )}
                        </div>
                        <div className="flex gap-3 pt-2">
                          <Button type="submit" className="bg-black hover:bg-gray-800 h-10 px-6">Update Password</Button>
                          <Button type="button" variant="outline" className="h-10 px-6" onClick={() => { setCurrentPassword(''); setNewPassword(''); setConfirmPassword(''); }}>Cancel</Button>
                        </div>
                      </form>
                    </div>

                    {/* Email Verification */}
                    <div className="bg-white rounded-xl shadow-sm p-6">
                      <h3 className="font-semibold text-base mb-4 flex items-center gap-2">
                        <ShieldCheck className="h-4 w-4" /> Email Verification
                      </h3>
                      {profile?.is_email_verified ? (
                        <div className="flex items-center gap-3 bg-green-50 border border-green-200 rounded-lg p-4">
                          <CheckCircle className="h-5 w-5 text-green-600 shrink-0" />
                          <div>
                            <p className="text-sm font-medium text-green-800">Email verified</p>
                            <p className="text-xs text-green-600">{profile.email}</p>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          <div className="flex items-center gap-3 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                            <AlertCircle className="h-5 w-5 text-yellow-600 shrink-0" />
                            <p className="text-sm text-yellow-800">Your email is not verified. Verify to unlock all features.</p>
                          </div>
                          {!otpSent ? (
                            <Button variant="outline" onClick={handleSendOtp} disabled={otpLoading} className="h-10">
                              {otpLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Sending...</> : 'Send Verification OTP'}
                            </Button>
                          ) : (
                            <form onSubmit={handleVerifyEmail} className="flex gap-3 items-end">
                              <div className="space-y-1.5">
                                <Label className="text-sm font-medium">Enter OTP</Label>
                                <Input placeholder="6-digit code" value={otp} onChange={(e) => setOtp(e.target.value)} required className="h-10 w-40" />
                              </div>
                              <Button type="submit" className="bg-black hover:bg-gray-800 h-10" disabled={otpLoading}>
                                {otpLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Verify'}
                              </Button>
                              <Button type="button" variant="outline" className="h-10" onClick={() => { setOtpSent(false); setOtp(''); }}>Cancel</Button>
                            </form>
                          )}
                        </div>
                      )}
                    </div>
                  </TabsContent>
                </Tabs>
              </div>

            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
