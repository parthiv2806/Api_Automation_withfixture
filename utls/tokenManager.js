import { AuthPayload } from "../payload/authPayload";
import { AuthFunction } from "../services/authServices";

export async function GenerateToken(request) {
  const response = await AuthFunction(request, AuthPayload);

  const body = await response.json();

  return body.token;
}