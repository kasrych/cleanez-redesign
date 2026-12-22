# CleanEZ Pricing & Crew Dispatch Specification

> **Core UX & Operational Philosophy**
> 
> 1. **Zero Scope Overlap:** Every cleaning task belongs strictly to one layer—Base Scope (`Section 01`), Architectural Extra Spaces (`Section 02 Accordion`), Obstacle Multiplier (`Section 03`), or Specialty Interior/Extraction (`Section 04`). Clients never pay twice for the same task.
> 2. **Anti-Nickel-and-Dime Pricing:** Floor area scales in **operational bands** (not per `1 sqm`), the first Bedroom/Private Office and first Bathroom are included in the base rate, and logistics inputs (`Floors` and `Pets`) carry a **₱0 fee**.
> 3. **The 4.5-Hour On-Site Ceiling:** Minimum dispatch is always **2 Cleaners**. Whenever cumulative workload hours exceed **3.5 hours** (Residential) or **4.0 hours** (Turnover/Commercial), the dispatch engine scales up the **Cleaner Count (+1 Cleaner)** rather than occupying the client's space all day.

## 1. Master Base Rates & Section 01 Service Tiers

| Service Mode | Starting Base Rate & Minimum Config | Card 1: Standard Tier (`Included — ₱0`) | Card 2: Intensive Tier (`Upgrade Fee & Crew Impact`) | Checklist Modal Trigger |
| --- | --- | --- | --- | --- |
| **Residential Cleaning** | **₱1,500**

*(Covers 20–40 sqm, 0–1 BR, 1 Bath, 1 Floor, 0 Pets)* | **Standard Upkeep (`₱0`)**

Routine surface dusting, floor vacuuming & mopping, kitchen & appliance exterior wipe-down, bed making, and standard bathroom sanitization. | **Full Deep Clean (`+₱800`)**

Includes all Standard Upkeep tasks plus hand-scrubbed tile grout & bathroom scale, baseboards, window tracks, ceiling fans, AC vents, and under movable furniture.

• *Dispatch Impact:* `+1.0 hr` workload (or `+1 Cleaner` if duration exceeds 3.5 hrs). | `CleanEZ Residential Cleaning Checklist` |
| **Move-In / Move-Out** | **₱2,800**

*(Covers 20–40 sqm, 0–1 BR, 1 Bath, 1 Floor, Bare Unit)* | **Standard Turnover Clean (`₱0`)**

Full-unit sanitization for newly vacated or handover-ready spaces. Includes inside built-in cabinets, drawers, wardrobes, baseboards, and floor scrubbing. | **Post-Renovation Turnover (`+₱1,200`)**

Heavy-duty removal of fine construction dust, paint splatters, grout haze, and contractor debris using industrial HEPA vacuums.

• *Dispatch Impact:* Automatically adds **`+1 Cleaner`** (minimum 3 Cleaners). | `CleanEZ Move-In / Move-Out Checklist` |
| **Commercial Cleaning** | **₱2,200**

*(Covers 30–50 sqm, 0–1 Private Office, 1 Restroom, 1 Floor)* | **Workspace Upkeep (`₱0`)**

Routine maintenance covering workstations, reception areas, common walkways, high-touch surface disinfection, trash removal, and standard restroom sanitization. | **Commercial Deep Sanitization (`+₱1,500`)**

Intensive facility reset including rotary floor machine scrubbing, tile grout detailing, high ceiling & air vent dusting, baseboard wiping, and full washroom descaling.

• *Dispatch Impact:* Automatically adds **`+1 Cleaner`** (minimum 3 Cleaners). | `CleanEZ Commercial Facility Checklist` |

## 2. Section 02: Space Details, Steppers & Floor Area Slider Bands

### A. 2-Tab Property Type Segmented Control

- **Residential Cleaning:** `Condo / Apartment` (Default) | `Residential House`
- **Move-In / Move-Out:** `Condo / Apartment` (Default) | `Residential House`
- **Commercial Cleaning:** `Office / Studio` (Default) | `Retail / Commercial Space`

### B. Stepper Pricing & Dispatch Rules

| Stepper Control | Applies To | Default / Min | Price Impact | Crew & Logistics Impact |
| --- | --- | --- | --- | --- |
| **Bedrooms** | Residential, Move-In / Out | Default: `1` (Min: `0`) | `0–1 BR`: **₱0**

`2+ BR`: **+₱200** per extra BR | `+15–20 mins` workload per extra bedroom for interior doors, windows, and closets. |
| **Private Offices** | Commercial | Default: `1` (Min: `0`) | `0–1 Room`: **₱0**

