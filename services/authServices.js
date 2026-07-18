export async function AuthFunction(request, payload) {
  const response = await request.post(
    "https://restful-booker.herokuapp.com/auth",
    {
      data: payload,
    }
  );

  return response;
}