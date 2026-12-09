export interface RegistroState {
  status: "idle" | "success" | "error";
  message?: string;
  errores?: Record<string, string>;
  demo?: boolean;
}

export const REGISTRO_INICIAL: RegistroState = { status: "idle" };
