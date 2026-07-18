import { test, expect } from "@playwright/test";
import { Create_booking } from "../services/bookingServices";
import { CreateBooking } from "../payload/bookingPayload";
import { Get_booking } from "../services/getbookingService";
import { Partial_update } from "../services/partalupdateServices";
import { GenerateToken } from "../utls/tokenManager";
import { PartialUpdate } from "../payload/partialPayload";

test("Booking_FLow", async ({ request }) => {
  // Create the Booking
  const response = await Create_booking(request, CreateBooking);
  expect(response.status()).toBe(200);

  const body = await response.json();
  console.log(body);
  expect(body.bookingid).toBeTruthy();

  //Booking validation
  expect(body.booking.firstname).toBe(CreateBooking.firstname);
  expect(body.booking.lastname).toBe(CreateBooking.lastname);
  expect(body.booking.totalprice).toBe(CreateBooking.totalprice);
  expect(body.booking.depositpaid).toBe(CreateBooking.depositpaid);
  expect(body.booking.bookingdates.checkin).toBe(
    CreateBooking.bookingdates.checkin,
  );
  expect(body.booking.bookingdates.checkout).toBe(
    CreateBooking.bookingdates.checkout,
  );
  expect(body.booking.additionalneeds).toBe(CreateBooking.additionalneeds);

  //booking id extract
  const bookingId = body.bookingid;

  //Get Booking
  const getResponse = await Get_booking(request, bookingId);

  expect(getResponse.status()).toBe(200);

  const getBody = await getResponse.json();

  console.log(getBody);

  //partial update

  const token = await GenerateToken(request);
  const response1 = await Partial_update(
    request,
    bookingId,
    token,
    PartialUpdate,
  );
  expect(response1.status()).toBe(200);

  const partialBody = await response1.json();
  console.log(partialBody);
  expect(partialBody.firstname).toBe(PartialUpdate.firstname);
});
