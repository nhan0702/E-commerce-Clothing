import { useState, useRef, useEffect, useCallback } from 'react';
import {
  LayoutDashboard, Users, ShoppingBag, Package, TrendingUp,
  LogOut, Menu, X, Search, MoreVertical, Edit, Trash2, Eye,
  Plus, UserCircle, Camera, Save, Loader2, Home, ChevronLeft, ChevronRight,
} from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Badge } from '@/app/components/ui/badge';
import { Avatar, AvatarImage } from '@/app/components/ui/avatar';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from '@/app/components/ui/dropdown-menu';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from '@/app/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { Label } from '@/app/components/ui/label';
import type { User } from '@/app/utils/authApi';
import type { ServerUser } from '@/app/types/models';
import { updateProfileApi, uploadAvatarApi } from '@/app/utils/authApi';
import { adminGetUsersApi, adminUpdateUserApi } from '@/app/utils/api/adminApi';

const DEFAULT_AVATAR = 'https://www.gravatar.com/avatar/00000000000000000000000000000000?d=mp&f=y';

interface AdminDashboardProps {
  currentUser: User;
  onLogout: () => void;
  onNavigateToHome?: () => void;
  onUserUpdate?: (user: User) => void;
}

const STATUS_COLORS: Record<string, string> = {
  ACTIVE: 'bg-green-100 text-green-700',
  BANNED: 'bg-red-100 text-red-700',
  PENDING: 'bg-yellow-100 text-yellow-700',
};
const ROLE_COLORS: Record<string, string> = {
  ADMIN: 'bg-purple-100 text-purple-700',
  STAFF: 'bg-blue-100 text-blue-700',
  CUSTOMER: 'bg-gray-100 text-gray-700',
};

