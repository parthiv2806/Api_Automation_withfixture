import { test as base } from "@playwright/test";
import { GenerateToken } from "../utls/tokenManager";
// import { Create_booking } from "../services/bookingServices";
// import { CreateBooking } from "../payload/bookingPayload";

export const test = base.extend({
  token: async ({ request }, use) => {
    const token = await GenerateToken(request);
    await use(token);
  },

//   bookingId: async ({ request }, use) => {
//     const response = await Create_booking(request, CreateBooking);
//     const body = await response.json();

//     await use(body.bookingid);
//   },
});
