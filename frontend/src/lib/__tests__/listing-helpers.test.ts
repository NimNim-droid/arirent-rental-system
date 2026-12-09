import { describe, expect, it } from "vitest";
import {
  buildPropertiesCatalogUrl,
  computeListingTotals,
  countActiveListingFilters,
  extractFeaturedVacantRooms,
  extractPrimaryLandlordContact,
  filterPropertiesByQuickMode,
  formatMoveInTerms,
  formatPropertyRentSummary,
  formatRoomLabel,
  normalizeExternalUrl,
  parseCatalogTabParam,
  parseQuickModeParam,
  sanitizePhoneHref,
  sortPublicRooms,
} from "@/components/features/listings/listing-helpers";
import { isHouseUnitLabel } from "@/lib/formatters";
import type { PublicProperty, PublicRoom } from "@/lib/types";

function makeRoom(overrides: Partial<PublicRoom> = {}): PublicRoom {
  return {
    id: "room-1",
    property_id: "prop-1",
    room_number: "101",
    rent: 7500,
    status: "vacant",
    is_available: true,
    capacity: 1,
    floor_area: 18,
    amenities: [],
    advance_months: 1,
    deposit_months: 1,
    move_in_total: 15000,
    cover_photo_url: null,
    photos: [],
    ...overrides,
  };
}

function makeProperty(overrides: Partial<PublicProperty> = {}): PublicProperty {
  return {
    id: "prop-1",
    name: "AriRent Maple Suites",
    city: "Makati",
    address: "120 Chino Roces Ave",
    amenities: [],
    listed_rooms_count: 2,
    available_rooms_count: 1,
    starting_rent: 7500,
    cover_photo_url: null,
    photos: [],
    rooms: [makeRoom()],
    ...overrides,
  };
}