`2+ Rooms`: **+₱250** per extra room | `+20 mins` workload per enclosed office/treatment room. |
| **Bathrooms / Restrooms** | All 3 Services | Default: `1`

(Min: `1`) | `0–1 Bath`: **₱0**

`2+ Baths`: **+₱350** per extra bath | `+30 mins` workload per extra bathroom. **3+ Bathrooms** automatically triggers **`+1 Cleaner`**. |
| **Floors** | All 3 Services | Default: `1` (Min: `1`) | **₱0 (Free Logistics Input)** | If `Floors ≥ 2` and `Floor Area > 100 sqm`, enforces a **minimum of 3 Cleaners** to split upstairs/downstairs equipment. |
| **Pets** | Residential Only | Default: `0` (Min: `0`) | **₱0 (Free Logistics Input)** | Flags dispatch to assign non-allergic crew, pack pet-safe enzymatic cleaners, and follow closed-door entry protocol. |

### C. Hybrid Floor Area Slider: Operational Pricing & Base Crew Bands

- **Residential & Move-In / Move-Out Scale Tick Labels:** `20 sqm` · `75 sqm` · `130 sqm` · `190 sqm` · `250+ sqm`
- **Commercial Scale Tick Labels:** `30 sqm` · `150 sqm` · `270 sqm` · `385 sqm` · `500+ sqm`

#### 1. Residential Cleaning — Floor Area Bands

| Floor Area Band | Sqm Band Adder | Total Base Rate (w/ 1 BR, 1 Bath) | Recommended Base Crew | Base Duration |
| --- | --- | --- | --- | --- |
| **20 – 40 sqm** *(Base)* | **+₱0** | ₱1,500 | **2 Cleaners** | `~2 hrs` |
| **41 – 65 sqm** | **+₱350** | ₱1,850 | **2 Cleaners** | `~2.5 hrs` |
| **66 – 95 sqm** | **+₱700** | ₱2,200 | **2 Cleaners** | `~3 hrs` |
| **96 – 130 sqm** | **+₱1,100** | ₱2,600 | **2 Cleaners** | `~3.5 hrs` |
| **131 – 180 sqm** | **+₱1,600** | ₱3,100 | **3 Cleaners** | `~3.5 to 4 hrs` |
| **181 – 250 sqm** | **+₱2,200** | ₱3,700 | **4 Cleaners** | `~4 to 4.5 hrs` |
| **Over 250 sqm (`250+`)** | **Custom Quote** | `Custom Quote` (`₱0 Due Today`) | **Custom Crew Assessment** | *2-Hr Proposal SLA* |

#### 2. Move-In / Move-Out — Floor Area Bands

| Floor Area Band | Sqm Band Adder | Total Base Rate (w/ 1 BR, 1 Bath) | Recommended Base Crew | Base Duration |
| --- | --- | --- | --- | --- |
| **20 – 40 sqm** *(Base)* | **+₱0** | ₱2,800 | **2 Cleaners** | `~3 hrs` |
| **41 – 65 sqm** | **+₱450** | ₱3,250 | **3 Cleaners** | `~3.5 hrs` |
| **66 – 95 sqm** | **+₱900** | ₱3,700 | **3 Cleaners** | `~4 hrs` |
| **96 – 130 sqm** | **+₱1,400** | ₱4,200 | **4 Cleaners** | `~4 hrs` |
| **131 – 180 sqm** | **+₱2,000** | ₱4,800 | **4 Cleaners** | `~4.5 hrs` |
| **181 – 250 sqm** | **+₱2,700** | ₱5,500 | **5 Cleaners** | `~4.5 to 5 hrs` |
| **Over 250 sqm (`250+`)** | **Custom Quote** | `Custom Quote` (`₱0 Due Today`) | **Custom Turnover Squad** | *2-Hr Proposal SLA* |

#### 3. Commercial Cleaning — Floor Area Bands

