import { describe, it } from "node:test";
import assert from "node:assert";
import { SITE_CONFIG } from "../data/site.ts";
import { CALL_PHONE, CALL_PHONE_TEXT, PHONE, PHONE_TEXT, enquiryLink, enquiryMessage } from "./enquiry.ts";

const digits = SITE_CONFIG.whatsappNumber.replace(/\D/g, "");

describe("Enquiry", () => {
  it("uses the one phone number everywhere", () => {
    assert.strictEqual(PHONE, `+${digits}`);
    assert.strictEqual(PHONE_TEXT, "+94 70 116 4056");
    assert.ok(enquiryLink().endsWith(`wa.me/${digits}`));
    assert.ok(enquiryLink({ about: "question" }).startsWith(`https://wa.me/${digits}?text=`));
  });

  it("formats the second, calls-only number the same way", () => {
    assert.strictEqual(CALL_PHONE, "+94717448391");
    assert.strictEqual(CALL_PHONE_TEXT, "+94 71 744 8391");
  });

  it("asks about dates once both are chosen", () => {
    assert.strictEqual(
      enquiryMessage({ about: "dates", arrive: "2027-01-05", leave: "2027-01-08", guests: 2 }),
      "Hello, is Lake View Villa Tangalle free from 5 January 2027 to 8 January 2027 for 2 guests?"
    );
  });

  it("falls back to availability when a date is missing", () => {
    assert.strictEqual(
      enquiryMessage({ about: "dates", arrive: "", leave: "", guests: 1 }),
      "Hello, I would like to check availability at Lake View Villa Tangalle for 1 guest."
    );
  });

  it("encodes the message into the link", () => {
    const url = new URL(enquiryLink({ about: "place", place: "Rekawa & Turtle Beach" }));
    assert.strictEqual(
      url.searchParams.get("text"),
      "Hello, I would like to stay at Lake View Villa Tangalle and visit Rekawa & Turtle Beach."
    );
  });

  it("leaves out empty lines of a stay enquiry", () => {
    assert.strictEqual(
      enquiryMessage({ about: "stay", checkIn: "2027-01-05", checkOut: "2027-01-08", guests: 3 }),
      "Hi! I'd like to enquire about a stay at Lake View Villa Tangalle.\nCheck-in: 2027-01-05\nCheck-out: 2027-01-08\nGuests: 3"
    );
  });
});
