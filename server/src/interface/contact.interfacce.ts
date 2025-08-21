export interface UpdateManyContact {
  id: number;
  email: string;
  subject: string;
  html: string;
  read: boolean;
  saved: boolean;
  deleted: boolean;
  archived: boolean;
  spam:boolean;
  createdAt: string;
  updatedAt: string;
}
