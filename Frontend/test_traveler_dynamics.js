// Verification suite for Traveler Dynamics selection logic

function determineTravelerType(adults, children, infants, currentType, isManual) {
  const total = adults + children + infants;

  // 1. Zero traveler condition: Remove any selection, clear manual flag
  if (total === 0) {
    return { type: null, isManual: false };
  }

  // 2. Preserve valid manual selection if conditions remain valid
  if (isManual && currentType) {
    if (currentType === 'solo' && adults === 1 && children === 0 && infants === 0) {
      return { type: 'solo', isManual: true };
    }
    if (currentType === 'couple' && adults === 2 && children === 0 && infants === 0) {
      return { type: 'couple', isManual: true };
    }
    if (currentType === 'family' && total >= 2) {
      return { type: 'family', isManual: true };
    }
    if (currentType === 'friends' && total >= 2) {
      return { type: 'friends', isManual: true };
    }
  }

  // 3. Automatic classification rules:
  // 1 adult, 0 children, 0 infants -> Automatically select Solo Traveler
  if (adults === 1 && children === 0 && infants === 0) {
    return { type: 'solo', isManual: false };
  }

  // 2 adults, 0 children, 0 infants -> Automatically select Couple
  if (adults === 2 && children === 0 && infants === 0) {
    return { type: 'couple', isManual: false };
  }

  // If children or infants are present -> Suggest Family with Kids
  if (children > 0 || infants > 0) {
    return { type: 'family', isManual: false };
  }

  // 3 or more adults without children or infants:
  // Do NOT automatically select Friends / Group. Allow the user to select their actual travel type.
  if (adults >= 3 && children === 0 && infants === 0) {
    return { type: null, isManual: false };
  }

  return { type: null, isManual: false };
}

class TravelerStateManager {
  constructor(initialAdults = 2, initialChildren = 0, initialInfants = 0, initialType = 'couple', isManual = false) {
    this.adults = initialAdults;
    this.children = initialChildren;
    this.infants = initialInfants;
    this.type = initialType;
    this.isManual = isManual;
  }

  get total() {
    return this.adults + this.children + this.infants;
  }

  get buttonsDisabled() {
    return this.total === 0;
  }

  setAdults(count) {
    this.adults = Math.max(0, count);
    const res = determineTravelerType(this.adults, this.children, this.infants, this.type, this.isManual);
    this.type = res.type;
    this.isManual = res.isManual;
  }

  setChildren(count) {
    this.children = Math.max(0, count);
    const res = determineTravelerType(this.adults, this.children, this.infants, this.type, this.isManual);
    this.type = res.type;
    this.isManual = res.isManual;
  }

  setInfants(count) {
    this.infants = Math.max(0, count);
    const res = determineTravelerType(this.adults, this.children, this.infants, this.type, this.isManual);
    this.type = res.type;
    this.isManual = res.isManual;
  }

  selectType(newType) {
    if (this.total === 0) return;
    this.type = newType;
    this.isManual = true;

    if (newType === 'solo') {
      if (this.adults !== 1 || this.children !== 0 || this.infants !== 0) {
        this.adults = 1;
        this.children = 0;
        this.infants = 0;
      }
    } else if (newType === 'couple') {
      if (this.adults !== 2 || this.children !== 0 || this.infants !== 0) {
        this.adults = 2;
        this.children = 0;
        this.infants = 0;
      }
    } else if (newType === 'family') {
      if (this.total < 2) {
        this.adults = Math.max(1, this.adults);
        this.children = Math.max(1, this.children);
      }
    } else if (newType === 'friends') {
      if (this.total < 2) {
        this.adults = 2;
      }
    }
  }
}

console.log("=" .repeat(65));
console.log("TESTING TRAVELER DYNAMICS SELECTION LOGIC (8 SCENARIOS)");
console.log("=" .repeat(65));

// SCENARIO 1: Add 1 adult -> Solo Traveler selected.
const s1 = new TravelerStateManager(0, 0, 0, null, false);
s1.setAdults(1);
console.log("\n[SCENARIO 1] Add 1 adult (1A, 0C, 0Inf):");
console.log(`  -> Selected Type: ${s1.type}, Buttons Disabled: ${s1.buttonsDisabled}`);
if (s1.type !== 'solo') throw new Error("Scenario 1 Failed!");

// SCENARIO 2: Add 2 adults -> Couple selected.
const s2 = new TravelerStateManager(1, 0, 0, 'solo', false);
s2.setAdults(2);
console.log("\n[SCENARIO 2] Add 2 adults (2A, 0C, 0Inf):");
console.log(`  -> Selected Type: ${s2.type}, Buttons Disabled: ${s2.buttonsDisabled}`);
if (s2.type !== 'couple') throw new Error("Scenario 2 Failed!");

