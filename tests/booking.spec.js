import { test } from "../fixtures/apifixtures";
import { Create_booking } from "../services/bookingServices";
import { CreateBooking } from "../payload/bookingPayload";
import { Get_booking } from "../services/getbookingService";
import { Partial_update } from "../services/partalupdateServices";
// import { GenerateToken } from "../utls/tokenManager";
import { PartialUpdate } from "../payload/partialPayload";
import { Full_update } from "../services/fullupdateService";
import { Fullupdate } from "../payload/fullupdatePayload";
import { Delete } from "../services/deletebookingServices";
import { expect } from "@playwright/test";

test("Booking_FLow", async ({ request, token }) => {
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

  // const token = await GenerateToken(request);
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

  //Fullupdate
  const response2 = await Full_update(request, bookingId, token, Fullupdate);
  expect(response2.status()).toBe(200);

  const fullupdate = await response2.json();
  console.log(fullupdate);
  expect(fullupdate.firstname).toBe(Fullupdate.firstname);
  expect(fullupdate.lastname).toBe(Fullupdate.lastname);
  expect(fullupdate.totalprice).toBe(Fullupdate.totalprice);
  expect(fullupdate.depositpaid).toBe(Fullupdate.depositpaid);
  expect(fullupdate.firstname).toBe(Fullupdate.firstname);
  expect(fullupdate.bookingdates.checkin).toBe(Fullupdate.bookingdates.checkin);
  expect(fullupdate.bookingdates.checkout).toBe(
    Fullupdate.bookingdates.checkout,
  );
  expect(fullupdate.additionalneeds).toBe(Fullupdate.additionalneeds);

  // Delete API
  const response3 = await Delete(request, bookingId, token);

  expect(response3.status()).toBe(201);

  const deleteBody = await response3.text();
  expect(deleteBody).toBe("Created");

  // Verify booking is deleted
  const getDeletedBooking = await Get_booking(request, bookingId);
  expect(getDeletedBooking.status()).toBe(404);
});
