const calculator = document.querySelector("#priceCalculator");
const totalPrice = document.querySelector("#totalPrice");
const priceBreakdown = document.querySelector("#priceBreakdown");
const summaryTags = document.querySelector("#summaryTags");
const whatsappLink = document.querySelector("#whatsappLink");
const eventDate = document.querySelector("#eventDate");

const phoneNumber = "255713550069";

const partyPricing = {
  bridal: { label: "Bridal shower", base: 600000 },
  birthday: { label: "Birthday party", base: 550000 },
  baby: { label: "Baby shower", base: 550000 },
  introduction: { label: "Introduction / send-off", base: 750000 },
  corporate: { label: "Corporate mini event", base: 650000 },
  private: { label: "Private dinner / celebration", base: 600000 },
};

const portraitPricing = {
  personal: { label: "Personal portraits", base: 250000 },
  graduation: { label: "Graduation portraits", base: 250000 },
  birthdayPortrait: { label: "Birthday portraits", base: 250000 },
  maternity: { label: "Maternity portraits", base: 280000 },
  family: { label: "Family portraits", base: 300000 },
  brand: { label: "Business / brand portraits", base: 320000 },
};

const photobookPricing = {
  none: { label: "No photobook", price: 0 },
  a4: { label: "A4 photobook", price: 180000 },
  a3: { label: "A3 photobook", price: 280000 },
  magazine50: { label: "Magazine-style 50-page photobook", price: 350000 },
};

const wallPhotoPricing = {
  none: { label: "No frame or canvas", price: 0 },
  a4: { label: "A4 photo frame", price: 45000 },
  a3: { label: "A3 photo frame", price: 75000 },
  a2: { label: "A2 canvas", price: 130000 },
};

const videoPricing = {
  none: { label: "No video", price: 0 },
  reel: { label: "Short reel", price: 180000 },
  highlight: { label: "Highlight video", price: 450000 },
};

const rules = {
  party: {
    includedHours: 6,
    includedLocations: 1,
    extraHour: 80000,
    extraLocation: 100000,
  },
  portrait: {
    includedHours: 3,
    includedLocations: 1,
    includedPeople: 1,
    includedOutfits: 2,
    extraHour: 70000,
    extraLocation: 100000,
    extraPerson: 40000,
    extraOutfit: 40000,
  },
};

const formatTZS = (value) =>
  new Intl.NumberFormat("en-TZ", {
    style: "currency",
    currency: "TZS",
    maximumFractionDigits: 0,
  }).format(value);

function getCheckedValue(name) {
  return calculator.querySelector(`input[name="${name}"]:checked`)?.value;
}

function getNumber(data, key, fallback) {
  return Math.max(1, Number(data.get(key) || fallback));
}

function makeIncludedList(rows) {
  const section = document.createElement("section");
  section.className = "included-content";
  section.innerHTML = `
    <h2>What is included</h2>
    <ul></ul>
  `;

  const list = section.querySelector("ul");
  rows.forEach((row) => {
    const item = document.createElement("li");
    item.textContent = row.note ? `${row.label} ${row.note}` : row.label;
    list.appendChild(item);
  });

  return section;
}

function makeTag(text) {
  const tag = document.createElement("span");
  tag.textContent = text;
  return tag;
}

function setActivePanel(bookingType) {
  document.querySelectorAll("[data-panel]").forEach((panel) => {
    panel.classList.toggle("is-hidden", panel.dataset.panel !== bookingType);
  });
}

function partyRows(data) {
  const selected = partyPricing[String(data.get("partyType"))];
  const hours = getNumber(data, "partyHours", rules.party.includedHours);
  const locations = getNumber(data, "partyLocations", rules.party.includedLocations);
  const extraHours = Math.max(0, hours - rules.party.includedHours) * rules.party.extraHour;
  const extraLocations = Math.max(0, locations - rules.party.includedLocations) * rules.party.extraLocation;

  const rows = [
    {
      label: `${selected.label} package`,
      price: selected.base,
      note: `(includes photography coverage, ${rules.party.includedHours} hours, ${rules.party.includedLocations} location, and one-month online gallery link access)`,
    },
  ];

  if (extraHours > 0) rows.push({ label: `${hours - rules.party.includedHours} extra event hour(s)`, price: extraHours });
  if (extraLocations > 0) rows.push({ label: `${locations - rules.party.includedLocations} extra location(s)`, price: extraLocations });

  return {
    title: selected.label,
    rows,
    tags: ["Party / Mini Event", `${hours} hours`, `${locations} location(s)`],
    messageDetails: [
      `Booking type: Party / Mini Event`,
      `Event type: ${selected.label}`,
      `Coverage time: ${hours} hours`,
      `Locations: ${locations}`,
    ],
  };
}