// SCENARIO 3: Add 3 adults -> No automatic Friends / Group selection.
const s3 = new TravelerStateManager(2, 0, 0, 'couple', false);
s3.setAdults(3);
console.log("\n[SCENARIO 3] Add 3 adults without manual choice (3A, 0C, 0Inf):");
console.log(`  -> Selected Type: ${s3.type} (Expected: null), Buttons Disabled: ${s3.buttonsDisabled}`);
if (s3.type !== null) throw new Error("Scenario 3 Failed: Automatic selection occurred!");

// SCENARIO 4: Add 3 adults -> User can manually select Family with Kids or Friends / Group.
console.log("\n[SCENARIO 4] Add 3 adults -> User manually selects type:");
s3.selectType('family');
console.log(`  -> After manually selecting 'family': Selected Type: ${s3.type}, Total: ${s3.total}`);
if (s3.type !== 'family' || s3.total !== 3) throw new Error("Scenario 4 (Family) Failed!");

s3.selectType('friends');
console.log(`  -> After manually selecting 'friends': Selected Type: ${s3.type}, Total: ${s3.total}`);
if (s3.type !== 'friends' || s3.total !== 3) throw new Error("Scenario 4 (Friends) Failed!");

// SCENARIO 5: Set all traveler counts to 0 -> No option selected and all dynamics buttons disabled.
const s5 = new TravelerStateManager(2, 1, 0, 'family', true);
s5.setAdults(0);
s5.setChildren(0);
s5.setInfants(0);
console.log("\n[SCENARIO 5] Set all traveler counts to 0 (0A, 0C, 0Inf):");
console.log(`  -> Total: ${s5.total}, Selected Type: ${s5.type} (Expected: null), Buttons Disabled: ${s5.buttonsDisabled}`);
if (s5.total !== 0 || s5.type !== null || !s5.buttonsDisabled) throw new Error("Scenario 5 Failed!");

// SCENARIO 6: Add 1 adult after zero -> Solo Traveler selected.
s5.setAdults(1);
console.log("\n[SCENARIO 6] Add 1 adult after zero (1A, 0C, 0Inf):");
console.log(`  -> Total: ${s5.total}, Selected Type: ${s5.type}, Buttons Disabled: ${s5.buttonsDisabled}`);
if (s5.type !== 'solo' || s5.buttonsDisabled) throw new Error("Scenario 6 Failed!");

// SCENARIO 7: Add children -> Family with Kids can be selected.
const s7 = new TravelerStateManager(2, 0, 0, 'couple', false);
s7.setChildren(1);
console.log("\n[SCENARIO 7] Add children (2A, 1C, 0Inf):");
console.log(`  -> Selected Type: ${s7.type} (Expected: family)`);
if (s7.type !== 'family') throw new Error("Scenario 7 Failed: Family not suggested!");
s7.selectType('friends'); // User can choose another type
console.log(`  -> User manually chooses 'friends': ${s7.type}`);
if (s7.type !== 'friends') throw new Error("Scenario 7 Failed: Manual override blocked!");

// SCENARIO 8: Change traveler counts after manual selection -> No unexpected automatic selection.
console.log("\n[SCENARIO 8] Change traveler counts after manual selection:");
const s8 = new TravelerStateManager(3, 0, 0, null, false);
s8.selectType('family'); // 3 adults manually designated as family
console.log(`  -> Initially 3 adults manual 'family': Type = ${s8.type}`);
s8.setAdults(4); // increment to 4 adults
console.log(`  -> Incremented to 4 adults: Type = ${s8.type} (Expected: family preserved)`);
if (s8.type !== 'family') throw new Error("Scenario 8 (Family preservation) Failed!");

s8.selectType('friends'); // manually select friends
s8.setAdults(5); // increment to 5 adults
console.log(`  -> Incremented to 5 adults after 'friends': Type = ${s8.type} (Expected: friends preserved)`);
if (s8.type !== 'friends') throw new Error("Scenario 8 (Friends preservation) Failed!");

s8.setChildren(1); // add a child to friends group
console.log(`  -> Added 1 child to friends group (5A, 1C): Type = ${s8.type} (Expected: friends preserved)`);
if (s8.type !== 'friends') throw new Error("Scenario 8 (Group with child preserved) Failed!");

console.log("\n" + "=" .repeat(65));
console.log("ALL 8 SCENARIOS PASSED WITH 100% SUCCESS!");
console.log("=" .repeat(65));