export function AdminDashboard({ currentUser, onLogout, onNavigateToHome, onUserUpdate }: AdminDashboardProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  // ── Users state ──────────────────────────────────────
  const [userList, setUserList] = useState<ServerUser[]>([]);
  const [userTotal, setUserTotal] = useState(0);
  const [userPage, setUserPage] = useState(1);
  const [userSearch, setUserSearch] = useState('');
  const [userRoleFilter, setUserRoleFilter] = useState('');
  const [userStatusFilter, setUserStatusFilter] = useState('');
  const [userLoading, setUserLoading] = useState(false);
  const USER_LIMIT = 10;

  // ── Edit user modal ───────────────────────────────────
  const [editUser, setEditUser] = useState<ServerUser | null>(null);
  const [editRole, setEditRole] = useState('');
  const [editStatus, setEditStatus] = useState('');
  const [editSaving, setEditSaving] = useState(false);

  // ── Profile state ─────────────────────────────────────
  const [profileForm, setProfileForm] = useState({
    first_name: currentUser.first_name,
    last_name: currentUser.last_name,
    phone_number: currentUser.phone_number ?? '',
    gender: currentUser.gender ?? '',
    date_of_birth: currentUser.date_of_birth ?? '',
  });
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileMsg, setProfileMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [avatarUploading, setAvatarUploading] = useState(false);
  const [localAvatar, setLocalAvatar] = useState<string | null>(currentUser.avatar_url);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // ── Misc ──────────────────────────────────────────────
  const stats: { label: string; value: string; change: string }[] = [];
  const recentOrders: { id: string; customer: string; date: string; total: number; status: string; items: number }[] = [];
  const products: { id: number; name: string; category: string; price: number; stock: number; sales: number; status: string }[] = [];

  // ── Load users ────────────────────────────────────────
  const loadUsers = useCallback(async () => {
    setUserLoading(true);
    try {
      const res = await adminGetUsersApi({
        page: userPage,
        limit: USER_LIMIT,
        search: userSearch || undefined,
        role: (userRoleFilter as 'CUSTOMER' | 'ADMIN' | 'STAFF') || undefined,
        status: (userStatusFilter as 'ACTIVE' | 'BANNED' | 'PENDING') || undefined,
      });
      setUserList(res.data.users);
      setUserTotal(res.data.total);
    } catch {
      // silently fail
    } finally {
      setUserLoading(false);
    }
  }, [userPage, userSearch, userRoleFilter, userStatusFilter]);

  useEffect(() => {
    if (activeTab === 'users') loadUsers();
  }, [activeTab, loadUsers]);

  // ── Handlers ──────────────────────────────────────────
  const openEditModal = (user: ServerUser) => {
    setEditUser(user);
    setEditRole(user.role);
    setEditStatus(user.status);
  };

  const handleEditSave = async () => {
    if (!editUser) return;
    setEditSaving(true);
    try {
      const updated = await adminUpdateUserApi(editUser.user_id, {
        role: editRole as 'CUSTOMER' | 'ADMIN' | 'STAFF',
        status: editStatus as 'ACTIVE' | 'BANNED' | 'PENDING',
      });
      setUserList((prev) => prev.map((u) => u.user_id === updated.user_id ? updated : u));
      setEditUser(null);
    } catch {
      // silently fail
    } finally {
      setEditSaving(false);
    }
  };

  const handleProfileSave = async () => {
    setProfileSaving(true);
    setProfileMsg(null);
    try {
      const updated = await updateProfileApi({
        first_name: profileForm.first_name,
        last_name: profileForm.last_name,
        phone_number: profileForm.phone_number || undefined,
        gender: (profileForm.gender as 'MALE' | 'FEMALE' | 'OTHER') || undefined,
        date_of_birth: profileForm.date_of_birth || undefined,
      });
      onUserUpdate?.({ ...currentUser, ...updated });
      setProfileMsg({ type: 'success', text: 'Profile updated successfully.' });
    } catch (e: unknown) {
      setProfileMsg({ type: 'error', text: e instanceof Error ? e.message : 'Update failed.' });
    } finally {
      setProfileSaving(false);
    }
  };

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAvatarUploading(true);
    try {
      const updated = await uploadAvatarApi(file);
      setLocalAvatar(updated.avatar_url);
      onUserUpdate?.({ ...currentUser, avatar_url: updated.avatar_url });
    } catch { /* silently fail */ }
    finally { setAvatarUploading(false); }
  };

  const getOrderStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      completed: 'bg-green-100 text-green-800', processing: 'bg-blue-100 text-blue-800',
      shipped: 'bg-purple-100 text-purple-800', pending: 'bg-yellow-100 text-yellow-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const totalPages = Math.ceil(userTotal / USER_LIMIT);

  const navItems = [
    { key: 'overview', label: 'Overview', icon: <LayoutDashboard className="h-5 w-5" /> },
    { key: 'orders', label: 'Orders', icon: <ShoppingBag className="h-5 w-5" /> },
    { key: 'products', label: 'Products', icon: <Package className="h-5 w-5" /> },
    { key: 'users', label: 'Users', icon: <Users className="h-5 w-5" /> },
    { key: 'profile', label: 'My Profile', icon: <UserCircle className="h-5 w-5" /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Nav */}
      <nav className="bg-white border-b border-gray-200 fixed w-full z-30">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-3">
              <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden p-2 rounded-md text-gray-600 hover:bg-gray-100">
                {sidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
              <h1 className="text-xl font-bold">Stylex Admin</h1>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => setActiveTab('profile')} className="hidden md:flex items-center gap-3 hover:opacity-80 transition-opacity px-2">
                <Avatar className="h-9 w-9">
                  <AvatarImage src={localAvatar ?? DEFAULT_AVATAR} alt={currentUser.first_name} />
                </Avatar>
                <div className="text-sm text-left">
                  <p className="font-medium leading-tight">{currentUser.first_name} {currentUser.last_name}</p>
                  <p className="text-gray-400 text-xs">Administrator</p>
                </div>
              </button>
              <Button variant="ghost" size="icon" onClick={onNavigateToHome} title="Back to Home"><Home className="h-5 w-5" /></Button>
              <Button variant="ghost" size="icon" onClick={onLogout} title="Logout"><LogOut className="h-5 w-5" /></Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex pt-16">
        {/* Sidebar */}
        <aside className={`fixed lg:static inset-y-0 left-0 z-20 w-56 bg-white border-r border-gray-200 transform transition-transform duration-200 ease-in-out pt-16 lg:pt-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
          <div className="h-full overflow-y-auto py-4">
            <nav className="px-3 space-y-1">
              {navItems.map((item) => (
                <button key={item.key} onClick={() => { setActiveTab(item.key); setSidebarOpen(false); }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${activeTab === item.key ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'}`}>
                  {item.icon}<span>{item.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 overflow-auto min-w-0">
          <div className="px-4 sm:px-6 lg:px-8 py-8">

            {/* Overview */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div><h2 className="text-2xl font-bold">Dashboard Overview</h2><p className="text-gray-500 text-sm mt-1">Welcome back, {currentUser.first_name}</p></div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {stats.map((stat, i) => (
                    <div key={i} className="bg-white rounded-xl p-5 shadow-sm">
                      <div className="flex items-center justify-between mb-2"><p className="text-sm text-gray-500">{stat.label}</p><TrendingUp className="h-4 w-4 text-green-500" /></div>
                      <p className="text-3xl font-bold">{stat.value}</p>
                      <p className="text-xs text-green-600 mt-1">{stat.change} from last month</p>
                    </div>
                  ))}
                </div>
                <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                  <div className="p-5 border-b"><h3 className="font-semibold">Recent Orders</h3></div>
                  <table className="w-full">
                    <thead className="bg-gray-50"><tr>{['Order ID','Customer','Date','Total','Status'].map((h) => <th key={h} className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase">{h}</th>)}</tr></thead>
                    <tbody className="divide-y divide-gray-100">{recentOrders.slice(0,5).map((o) => <tr key={o.id} className="hover:bg-gray-50"><td className="px-5 py-3 text-sm font-medium">{o.id}</td><td className="px-5 py-3 text-sm">{o.customer}</td><td className="px-5 py-3 text-sm text-gray-500">{o.date}</td><td className="px-5 py-3 text-sm">${o.total.toFixed(2)}</td><td className="px-5 py-3"><Badge className={getOrderStatusColor(o.status)}>{o.status}</Badge></td></tr>)}</tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Orders */}
            {activeTab === 'orders' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold">Order Management</h2>
                  <div className="relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" /><Input placeholder="Search orders..." className="pl-9 w-60" /></div>
                </div>
                <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-gray-50"><tr>{['Order ID','Customer','Date','Items','Total','Status','Actions'].map((h) => <th key={h} className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase">{h}</th>)}</tr></thead>
                    <tbody className="divide-y divide-gray-100">{recentOrders.map((o) => <tr key={o.id} className="hover:bg-gray-50"><td className="px-5 py-3 text-sm font-medium">{o.id}</td><td className="px-5 py-3 text-sm">{o.customer}</td><td className="px-5 py-3 text-sm text-gray-500">{o.date}</td><td className="px-5 py-3 text-sm">{o.items}</td><td className="px-5 py-3 text-sm">${o.total.toFixed(2)}</td><td className="px-5 py-3"><Badge className={getOrderStatusColor(o.status)}>{o.status}</Badge></td><td className="px-5 py-3"><DropdownMenu><DropdownMenuTrigger asChild><Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button></DropdownMenuTrigger><DropdownMenuContent align="end"><DropdownMenuItem><Eye className="mr-2 h-4 w-4" />View</DropdownMenuItem><DropdownMenuItem><Edit className="mr-2 h-4 w-4" />Update</DropdownMenuItem><DropdownMenuItem className="text-red-600"><Trash2 className="mr-2 h-4 w-4" />Cancel</DropdownMenuItem></DropdownMenuContent></DropdownMenu></td></tr>)}</tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Products */}
            {activeTab === 'products' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold">Product Management</h2>
                  <Button className="bg-black hover:bg-gray-800"><Plus className="mr-2 h-4 w-4" />Add Product</Button>
                </div>
                <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-gray-50"><tr>{['Product','Category','Price','Stock','Sales','Status','Actions'].map((h) => <th key={h} className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase">{h}</th>)}</tr></thead>
                    <tbody className="divide-y divide-gray-100">{products.map((p) => <tr key={p.id} className="hover:bg-gray-50"><td className="px-5 py-3 font-medium text-sm">{p.name}</td><td className="px-5 py-3 text-sm text-gray-500">{p.category}</td><td className="px-5 py-3 text-sm">${p.price.toFixed(2)}</td><td className="px-5 py-3 text-sm">{p.stock}</td><td className="px-5 py-3 text-sm">{p.sales}</td><td className="px-5 py-3"><Badge className="bg-gray-100 text-gray-700">{p.status}</Badge></td><td className="px-5 py-3"><DropdownMenu><DropdownMenuTrigger asChild><Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button></DropdownMenuTrigger><DropdownMenuContent align="end"><DropdownMenuItem><Eye className="mr-2 h-4 w-4" />View</DropdownMenuItem><DropdownMenuItem><Edit className="mr-2 h-4 w-4" />Edit</DropdownMenuItem><DropdownMenuItem className="text-red-600"><Trash2 className="mr-2 h-4 w-4" />Delete</DropdownMenuItem></DropdownMenuContent></DropdownMenu></td></tr>)}</tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Users */}
            {activeTab === 'users' && (
              <div className="space-y-5">
                <h2 className="text-2xl font-bold">User Management</h2>

                {/* Filters */}
                <div className="bg-white rounded-xl shadow-sm p-4 flex flex-wrap gap-3 items-center">
                  <div className="relative flex-1 min-w-[200px]">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input placeholder="Search by name or email..." className="pl-9 h-9"
                      value={userSearch} onChange={(e) => { setUserSearch(e.target.value); setUserPage(1); }} />
                  </div>
                  <Select value={userRoleFilter} onValueChange={(v) => { setUserRoleFilter(v === 'ALL' ? '' : v); setUserPage(1); }}>
                    <SelectTrigger className="w-36 h-9"><SelectValue placeholder="All Roles" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ALL">All Roles</SelectItem>
                      <SelectItem value="CUSTOMER">Customer</SelectItem>
                      <SelectItem value="STAFF">Staff</SelectItem>
                      <SelectItem value="ADMIN">Admin</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={userStatusFilter} onValueChange={(v) => { setUserStatusFilter(v === 'ALL' ? '' : v); setUserPage(1); }}>
                    <SelectTrigger className="w-36 h-9"><SelectValue placeholder="All Status" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ALL">All Status</SelectItem>
                      <SelectItem value="ACTIVE">Active</SelectItem>
                      <SelectItem value="BANNED">Banned</SelectItem>
                      <SelectItem value="PENDING">Pending</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline" size="sm" onClick={loadUsers} className="h-9">Refresh</Button>
                </div>

                {/* Table */}
                <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b border-gray-100">
                      <tr>
                        {['User', 'Email', 'Role', 'Status', 'Tier', 'Joined', 'Actions'].map((h) => (
                          <th key={h} className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {userLoading ? (
                        <tr><td colSpan={7} className="px-5 py-12 text-center text-gray-400"><Loader2 className="h-6 w-6 animate-spin mx-auto" /></td></tr>
                      ) : userList.length === 0 ? (
                        <tr><td colSpan={7} className="px-5 py-12 text-center text-gray-400 text-sm">No users found</td></tr>
                      ) : userList.map((user) => (
                        <tr key={user.user_id} className="hover:bg-gray-50">
                          <td className="px-5 py-3">
                            <div className="flex items-center gap-3">
                              <Avatar className="h-8 w-8 shrink-0">
                                <AvatarImage src={user.avatar_url ?? DEFAULT_AVATAR} />
                              </Avatar>
                              <span className="text-sm font-medium">{user.first_name} {user.last_name}</span>
                            </div>
                          </td>
                          <td className="px-5 py-3 text-sm text-gray-500">{user.email}</td>
                          <td className="px-5 py-3"><Badge className={`text-xs ${ROLE_COLORS[user.role]}`}>{user.role}</Badge></td>
                          <td className="px-5 py-3"><Badge className={`text-xs ${STATUS_COLORS[user.status]}`}>{user.status}</Badge></td>
                          <td className="px-5 py-3 text-sm text-gray-500">{user.tier_level}</td>
                          <td className="px-5 py-3 text-sm text-gray-500">{new Date(user.created_at).toLocaleDateString()}</td>
                          <td className="px-5 py-3">
                            <Button variant="outline" size="sm" className="h-8 text-xs" onClick={() => openEditModal(user)}>
                              <Edit className="mr-1.5 h-3.5 w-3.5" />Edit
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="px-5 py-3 border-t border-gray-100 flex items-center justify-between">
                      <p className="text-sm text-gray-500">
                        Showing {(userPage - 1) * USER_LIMIT + 1}–{Math.min(userPage * USER_LIMIT, userTotal)} of {userTotal}
                      </p>
                      <div className="flex items-center gap-1">
                        <Button variant="outline" size="icon" className="h-8 w-8" disabled={userPage === 1} onClick={() => setUserPage((p) => p - 1)}>
                          <ChevronLeft className="h-4 w-4" />
                        </Button>
                        <span className="text-sm px-2">{userPage} / {totalPages}</span>
                        <Button variant="outline" size="icon" className="h-8 w-8" disabled={userPage === totalPages} onClick={() => setUserPage((p) => p + 1)}>
                          <ChevronRight className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* My Profile */}
            {activeTab === 'profile' && (
              <div className="max-w-2xl space-y-5">
                <h2 className="text-2xl font-bold">My Profile</h2>
                <div className="bg-white rounded-xl p-6 shadow-sm flex items-center gap-5">
                  <div className="relative">
                    <Avatar className="h-20 w-20">
                      <AvatarImage src={localAvatar ?? DEFAULT_AVATAR} alt={currentUser.first_name} />
                    </Avatar>
                    <button onClick={() => fileInputRef.current?.click()} disabled={avatarUploading}
                      className="absolute bottom-0 right-0 bg-black text-white rounded-full p-1.5 hover:bg-gray-800 disabled:opacity-50">
                      {avatarUploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Camera className="h-3.5 w-3.5" />}
                    </button>
                    <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
                  </div>
                  <div>
                    <p className="font-semibold text-lg">{currentUser.first_name} {currentUser.last_name}</p>
                    <p className="text-sm text-gray-500">{currentUser.email}</p>
                    <div className="flex gap-2 mt-2">
                      <Badge className={ROLE_COLORS[currentUser.role]}>{currentUser.role}</Badge>
                      <Badge className="bg-yellow-100 text-yellow-700">{currentUser.tier_level}</Badge>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-sm space-y-4">
                  <h3 className="font-semibold text-sm text-gray-500 uppercase tracking-wider">Personal Information</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label className="text-sm font-medium">First Name</Label>
                      <Input value={profileForm.first_name} onChange={(e) => setProfileForm((p) => ({ ...p, first_name: e.target.value }))} className="h-10" />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-sm font-medium">Last Name</Label>
                      <Input value={profileForm.last_name} onChange={(e) => setProfileForm((p) => ({ ...p, last_name: e.target.value }))} className="h-10" />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-sm font-medium">Email</Label>
                    <Input value={currentUser.email} disabled className="h-10 bg-gray-50 text-gray-400" />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-sm font-medium">Phone Number</Label>
                    <Input placeholder="+84..." value={profileForm.phone_number} onChange={(e) => setProfileForm((p) => ({ ...p, phone_number: e.target.value }))} className="h-10" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label className="text-sm font-medium">Gender</Label>
                      <Select value={profileForm.gender} onValueChange={(v) => setProfileForm((p) => ({ ...p, gender: v }))}>
                        <SelectTrigger className="h-10"><SelectValue placeholder="Select gender" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="MALE">Male</SelectItem>
                          <SelectItem value="FEMALE">Female</SelectItem>
                          <SelectItem value="OTHER">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-sm font-medium">Date of Birth</Label>
                      <Input type="date" value={profileForm.date_of_birth} onChange={(e) => setProfileForm((p) => ({ ...p, date_of_birth: e.target.value }))} className="h-10" />
                    </div>
                  </div>
                  {profileMsg && (
                    <p className={`text-sm ${profileMsg.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>{profileMsg.text}</p>
                  )}
                  <Button onClick={handleProfileSave} disabled={profileSaving} className="bg-black hover:bg-gray-800 h-10 px-6">
                    {profileSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                    Save Changes
                  </Button>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <h3 className="font-semibold text-sm text-gray-500 uppercase tracking-wider mb-4">Account Info</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div><p className="text-gray-400">Loyalty Points</p><p className="font-semibold mt-0.5">{currentUser.loyalty_points}</p></div>
                    <div><p className="text-gray-400">Tier Level</p><p className="font-semibold mt-0.5">{currentUser.tier_level}</p></div>
                    <div><p className="text-gray-400">Status</p><Badge className={`mt-0.5 ${STATUS_COLORS[currentUser.status]}`}>{currentUser.status}</Badge></div>
                    <div><p className="text-gray-400">Email Verified</p><Badge className={`mt-0.5 ${currentUser.is_email_verified ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>{currentUser.is_email_verified ? 'Verified' : 'Unverified'}</Badge></div>
                  </div>
                </div>
              </div>
            )}

          </div>
        </main>
      </div>

      {/* Edit User Modal */}
      <Dialog open={!!editUser} onOpenChange={(open) => !open && setEditUser(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Edit User</DialogTitle>
          </DialogHeader>
          {editUser && (
            <div className="space-y-4 py-2">
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={editUser.avatar_url ?? DEFAULT_AVATAR} />
                </Avatar>
                <div>
                  <p className="font-medium text-sm">{editUser.first_name} {editUser.last_name}</p>
                  <p className="text-xs text-gray-500">{editUser.email}</p>
                </div>
              </div>
              <div className="space-y-1.5">
                <Label className="text-sm font-medium">Role</Label>
                <Select value={editRole} onValueChange={setEditRole}>
                  <SelectTrigger className="h-10"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="CUSTOMER">Customer</SelectItem>
                    <SelectItem value="STAFF">Staff</SelectItem>
                    <SelectItem value="ADMIN">Admin</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-sm font-medium">Status</Label>
                <Select value={editStatus} onValueChange={setEditStatus}>
                  <SelectTrigger className="h-10"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ACTIVE">Active</SelectItem>
                    <SelectItem value="BANNED">Banned</SelectItem>
                    <SelectItem value="PENDING">Pending</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditUser(null)}>Cancel</Button>
            <Button onClick={handleEditSave} disabled={editSaving} className="bg-black hover:bg-gray-800">
              {editSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
