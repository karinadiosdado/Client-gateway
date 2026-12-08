export interface CurrentUser {
  id: string;
  email: string;
  name: string;
  phone?: string | null;
  address?: string | null;
  birthDate?: string | null;
}