describe("listing-helpers", () => {
  it("normalizes external URLs and strips empty values", () => {
    expect(normalizeExternalUrl("m.me/arirent")).toBe("https://m.me/arirent");
    expect(normalizeExternalUrl("https://m.me/arirent")).toBe("https://m.me/arirent");
    expect(normalizeExternalUrl("   ")).toBeNull();
    expect(normalizeExternalUrl(null)).toBeNull();
  });

  it("sanitizes phone numbers for tel/sms links", () => {
    expect(sanitizePhoneHref("+63 (917) 222-3333")).toBe("+639172223333");
    expect(sanitizePhoneHref("no digits")).toBeNull();
  });

  it("filters properties accurately by quick discovery mode", () => {
    const soloBuilding = makeProperty({
      id: "p1",
      available_rooms_count: 1,
      rooms: [makeRoom({ id: "r1", capacity: 1, is_available: true })],
    });
    const sharedBuilding = makeProperty({
      id: "p2",
      available_rooms_count: 1,
      rooms: [makeRoom({ id: "r2", capacity: 3, is_available: true })],
    });
    const fullBuilding = makeProperty({
      id: "p3",
      available_rooms_count: 0,
      rooms: [makeRoom({ id: "r3", capacity: 1, is_available: false, status: "occupied" })],
    });

    const all = [soloBuilding, sharedBuilding, fullBuilding];

    // Full buildings (0 vacant rooms) are excluded across all public discovery modes
    expect(filterPropertiesByQuickMode(all, "all").map((p) => p.id)).toEqual(["p1", "p2"]);
    expect(filterPropertiesByQuickMode(all, "vacant").map((p) => p.id)).toEqual(["p1", "p2"]);
    expect(filterPropertiesByQuickMode(all, "solo").map((p) => p.id)).toEqual(["p1"]);
    expect(filterPropertiesByQuickMode(all, "shared").map((p) => p.id)).toEqual(["p2"]);
  });

  it("extracts vacant featured rooms with photos ranked first, then lowest rent", () => {
    const properties = [
      makeProperty({
        id: "p1",
        cover_photo_url: null,
        rooms: [
          makeRoom({ id: "r-cheap-no-photo", rent: 5000, is_available: true }),
          makeRoom({ id: "r-occupied", rent: 4000, is_available: false, status: "occupied" }),
        ],
      }),
      makeProperty({
        id: "p2",
        cover_photo_url: "https://example.com/building.jpg",
        rooms: [
          makeRoom({ id: "r-photo-higher", rent: 9000, is_available: true }),
          makeRoom({
            id: "r-photo-lower",
            rent: 6800,
            cover_photo_url: "https://example.com/room.jpg",
            is_available: true,
          }),
        ],
      }),
    ];

    const featured = extractFeaturedVacantRooms(properties, 6);
    expect(featured.map((f) => f.room.id)).toEqual([
      "r-photo-lower",
      "r-photo-higher",
      "r-cheap-no-photo",
    ]);
    expect(featured[1].previewPhotoUrl).toBe("https://example.com/building.jpg");
  });

  it("computes real portfolio totals and picks primary configured landlord contact", () => {
    const properties = [
      makeProperty({ id: "p1", listed_rooms_count: 5, available_rooms_count: 2 }),
      makeProperty({
        id: "p2",
        name: "AriRent Cedar",
        listed_rooms_count: 8,
        available_rooms_count: 3,
        contact_name: "Ana Reyes",
        contact_phone: "0917-555-0199",
        messenger_url: "m.me/arirentcedar",
      }),
    ];

    expect(computeListingTotals(properties, 2)).toEqual({
      totalBuildings: 2,
      totalVacant: 5,
      totalListedRooms: 13,
      citiesCount: 2,
    });

    const contact = extractPrimaryLandlordContact(properties);
    expect(contact?.propertyId).toBe("p2");
    expect(contact?.contactName).toBe("Ana Reyes");
    expect(contact?.messengerUrl).toBe("https://m.me/arirentcedar");
  });

  it("parses URL params, builds catalog URLs, and counts active filters accurately", () => {
    expect(parseQuickModeParam("vacant")).toBe("vacant");
    expect(parseQuickModeParam("invalid")).toBe("all");
    expect(parseCatalogTabParam("rooms")).toBe("rooms");
    expect(parseCatalogTabParam(null)).toBe("buildings");

    expect(
      buildPropertiesCatalogUrl({
        q: "Makati",
        mode: "vacant",
        city: "all",
        maxRent: "12000",
        tab: "rooms",
      })
    ).toBe("/properties?q=Makati&mode=vacant&max_rent=12000&tab=rooms");

    expect(buildPropertiesCatalogUrl({ mode: "all", city: "all", tab: "buildings" })).toBe(
      "/properties"
    );

    expect(
      countActiveListingFilters({
        quickMode: "solo",
        searchInput: "Maple",
        city: "Makati",
        maxRent: "",
        capacity: "1",
      })
    ).toBe(4);
  });

  it("formats building rent as exact price or en-dash range across open rooms", () => {
    const singlePrice = makeProperty({
      rooms: [makeRoom({ id: "r1", rent: 9000, is_available: true })],
    });
    const samePrices = makeProperty({
      rooms: [
        makeRoom({ id: "r1", rent: 9000, is_available: true }),
        makeRoom({ id: "r2", rent: 9000, is_available: true }),
      ],
    });
    const variedPrices = makeProperty({
      rooms: [
        makeRoom({ id: "r1", rent: 6500, is_available: true }),
        makeRoom({ id: "r2", rent: 9000, is_available: true }),
        makeRoom({ id: "r3", rent: 4000, is_available: false, status: "occupied" }),
      ],
    });
    const fallbackOnly = makeProperty({ rooms: [], starting_rent: 7200 });

    expect(formatPropertyRentSummary(singlePrice)).toBe("₱9,000");
    expect(formatPropertyRentSummary(samePrices)).toBe("₱9,000");
    expect(formatPropertyRentSummary(variedPrices)).toBe("₱6,500–₱9,000");
    expect(formatPropertyRentSummary(fallbackOnly)).toBe("₱7,200");
  });

  it("formats room and unit labels without duplicating the Room prefix", () => {
    expect(formatRoomLabel("Room 1")).toBe("Room 1");
    expect(formatRoomLabel("room 204")).toBe("room 204");
    expect(formatRoomLabel("Unit 3B")).toBe("Unit 3B");
    expect(formatRoomLabel("Studio A")).toBe("Studio A");
    expect(formatRoomLabel("Blk 4 Lot 12")).toBe("Blk 4 Lot 12");
    expect(formatRoomLabel("House 2")).toBe("House 2");
    expect(formatRoomLabel("Whole House")).toBe("Whole House");
    expect(formatRoomLabel("Door A")).toBe("Door A");
    expect(formatRoomLabel("Unit 3 Room Blk 4 Lot 12")).toBe("Unit 3 Room Blk 4 Lot 12");
    expect(formatRoomLabel("2")).toBe("Room 2");
    expect(formatRoomLabel(" 101 ")).toBe("Room 101");
    expect(formatRoomLabel("")).toBe("Unit");
  });

  it("identifies house and subdivision lot labels for the home icon", () => {
    expect(isHouseUnitLabel("Blk 4 Lot 12")).toBe(true);
    expect(isHouseUnitLabel("Whole House")).toBe(true);
    expect(isHouseUnitLabel("House 2")).toBe(true);
    expect(isHouseUnitLabel("Unit 3 Room Blk 4 Lot 12")).toBe(true);
    expect(isHouseUnitLabel("Room 101")).toBe(false);
    expect(isHouseUnitLabel("Unit 3")).toBe(false);
    expect(isHouseUnitLabel("")).toBe(false);
  });

  it("formats non-zero move-in terms and hides empty 0/0 values", () => {
    expect(formatMoveInTerms(1, 1)).toBe("1 mo advance · 1 mo deposit");
    expect(formatMoveInTerms(1, 2, { compact: true })).toBe("1 mo adv · 2 mo dep");
    expect(formatMoveInTerms(1, 1, { separator: " + " })).toBe("1 mo advance + 1 mo deposit");
    expect(formatMoveInTerms(1, 0)).toBe("1 mo advance");
    expect(formatMoveInTerms(0, 2)).toBe("2 mo deposit");
    expect(formatMoveInTerms(0, 0)).toBeNull();
    expect(formatMoveInTerms(null, undefined)).toBeNull();
  });

  it("sorts building units by availability first, then lowest rent, then natural room number", () => {
    const rooms = [
      makeRoom({ id: "occ", room_number: "1", rent: 1500, is_available: false, status: "occupied" }),
      makeRoom({ id: "r10", room_number: "10", rent: 3000, is_available: true }),
      makeRoom({ id: "r2", room_number: "2", rent: 3000, is_available: true }),
      makeRoom({ id: "r1", room_number: "Room 1", rent: 2000, is_available: true }),
    ];

    expect(sortPublicRooms(rooms).map((r) => r.id)).toEqual(["r1", "r2", "r10", "occ"]);
  });
});