function portraitRows(data) {
  const selected = portraitPricing[String(data.get("portraitType"))];
  const hours = getNumber(data, "portraitHours", rules.portrait.includedHours);
  const people = getNumber(data, "people", rules.portrait.includedPeople);
  const outfits = getNumber(data, "outfits", rules.portrait.includedOutfits);
  const locations = getNumber(data, "portraitLocations", rules.portrait.includedLocations);
  const extraHours = Math.max(0, hours - rules.portrait.includedHours) * rules.portrait.extraHour;
  const extraPeople = Math.max(0, people - rules.portrait.includedPeople) * rules.portrait.extraPerson;
  const extraOutfits = Math.max(0, outfits - rules.portrait.includedOutfits) * rules.portrait.extraOutfit;
  const extraLocations = Math.max(0, locations - rules.portrait.includedLocations) * rules.portrait.extraLocation;

  const rows = [
    {
      label: `${selected.label} package`,
      price: selected.base,
      note: `(includes photography coverage, ${rules.portrait.includedHours} hours, ${rules.portrait.includedLocations} location, ${rules.portrait.includedPeople} person, ${rules.portrait.includedOutfits} outfits, and one-month online gallery link access)`,
    },
  ];

  if (extraHours > 0) rows.push({ label: `${hours - rules.portrait.includedHours} extra portrait hour(s)`, price: extraHours });
  if (extraPeople > 0) rows.push({ label: `${people - rules.portrait.includedPeople} extra person/people`, price: extraPeople });
  if (extraOutfits > 0) rows.push({ label: `${outfits - rules.portrait.includedOutfits} extra outfit(s)`, price: extraOutfits });
  if (extraLocations > 0) rows.push({ label: `${locations - rules.portrait.includedLocations} extra location(s)`, price: extraLocations });

  return {
    title: selected.label,
    rows,
    tags: ["Portrait Session", `${hours} hours`, `${people} people`, `${outfits} outfits`, `${locations} location(s)`],
    messageDetails: [
      `Booking type: Portrait Session`,
      `Portrait type: ${selected.label}`,
      `Session time: ${hours} hours`,
      `People: ${people}`,
      `Outfits: ${outfits}`,
      `Locations: ${locations}`,
    ],
  };
}

function addProductRows(rows, data) {
  const photobook = photobookPricing[String(data.get("photobook"))];
  const wallPhoto = wallPhotoPricing[String(data.get("wallPhoto"))];
  const video = videoPricing[String(getCheckedValue("video"))];
  const flashDrive = data.has("flashDrive") ? 60000 : 0;
  const express = data.has("express") ? 120000 : 0;

  rows.push({ label: "One-month access to online gallery link", price: 0 });
  if (flashDrive > 0) rows.push({ label: "Flash drive copy of selected edited images", price: flashDrive });
  if (photobook.price > 0) rows.push({ label: photobook.label, price: photobook.price });
  if (wallPhoto.price > 0) rows.push({ label: wallPhoto.label, price: wallPhoto.price });
  if (video.price > 0) rows.push({ label: video.label, price: video.price });
  if (express > 0) rows.push({ label: "Express 24hr highlights", price: express });

  return {
    photobook,
    wallPhoto,
    video,
    flashDrive: flashDrive > 0 ? "Yes" : "No",
    express: express > 0 ? "Yes" : "No",
  };
}

function calculatePrice() {
  const data = new FormData(calculator);
  const bookingType = String(getCheckedValue("bookingType"));
  const date = String(data.get("eventDate") || "");
  const quote = bookingType === "portrait" ? portraitRows(data) : partyRows(data);
  const productDetails = addProductRows(quote.rows, data);
  const total = quote.rows.reduce((sum, row) => sum + row.price, 0);

  setActivePanel(bookingType);
  totalPrice.textContent = formatTZS(total);
  summaryTags.replaceChildren(...quote.tags.map(makeTag));
  priceBreakdown.replaceChildren(makeIncludedList(quote.rows));

  const message = `Hi Vivid Pixels, I would like to ask about this estimate.

${quote.messageDetails.join("\n")}
Date: ${date || "Not selected yet"}
Standard delivery: One-month online gallery link
Flash drive: ${productDetails.flashDrive}
Photobook: ${productDetails.photobook.label}
Photo frame / canvas: ${productDetails.wallPhoto.label}
Video: ${productDetails.video.label}
Express highlights: ${productDetails.express}

Estimated total: ${formatTZS(total)}

Please confirm availability and final quote.`;

  whatsappLink.href = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}

if (eventDate) {
  eventDate.min = new Date().toISOString().split("T")[0];
}

calculator.addEventListener("input", calculatePrice);
calculator.addEventListener("change", calculatePrice);

calculatePrice();
