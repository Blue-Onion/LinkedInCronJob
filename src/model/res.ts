export interface responseJson<T> {
  status: number;
  success: boolean;
  data: T;
}