| Floor Area Band | Sqm Band Adder | Total Base Rate (w/ 1 Room, 1 Restroom) | Recommended Base Crew | Base Duration |
| --- | --- | --- | --- | --- |
| **30 – 50 sqm** *(Base)* | **+₱0** | ₱2,200 | **2 Cleaners** | `~2.5 hrs` |
| **51 – 100 sqm** | **+₱500** | ₱2,700 | **2 Cleaners** | `~3 hrs` |
| **101 – 175 sqm** | **+₱1,100** | ₱3,300 | **3 Cleaners** | `~3.5 hrs` |
| **176 – 250 sqm** | **+₱1,800** | ₱4,000 | **3 Cleaners** | `~4 hrs` |
| **251 – 375 sqm** | **+₱2,600** | ₱4,800 | **4 Cleaners** | `~4.5 hrs` |
| **376 – 500 sqm** | **+₱3,500** | ₱5,700 | **5 Cleaners** | `~4.5 to 5 hrs` |
| **Over 500 sqm (`500+`)** | **Custom Quote** | `Custom Quote` (`₱0 Due Today`) | **On-Site Walkthrough / Custom** | *2-Hr Proposal SLA* |

## 3. Section 02 Accordion: Additional Rooms & Facility Zones

> **Crew Dispatch Rule for Extra Rooms/Zones**
> 
> - **1 to 2 items selected:** Adds **`+0.5 hr`** to the estimated on-site duration.
> - **3 or more items selected:** Automatically adds **`+1 Cleaner`** and caps additional on-site duration so the visit stays under the 4.5-hour ceiling.

### A. Residential & Move-In / Move-Out (8 Architectural Spaces)

- **Reassurance Text:** *Kitchen, Living Area, and Dining Area are already included in your base quote — add extra spaces below.*
- **Trigger Bar:** `Have additional rooms or outdoor areas? Add them here.` (`Optional`)
    1. **Balcony** · `+₱250`
    2. **Home Office** · `+₱300`
    3. **Laundry or Service Area** · `+₱250`
    4. **Auxiliary or Dirty Kitchen** · `+₱350`
    5. **Helper's Quarters** · `+₱300`
    6. **Storage or Walk-In Closet** · `+₱200`
    7. **Family or Media Room** · `+₱350`
    8. **Carport or Garage Sweep** · `+₱300`

### B. Commercial Cleaning (8 Specialized Facility Zones)

- **Reassurance Text:** *Main work floor, customer area, reception, and standard hallways are included in your base quote — add specialized zones below.*
- **Trigger Bar:** `Have specific facility zones or areas? Add them here.` (`Optional`)
    1. **Office Pantry** · `+₱350`
    2. **Conference or Boardroom** · `+₱350`
    3. **Inventory Area** · `+₱400`
    4. **Waiting Lounge or Lobby** · `+₱300`
    5. **Outdoor Terrace or Deck** · `+₱300`
    6. **Staff Locker or Shower Area** · `+₱400`
    7. **Equipment Room** · `+₱250`
    8. **Parking Slot** · `+₱350`

## 4. Section 03: Visit Frequency vs. Unit Furnishing Condition

### A. For `Residential` & `Commercial`: Visit Frequency (4-Column Grid)

- **Heading:** `03 How often would you like us to visit?`
- **Options:**
    1. **One-Time** — `Standard Rate` (0% discount)
    2. **Weekly** — `Save 15%` (Applies `15%` to subtotal)
    3. **Bi-Weekly** *(Default Selected · `Popular`)* — `Save 10%` (Applies `10%` to subtotal)
    4. **Monthly** — `Save 5%` (Applies `5%` to subtotal)

### B. For `Move-In / Move-Out`: Unit Furnishing Condition (2-Column Grid)

- **Heading:** `03 What is the furnishing state of the unit?`
- **Options:**
    1. **Bare or Empty Unit** *(Default Selected)* — `Included in Base` (`₱0`)
        - *Microcopy:* Unfurnished space with only built-in kitchen cabinets, wardrobes, and bathroom fixtures.
        - *Crew Impact:* `+0 hrs`
    2. **Furnished or With Appliances** — `+₱500`
        - *Microcopy:* Includes surface dusting, dry vacuuming, and exterior sanitization of movable furniture, bed frames, and major appliances.
        - *Crew Impact:* Adds **`+0.5 hr`** to on-site duration (or `+1 Cleaner` if duration exceeds 4.0 hrs).

## 5. Section 04: Optional Extra Detailing (Zero-Overlap Add-On Chips)

> **Crew Dispatch Rule for Section 04 Add-Ons**
> 
> - Each selected add-on adds **`+20 to 30 mins`** of specialized interior/equipment labor.
> - Selecting **3+ combined items** across Section 02 (Extra Rooms) and Section 04 (Add-Ons) bumps the crew size by **`+1 Cleaner`**.

