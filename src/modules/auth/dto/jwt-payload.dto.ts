export interface JWTPayloadDTO {
  userId: number;
  username: string;
  role: string;
  companyId?: number;
}
