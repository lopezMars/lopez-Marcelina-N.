export interface Certificate {
  id: number;
  title: string;
  issuer: string;
  issue_date: string;
  credential_url?: string;
  image_url: string;
  description: string;
}

export interface Message {
  id?: number;
  name: string;
  email: string;
  message: string;
  created_at?: string;
}