| Service Mode | Chip 1 | Chip 2 | Chip 3 | Chip 4 | Chip 5 | Chip 6 |
| --- | --- | --- | --- | --- | --- | --- |
| **Residential Cleaning** | `Inside Fridge Cleaning · ₱350` | `Inside Oven & Hood Degreasing · ₱400` | `Inside Cabinets & Drawers · ₱450` | `Kitchen Grease Trap Cleaning · ₱500` | `Upholstery Steam Extraction · ₱500` | `Interior Window Glass Cleaning · ₱350` |
| **Move-In / Move-Out** *(Inside cabinets already in Base!)* | `Inside Fridge Cleaning · ₱350` | `Inside Oven & Hood Degreasing · ₱400` | `Kitchen Grease Trap Cleaning · ₱500` | `Upholstery Steam Extraction · ₱500` | `Wall Spot & Adhesive Removal · ₱450` | `Interior Window & Screen Cleaning · ₱450` |
| **Commercial Cleaning** | `Inside Pantry Appliances · ₱400` | `High Glass Partition Polish · ₱500` | `Chairs & Lounge Steam Extraction · ₱600` | `Carpet Spot Shampooing · ₱800` | `High-Bay Lighting & Signage Dusting · ₱450` | `Desk Peripheral Sanitization · ₱450` |

## 6. Dynamic Inline Crew Note & Custom Quote Callout Copy

### A. Standard Instant-Quote Mode (`20–250 sqm` Res/Move-In | `30–500 sqm` Commercial)

- **Residential:** `● Recommended assignment: [2] cleaners for ~[2.5] hours (all equipment and eco-safe supplies included)`
- **Move-In / Move-Out:** `● Recommended assignment: [3] cleaners for ~[3.5] hours (heavy-duty vacuums, ladders, and supplies included)`
- **Commercial:** `● Recommended assignment: [3] cleaners for ~[3] hours (commercial-grade vacuums and floor care included)`

### B. Maxed-Out "Custom Quote" Mode (`250+ sqm` Res/Move-In | `500+ sqm` Commercial)

- **Residential (`250+ sqm`):**
    - **Title:** **Have a home over 250 sqm? We'll put together a personalized quote just for you.**
    - **Body:** Continue completing the form and select your preferred schedule. Our team will review your home's details and send your custom crew and rate proposal within 2 hours.
- **Move-In / Move-Out (`250+ sqm`):**
    - **Title:** **Turnover space over 250 sqm? We'll build a tailored crew plan for your handover.**
    - **Body:** Continue completing the form with your target move date. Our team will assess your unit's layout and send a custom turnover quote within 2 hours.
- **Commercial (`500+ sqm`):**
    - **Title:** **Managing a facility over 500 sqm? We'll prepare a custom commercial proposal.**
    - **Body:** Continue completing the form to request your preferred schedule or a free on-site walkthrough. Our commercial team will contact you shortly with a tailored rate.

## 7. Step 02 Scheduling Rules

- **Booking Window:** Starts tomorrow (minimum 24-hour advance notice; no same-day bookings) up to 6 months ahead.
- **Standard Arrival Windows (All Services):** `7:00 AM`, `8:00 AM`, `9:00 AM`, `10:00 AM`, `1:00 PM`, `2:00 PM`, `3:00 PM`, `4:00 PM`
- **After-Hours Arrival Windows (Commercial Only):** `6:00 PM`, `7:00 PM`
- **Sunday Bookings:** Available for scheduled appointments using the same arrival windows.
- **Estimated Finish Time:** Calculated dynamically as `Selected Start Time + Estimated Duration` and displayed in Step 04 (Review & Reserve).

## 8. Live Quote Calculation & Deposit Formula

1. **Base Subtotal** = Service Base Rate + Sqm Band Adder + Tier Upgrade (`Standard` / `Deep`) + Extra Steppers (`2+ BR/Rooms`, `2+ Baths`) + Furnishing State (`Move-In/Out` only)
2. **Extras Subtotal** = Sum of selected Section 02 Extra Rooms + Sum of selected Section 04 Extra Detailing Add-Ons
3. **Pre-Discount Subtotal** = Base Subtotal + Extras Subtotal
4. **Frequency Discount** = `Pre-Discount Subtotal × Discount %` (`0%` One-Time, `5%` Monthly, `10%` Bi-Weekly, `15%` Weekly) — *applies to Residential & Commercial only*
5. **Estimated Total** = `Math.round(Pre-Discount Subtotal - Frequency Discount)`
6. **Due Today (50% Deposit)** = `Math.round(Estimated Total × 0.5)` (`₱0` if Custom Quote)
7. **Balance Due After Walkthrough (50%)** = `Estimated Total - Due Today` (`Due Upon Approval` if Custom Quote)