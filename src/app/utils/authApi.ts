// Re-export everything for backward compatibility
export type { User, ServerUser } from '@/app/types/models';
export type {
  RegisterPayload, RegisterResponse,
  LoginPayload, LoginResponse,
  UpdateProfilePayload,
} from '@/app/types/responses';

export {
  registerApi, loginApi,
  forgotPasswordApi, resetPasswordApi,
} from '@/app/utils/api/authApi';

export {
  getProfileApi, updateProfileApi, uploadAvatarApi,
  sendVerificationOtpApi, verifyEmailApi,
} from '@/app/utils/api/userApi';
