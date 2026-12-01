type ItemID = string | number;
type ItemCategory = "electronics" | "books" | "personal";

enum ItemStatus {
  Lost = "LOST",
  Found = "FOUND",
  Returned = "RETURNED",
}

const campusName: string = "Midnight Campus";
const maxRescueHours: number = 6;
const isNightShift = true;
let activeVolunteers = 4;

interface LostItem {
  id: ItemID;
  name: string;
  category: ItemCategory;
  status: ItemStatus;
  description?: string;
  readonly reportedAt: Date;
}

const laptop: LostItem = {
  id: 101,
  name: "Silver Laptop",
  category: "electronics",
  status: ItemStatus.Lost,
  description: "Has an ASU sticker on the lid",
  reportedAt: new Date("2026-12-01T00:15:00"),
};

const algorithmsBook: LostItem = {
  id: "BK-204",
  name: "Introduction to Algorithms",
  category: "books",
  status: ItemStatus.Found,
  reportedAt: new Date("2026-12-01T00:45:00"),
};

function reportItem(
  name: string,
  category: ItemCategory,
  id: ItemID,
  status: ItemStatus = ItemStatus.Lost,
  description?: string,
): LostItem {
  return {
    id,
    name,
    category,
    status,
    ...(description ? { description } : {}),
    reportedAt: new Date(),
  };
}

function findItem(items: LostItem[], id: ItemID): LostItem | undefined {
  return items.find((item) => item.id === id);
}


const reportedItems: LostItem[] = [laptop, algorithmsBook];
const location: [string, number] = ["Engineering Building B", 402];
console.log(`Last seen at: ${location[0]}, Room ${location[1]}`);

function formatItemID(id: ItemID): string {
  if (typeof id === "number") {
    return `Numeric Tag #${id.toString().padStart(4, "0")}`;
  }
  return `Barcode [${id.toUpperCase()}]`;
}

const newKeys = reportItem("Keys", "personal", 305);
reportedItems.push(newKeys);
console.log("Found Item:", findItem(reportedItems, "BK-204"));

console.log(formatItemID(101));
console.log(formatItemID("bk-204"));

function wrapInResponse<T>(data: T): { success: boolean; data: T } {
  return {
    success: true,
    data,
  };
}

console.log("wrapInResponse<LostItem>:", wrapInResponse<LostItem>(laptop));
console.log(
  "wrapInResponse<LostItem[]>",
  wrapInResponse<LostItem[]>(reportedItems),
);


const statusPatch: Partial<LostItem> = {
  status: ItemStatus.Returned,
  description: "Returned to owner",
};

function updateItem(
  existingItem: LostItem,
  updates: Partial<LostItem>,
): LostItem {
  return {
    ...existingItem,
    ...updates,
    reportedAt: existingItem.reportedAt,
  };
}

const updatedLaptop = updateItem(laptop, statusPatch);
console.log("Updated Item:", updatedLaptop);


class RescueTeam {
  readonly teamName: string;
  private items: LostItem[] = [];

  constructor(teamName: string) {
    this.teamName = teamName;
  }

  addItem(item: LostItem): void {
    this.items.push(item);
    console.log(`${this.teamName}: Added "${item.name}"`);
  }

  displayAllItems(): void {
    console.log(`${this.teamName} Items:`);
    this.items.forEach((item) => {
      console.log(`${item.id} - ${item.name} (${item.status})`);
    });
  }
}

const nightWatch = new RescueTeam("Midnight");
nightWatch.addItem(algorithmsBook);
nightWatch.displayAllItems();

export {};