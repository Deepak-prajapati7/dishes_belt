"use client";

import * as React from "react";
import { ArrowLeft, CakeSlice, Check, CreditCard, Drumstick, Leaf, Lock, Minus, Plus, ShoppingBag, Sparkles, Trash2, UtensilsCrossed, X } from "lucide-react";
import SushiConveyorMenu from "@/components/ui/sushi-conveyor-menu";
import type { ConveyorDish } from "@/components/ui/sushi-conveyor-menu";

const REAL_FOOD = (name: string) => `/dishes/real/${name}.webp`;

export type DishCategory = "all" | "veg" | "non-veg" | "desserts";

export interface MenuDish extends ConveyorDish {
  category: Exclude<DishCategory, "all">;
}

export const ALL_MENU_DISHES: MenuDish[] = [
  // Veg (8)
  {
    id: "falafel-bowl",
    name: "Crispy Falafel",
    price: "$5.50",
    tier: 1,
    category: "veg",
    description: "Herb-spiced chickpea fritters fried golden and served with tahini.",
    details: ["Veg", "Plant protein", "Contains sesame"],
    image: REAL_FOOD("falafel-bowl"),
  },
  {
    id: "garden-salad",
    name: "Garden Crouton Salad",
    price: "$6.50",
    tier: 2,
    category: "veg",
    description: "Mixed baby greens, cherry tomatoes, cucumber, and crisp garlic croutons.",
    details: ["Veg", "Fresh & crisp", "Light dressing"],
    image: REAL_FOOD("garden-salad"),
  },
  {
    id: "greek-feta-salad",
    name: "Greek Feta Salad",
    price: "$7.50",
    tier: 2,
    category: "veg",
    description: "Sweet cherry tomatoes, Kalamata olives, red onion, and creamy feta cubes.",
    details: ["Veg", "Mediterranean", "Contains dairy"],
    image: REAL_FOOD("greek-feta-salad"),
  },
  {
    id: "spinach-avocado-salad",
    name: "Spinach & Avocado Salad",
    price: "$8.00",
    tier: 3,
    category: "veg",
    description: "Tender baby spinach tossed with ripe Hass avocado slices and cherry tomatoes.",
    details: ["Veg", "Gluten-free", "Healthy fats"],
    image: REAL_FOOD("spinach-avocado-salad"),
  },
  {
    id: "avocado-egg-toast",
    name: "Avocado Egg Toast",
    price: "$8.50",
    tier: 3,
    category: "veg",
    description: "Sourdough toast layered with sliced avocado, sunny egg, tomatoes, and cucumber.",
    details: ["Veg", "Brunch plate", "Contains egg"],
    image: REAL_FOOD("avocado-egg-toast"),
  },
  {
    id: "arrabiata-penne",
    name: "Spicy Arrabiata Penne",
    price: "$9.50",
    tier: 3,
    category: "veg",
    description: "Al dente penne tossed in a vibrant garlic-chili San Marzano tomato sauce.",
    details: ["Veg", "Contains wheat", "Spicy"],
    image: REAL_FOOD("arrabiata-penne"),
  },
  {
    id: "matar-paneer",
    name: "Matar Paneer",
    price: "$11.00",
    tier: 4,
    category: "veg",
    description: "Soft cottage cheese cubes and sweet green peas in a rich spiced tomato gravy.",
    details: ["Veg", "Contains dairy", "House favorite"],
    image: REAL_FOOD("matar-paneer"),
  },
  {
    id: "margherita-pizza",
    name: "Margherita Flatbread",
    price: "$12.50",
    tier: 4,
    category: "veg",
    description: "Stone-baked artisan flatbread with crushed tomatoes, mozzarella, and fresh basil.",
    details: ["Veg", "Wood-fired", "Contains dairy"],
    image: REAL_FOOD("margherita-pizza"),
  },

  // Non-Veg (9)
  {
    id: "bacon-egg-plate",
    name: "Crispy Bacon & Sunny Egg",
    price: "$7.00",
    tier: 2,
    category: "non-veg",
    description: "Smoked streaky bacon strips paired with a golden sunny-side-up egg.",
    details: ["Non-Veg", "All-day brunch", "High protein"],
    image: REAL_FOOD("bacon-egg-plate"),
  },
  {
    id: "herb-omelette",
    name: "Herb & Cheese Omelette",
    price: "$7.50",
    tier: 2,
    category: "non-veg",
    description: "Fluffy folded farm-egg omelette finished with fresh chives and parsley.",
    details: ["Non-Veg", "Gluten-free", "Contains egg"],
    image: REAL_FOOD("herb-omelette"),
  },
  {
    id: "chicken-salad",
    name: "Grilled Chicken Salad",
    price: "$10.50",
    tier: 3,
    category: "non-veg",
    description: "Herb-grilled chicken breast sliced over crisp romaine, bell peppers, and parmesan.",
    details: ["Non-Veg", "High protein", "Fresh greens"],
    image: REAL_FOOD("chicken-salad"),
  },
  {
    id: "teriyaki-chicken",
    name: "Teriyaki Chicken Bowl",
    price: "$11.50",
    tier: 4,
    category: "non-veg",
    description: "Glazed sliced chicken breast with steamed jasmine rice and crisp garden greens.",
    details: ["Non-Veg", "Balanced bowl", "Teriyaki glaze"],
    image: REAL_FOOD("teriyaki-chicken"),
  },
  {
    id: "chicken-alfredo",
    name: "Creamy Chicken Alfredo",
    price: "$12.00",
    tier: 4,
    category: "non-veg",
    description: "Silky fettuccine tossed in parmesan cream sauce with seared chicken breast.",
    details: ["Non-Veg", "Contains dairy", "Rich & creamy"],
    image: REAL_FOOD("chicken-alfredo"),
  },
  {
    id: "spaghetti-bolognese",
    name: "Spaghetti Bolognese",
    price: "$12.50",
    tier: 4,
    category: "non-veg",
    description: "Slow-simmered beef ragù over al dente spaghetti, topped with fresh basil.",
    details: ["Non-Veg", "Classic Italian", "Slow simmered"],
    image: REAL_FOOD("spaghetti-bolognese"),
  },
  {
    id: "shrimp-linguine",
    name: "Garlic Shrimp Linguine",
    price: "$13.50",
    tier: 5,
    category: "non-veg",
    description: "Pan-seared garlic prawns tossed with linguine, herbs, and light butter sauce.",
    details: ["Non-Veg", "Shellfish", "Chef's pasta"],
    image: REAL_FOOD("shrimp-linguine"),
  },
  {
    id: "grilled-salmon",
    name: "Grilled Salmon & Asparagus",
    price: "$14.50",
    tier: 5,
    category: "non-veg",
    description: "Char-grilled Atlantic salmon fillet over herb basmati rice with roasted asparagus.",
    details: ["Non-Veg", "Omega-3 rich", "Gluten-free"],
    image: REAL_FOOD("grilled-salmon"),
  },
  {
    id: "ribeye-steak",
    name: "Grilled Steak & Potatoes",
    price: "$15.50",
    tier: 5,
    category: "non-veg",
    description: "Char-grilled sliced ribeye steak with rosemary and crispy golden herb potatoes.",
    details: ["Non-Veg", "Chef's cut", "Gluten-free"],
    image: REAL_FOOD("ribeye-steak"),
  },

  // Desserts (8)
  {
    id: "cookies",
    name: "Honey Butter Cookies",
    price: "$4.00",
    tier: 1,
    category: "desserts",
    description: "Warm golden shortbread cookies baked with wildflower honey and sea salt.",
    details: ["Dessert", "Freshly baked", "3 pieces"],
    image: REAL_FOOD("cookies"),
  },
  {
    id: "brownie",
    name: "Dark Fudge Brownie",
    price: "$5.50",
    tier: 2,
    category: "desserts",
    description: "Crackly-top dark chocolate brownie studded with bittersweet cocoa chunks.",
    details: ["Dessert", "70% dark cocoa", "Contains dairy"],
    image: REAL_FOOD("brownie"),
  },
  {
    id: "berry-yogurt-bowl",
    name: "Kiwi & Berry Granola Bowl",
    price: "$6.50",
    tier: 2,
    category: "desserts",
    description: "Creamy Greek yogurt with crunchy toasted granola, kiwi, banana, strawberries, and blueberries.",
    details: ["Dessert", "Fresh fruit", "Probiotic"],
    image: REAL_FOOD("berry-yogurt-bowl"),
  },
  {
    id: "tropical-fruit-bowl",
    name: "Tropical Fruit & Berry Bowl",
    price: "$7.00",
    tier: 2,
    category: "desserts",
    description: "Chilled sweet mango cubes, raspberries, cherries, green grapes, kiwi, and crisp pear.",
    details: ["Dessert", "100% fruit", "Refreshing"],
    image: REAL_FOOD("tropical-fruit-bowl"),
  },
  {
    id: "berry-waffle",
    name: "Berry Belgian Waffle",
    price: "$7.50",
    tier: 2,
    category: "desserts",
    description: "Golden crisp Belgian waffle topped with blackberries, blueberries, cream, and citrus.",
    details: ["Dessert", "Fresh berries", "Warm"],
    image: REAL_FOOD("berry-waffle"),
  },
  {
    id: "berry-ricotta-pancakes",
    name: "Berry Ricotta Pancakes",
    price: "$8.50",
    tier: 3,
    category: "desserts",
    description: "Three fluffy golden ricotta hotcakes dusted with sugar and topped with berries.",
    details: ["Dessert", "Soft & fluffy", "3 pieces"],
    image: REAL_FOOD("berry-ricotta-pancakes"),
  },
  {
    id: "cherry-pie",
    name: "Cherry Lattice Pie",
    price: "$9.00",
    tier: 3,
    category: "desserts",
    description: "Buttery lattice-crust pie packed with glossy tart Montmorency cherries.",
    details: ["Dessert", "House bake", "Tart cherry"],
    image: REAL_FOOD("cherry-pie"),
  },
  {
    id: "waffle-sundae",
    name: "Waffle Ice Cream Sundae",
    price: "$10.50",
    tier: 4,
    category: "desserts",
    description: "Warm Belgian waffle crowned with vanilla gelato, berry compote, hazelnuts, and chocolate drizzle.",
    details: ["Dessert", "Gelato & berries", "Contains nuts"],
    image: REAL_FOOD("waffle-sundae"),
  },
  {
    id: "chocolate-cake",
    name: "Chocolate Gateau",
    price: "$14.00",
    tier: 5,
    category: "desserts",
    description: "Multi-layered Belgian chocolate sponge finished with glossy ganache.",
    details: ["Dessert", "Chef's pick", "Belgian cocoa"],
    image: REAL_FOOD("chocolate-cake"),
  },
];

// Keep belt plate counts between 8 and 10 so every plate stays large and legible on the track.
const BELT_DISH_IDS: Record<DishCategory, string[]> = {
  all: [
    "margherita-pizza",
    "spaghetti-bolognese",
    "cherry-pie",
    "avocado-egg-toast",
    "ribeye-steak",
    "berry-ricotta-pancakes",
    "shrimp-linguine",
    "greek-feta-salad",
    "waffle-sundae",
    "grilled-salmon",
  ],
  veg: ALL_MENU_DISHES.filter((d) => d.category === "veg").map((d) => d.id),
  "non-veg": ALL_MENU_DISHES.filter((d) => d.category === "non-veg").map((d) => d.id),
  desserts: ALL_MENU_DISHES.filter((d) => d.category === "desserts").map((d) => d.id),
};

const CATEGORY_META: Record<
  DishCategory,
  {
    label: string;
    eyebrow: string;
    heading: string;
    caption: string;
    count: number;
  }
> = {
  all: {
    label: "All",
    eyebrow: "Kaiten Bistro · All belts",
    heading: "Fresh dishes on a belt that keeps turning, right on the page.",
    caption: "Hover to stop the belt, flick to spin it, pick a plate to order.",
    count: ALL_MENU_DISHES.length,
  },
  veg: {
    label: "Veg",
    eyebrow: "Kaiten Bistro · Veg belt",
    heading: "Wood-fired flatbreads, hearty curries & crisp salads.",
    caption: "100% vegetarian plates rolling fresh from the kitchen.",
    count: ALL_MENU_DISHES.filter((d) => d.category === "veg").length,
  },
  "non-veg": {
    label: "Non-Veg",
    eyebrow: "Kaiten Bistro · Non-Veg belt",
    heading: "Char-grilled salmon, tender steaks & spiced meats.",
    caption: "Savoury meat and seafood plates straight from the grill.",
    count: ALL_MENU_DISHES.filter((d) => d.category === "non-veg").length,
  },
  desserts: {
    label: "Desserts",
    eyebrow: "Kaiten Bistro · Dessert belt",
    heading: "Warm brownies, flaky tarts, cakes & ice cream.",
    caption: "Handcrafted pastries and sweet plates on the dessert belt.",
    count: ALL_MENU_DISHES.filter((d) => d.category === "desserts").length,
  },
};

export const INDIAN_BELT_DISHES: ConveyorDish[] = ALL_MENU_DISHES;
export const INDIAN_BELT_LEGEND = { 1: "$4–$5.50", 2: "$6.50–$7.50", 3: "$8–$10.50", 4: "$11–$12.50", 5: "$14+" };

type CartLine = { item: ConveyorDish; qty: number };

const priceToNumber = (price: string) => Number.parseFloat(price.replace(/[^\d.]/g, "")) || 0;
const formatMoney = (n: number) => `$${n.toFixed(2)}`;

function formatCard(value: string) {
  return value.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
}

function formatExpiry(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
}

function CategoryBadge({ category }: { category: Exclude<DishCategory, "all"> }) {
  if (category === "veg") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/12 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
        <span className="size-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
        Veg
      </span>
    );
  }
  if (category === "non-veg") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/12 px-2 py-0.5 text-[10px] font-semibold text-rose-700 dark:text-rose-300">
        <span className="size-1.5 rounded-full bg-rose-600 dark:bg-rose-400" />
        Non-Veg
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-pink-500/12 px-2 py-0.5 text-[10px] font-semibold text-pink-700 dark:text-pink-300">
      <span className="size-1.5 rounded-full bg-pink-600 dark:bg-pink-400" />
      Dessert
    </span>
  );
}

function PrimaryButton({ className = "", ...props }: React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      {...props}
      className={`inline-flex items-center justify-center gap-2 rounded-xl bg-foreground px-4 py-2.5 text-sm font-semibold text-background shadow-sm outline-none transition-[transform,opacity] hover:opacity-90 active:scale-[0.99] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    />
  );
}

function FullMenuDialog({
  initialCategory,
  onClose,
  onAdd,
}: {
  initialCategory: DishCategory;
  onClose: () => void;
  onAdd: (item: MenuDish) => void;
}) {
  const [filter, setFilter] = React.useState<DishCategory>(initialCategory);
  const dialogRef = React.useRef<HTMLDivElement>(null);
  const closeRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = overflow;
      previous?.focus?.({ preventScroll: true });
    };
  }, []);

  const visibleItems = React.useMemo(
    () => (filter === "all" ? ALL_MENU_DISHES : ALL_MENU_DISHES.filter((d) => d.category === filter)),
    [filter],
  );

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4 text-foreground sm:p-6">
      <div className="absolute inset-0 bg-background/80 backdrop-blur-md" aria-hidden="true" onClick={onClose} />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="full-menu-title"
        onKeyDown={onKeyDown}
        className="relative z-10 flex max-h-[85vh] w-full max-w-3xl flex-col rounded-3xl border border-border bg-card p-5 text-card-foreground shadow-2xl sm:p-6"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close full menu"
          className="absolute right-3 top-3 inline-flex size-8 items-center justify-center rounded-full text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          <X aria-hidden="true" className="size-4" />
        </button>

        <div>
          <h2 id="full-menu-title" className="text-xl font-semibold tracking-tight">
            Kaiten Bistro · Full Menu
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Browse all {ALL_MENU_DISHES.length} dishes across Veg, Non-Veg &amp; Desserts.
          </p>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5" role="tablist" aria-label="Filter full menu">
          {(["all", "veg", "non-veg", "desserts"] as DishCategory[]).map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(cat)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-background/60 text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {CATEGORY_META[cat].label}
                <span className="tabular-nums opacity-70">{CATEGORY_META[cat].count}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 grid flex-1 grid-cols-1 gap-2.5 overflow-y-auto pr-1 sm:grid-cols-2">
          {visibleItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-3 rounded-2xl border border-border bg-background/60 p-2.5"
            >
              <span
                aria-hidden="true"
                className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-full border-2 p-1"
                style={{
                  borderColor: `var(--chart-${item.tier ?? 1})`,
                  background: "radial-gradient(circle at 35% 30%, var(--card), color-mix(in oklab, var(--card) 80%, var(--muted-foreground)))",
                }}
              >
                <img src={item.image} alt="" loading="lazy" decoding="async" className="size-full rounded-full object-cover" draggable={false} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="truncate text-sm font-medium">{item.name}</span>
                  <CategoryBadge category={item.category} />
                </div>
                <p className="mt-0.5 truncate text-xs text-muted-foreground">{item.description}</p>
                <span className="mt-1 block text-xs font-medium tabular-nums text-foreground/80">{item.price}</span>
              </div>
              <button
                type="button"
                onClick={() => onAdd(item)}
                aria-label={`Add ${item.name} to order`}
                className="grid size-8 shrink-0 place-items-center rounded-full border border-border bg-card text-foreground shadow-sm transition-colors hover:border-foreground hover:bg-foreground hover:text-background focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Plus aria-hidden="true" className="size-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CartDialog({ lines, onClose, onQty, onRemove, onPaid }: {
  lines: CartLine[];
  onClose: () => void;
  onQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onPaid: () => void;
}) {
  const dialogRef = React.useRef<HTMLDivElement>(null);
  const closeRef = React.useRef<HTMLButtonElement>(null);
  const timer = React.useRef(0);
  const [step, setStep] = React.useState<"cart" | "pay" | "paying" | "done">("cart");
  const [name, setName] = React.useState("");
  const [card, setCard] = React.useState("");
  const [expiry, setExpiry] = React.useState("");
  const [cvv, setCvv] = React.useState("");
  const [errors, setErrors] = React.useState<{ [k: string]: string }>({});
  const [paidCount, setPaidCount] = React.useState(0);

  const count = lines.reduce((sum, l) => sum + l.qty, 0);
  const total = lines.reduce((sum, l) => sum + priceToNumber(l.item.price) * l.qty, 0);

  React.useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      window.clearTimeout(timer.current);
      document.body.style.overflow = overflow;
      previous?.focus?.({ preventScroll: true });
    };
  }, []);

  const close = React.useCallback(() => {
    if (step === "paying") return;
    onClose();
  }, [step, onClose]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      close();
      return;
    }
    if (event.key !== "Tab") return;
    const nodes = [...(dialogRef.current?.querySelectorAll<HTMLElement>("button:not([disabled]), input:not([disabled]), [href]") ?? [])];
    const first = nodes[0];
    const last = nodes.at(-1);
    if (!first || !last) return;
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const next: { [k: string]: string } = {};
    if (name.trim().length < 2) next.name = "Enter the name on the card.";
    if (card.replace(/\D/g, "").length !== 16) next.card = "Enter a 16-digit card number.";
    const digits = expiry.replace(/\D/g, "");
    const month = Number(digits.slice(0, 2));
    if (digits.length !== 4 || month < 1 || month > 12) next.expiry = "Use MM/YY.";
    if (!/^\d{3,4}$/.test(cvv)) next.cvv = "3 or 4 digits.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setPaidCount(count);
    setStep("paying");
    timer.current = window.setTimeout(() => {
      onPaid();
      setStep("done");
    }, 900);
  };

  const field =
    "w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-foreground focus-visible:ring-2 focus-visible:ring-ring/30";

  const digits = card.replace(/\D/g, "");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4 text-foreground sm:p-6">
      <div className="absolute inset-0 bg-background/80 backdrop-blur-md" aria-hidden="true" onClick={close} />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        data-cart-dialog
        data-cart-step={step}
        onKeyDown={onKeyDown}
        className="relative z-10 w-full max-w-md rounded-3xl border border-border bg-card p-5 text-card-foreground shadow-2xl sm:p-6"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={close}
          aria-label="Close cart"
          disabled={step === "paying"}
          className="absolute right-3 top-3 inline-flex size-8 items-center justify-center rounded-full text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40"
        >
          <X aria-hidden="true" className="size-4" />
        </button>

        {step === "cart" && (
          <>
            <h2 id="cart-title" className="flex items-center gap-2 text-xl font-semibold tracking-tight">
              <ShoppingBag aria-hidden="true" className="size-5 text-foreground" />
              Your order
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              {count === 0 ? "No plates yet. Pick a dish from the belt." : `${count} ${count === 1 ? "plate" : "plates"} ready to pay.`}
            </p>

            {lines.length === 0 ? (
              <div className="mt-5 grid place-items-center rounded-2xl border-2 border-dashed border-border py-10 text-center">
                <UtensilsCrossed aria-hidden="true" className="size-8 text-muted-foreground/60" />
                <p className="mt-2 text-sm text-muted-foreground">Your cart is empty.</p>
              </div>
            ) : (
              <>
                <ul data-cart-lines className="mt-4 max-h-[42vh] space-y-2 overflow-y-auto pr-1">
                  {lines.map(({ item, qty }) => (
                    <li key={item.id} data-cart-line={item.id} className="flex items-center gap-3 rounded-2xl border border-border bg-background/60 p-2">
                      <span
                        aria-hidden="true"
                        className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-full border-2 p-1"
                        style={{ borderColor: `var(--chart-${item.tier ?? 1})`, background: "radial-gradient(circle at 35% 30%, var(--card), color-mix(in oklab, var(--card) 80%, var(--muted-foreground)))" }}
                      >
                        <img src={item.image} alt="" loading="lazy" decoding="async" className="size-full rounded-full object-cover" draggable={false} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium">{item.name}</span>
                        <span className="block text-xs tabular-nums text-muted-foreground">{item.price} each</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => onQty(item.id, -1)}
                          aria-label={`Remove one ${item.name}`}
                          className="grid size-7 place-items-center rounded-md border border-border text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <Minus aria-hidden="true" className="size-3.5" />
                        </button>
                        <span data-qty={item.id} className="w-6 text-center text-sm font-semibold tabular-nums">{qty}</span>
                        <button
                          type="button"
                          onClick={() => onQty(item.id, 1)}
                          aria-label={`Add one ${item.name}`}
                          className="grid size-7 place-items-center rounded-md border border-border text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <Plus aria-hidden="true" className="size-3.5" />
                        </button>
                      </span>
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        aria-label={`Remove ${item.name} from cart`}
                        className="grid size-7 place-items-center rounded-md text-muted-foreground outline-none transition-colors hover:bg-destructive/10 hover:text-destructive focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <Trash2 aria-hidden="true" className="size-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex items-center justify-between border-t border-border pt-4 text-sm">
                  <span className="text-muted-foreground">Total</span>
                  <span data-cart-total className="text-lg font-semibold tabular-nums">{formatMoney(total)}</span>
                </div>

                <PrimaryButton data-go-pay onClick={() => setStep("pay")} className="mt-4 w-full">
                  <CreditCard aria-hidden="true" className="size-4" />
                  Go to payment
                </PrimaryButton>
              </>
            )}
          </>
        )}

        {(step === "pay" || step === "paying") && (
          <form onSubmit={submit} noValidate>
            <h2 id="cart-title" className="flex items-center gap-2 text-xl font-semibold tracking-tight">
              <CreditCard aria-hidden="true" className="size-5 text-foreground" />
              Payment
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">Demo checkout. No real money moves here.</p>

            {/* Card preview */}
            <div className="mt-4 overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-zinc-900 via-zinc-800 to-neutral-900 p-4 text-zinc-100 shadow-lg">
              <div className="flex items-start justify-between">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-zinc-400">Kaiten Bistro</span>
                <UtensilsCrossed aria-hidden="true" className="size-5 text-zinc-300" />
              </div>
              <p className="mt-6 font-mono text-lg tracking-[0.18em] tabular-nums">
                {digits.length > 0 ? `${formatCard(card).padEnd(19, "•")}` : "•••• •••• •••• ••••"}
              </p>
              <div className="mt-4 flex items-end justify-between text-[11px] uppercase tracking-wider text-zinc-400">
                <span className="truncate">{name.trim() || "Card holder"}</span>
                <span className="tabular-nums">{expiry || "MM/YY"}</span>
              </div>
              <div className="mt-3 flex items-center justify-between rounded-xl bg-white/10 px-3 py-2 text-xs">
                <span className="text-zinc-300">Paying now</span>
                <span data-pay-total className="font-semibold tabular-nums">{formatMoney(total)}</span>
              </div>
            </div>

            <div className="mt-4 space-y-3">
              <label className="block">
                <span className="mb-1 block text-xs font-medium text-muted-foreground">Name on card</span>
                <input
                  data-pay-name
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex"
                  autoComplete="cc-name"
                  disabled={step === "paying"}
                  aria-invalid={!!errors.name}
                  className={field}
                />
                {errors.name && <span className="mt-1 block text-xs text-destructive">{errors.name}</span>}
              </label>
              <label className="block">
                <span className="mb-1 block text-xs font-medium text-muted-foreground">Card number</span>
                <input
                  data-pay-card
                  value={card}
                  onChange={(e) => setCard(formatCard(e.target.value))}
                  placeholder="4242 4242 4242 4242"
                  inputMode="numeric"
                  autoComplete="cc-number"
                  disabled={step === "paying"}
                  aria-invalid={!!errors.card}
                  className={`${field} font-mono tabular-nums tracking-wider`}
                />
                {errors.card && <span className="mt-1 block text-xs text-destructive">{errors.card}</span>}
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <span className="mb-1 block text-xs font-medium text-muted-foreground">Expiry</span>
                  <input
                    data-pay-expiry
                    value={expiry}
                    onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                    placeholder="MM/YY"
                    inputMode="numeric"
                    autoComplete="cc-exp"
                    disabled={step === "paying"}
                    aria-invalid={!!errors.expiry}
                    className={`${field} font-mono tabular-nums`}
                  />
                  {errors.expiry && <span className="mt-1 block text-xs text-destructive">{errors.expiry}</span>}
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs font-medium text-muted-foreground">CVV</span>
                  <input
                    data-pay-cvv
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value.replace(/\D/g, "").slice(0, 4))}
                    placeholder="123"
                    inputMode="numeric"
                    autoComplete="cc-csc"
                    disabled={step === "paying"}
                    aria-invalid={!!errors.cvv}
                    className={`${field} font-mono tabular-nums`}
                  />
                  {errors.cvv && <span className="mt-1 block text-xs text-destructive">{errors.cvv}</span>}
                </label>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setStep("cart")}
                disabled={step === "paying"}
                className="inline-flex items-center gap-1.5 rounded-xl border border-border px-3 py-2.5 text-sm font-medium text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
              >
                <ArrowLeft aria-hidden="true" className="size-4" />
                Back
              </button>
              <PrimaryButton data-pay-submit type="submit" disabled={step === "paying"} className="flex-1">
                {step === "paying" ? (
                  <>
                    <span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-background/40 border-t-background" />
                    Paying…
                  </>
                ) : (
                  <>
                    <Lock aria-hidden="true" className="size-4" />
                    Pay {formatMoney(total)}
                  </>
                )}
              </PrimaryButton>
            </div>
          </form>
        )}

        {step === "done" && (
          <div data-cart-done className="py-4 text-center">
            <span className="mx-auto grid size-14 place-items-center rounded-full bg-emerald-600 text-white shadow-sm">
              <Check aria-hidden="true" className="size-7" />
            </span>
            <h2 id="cart-title" className="mt-4 text-xl font-semibold tracking-tight">Order confirmed</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {paidCount} {paidCount === 1 ? "plate" : "plates"} sent to the kitchen. Enjoy your meal!
            </p>
            <PrimaryButton data-cart-finish onClick={close} className="mt-5 w-full">
              Back to the belt
            </PrimaryButton>
          </div>
        )}
      </div>
    </div>
  );
}

const CATEGORY_TABS: {
  id: DishCategory;
  label: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  dotClass?: string;
}[] = [
  { id: "all", label: "All", icon: Sparkles },
  { id: "veg", label: "Veg", icon: Leaf, dotClass: "bg-emerald-500" },
  { id: "non-veg", label: "Non-Veg", icon: Drumstick, dotClass: "bg-rose-500" },
  { id: "desserts", label: "Desserts", icon: CakeSlice, dotClass: "bg-pink-500" },
];

export default function SushiConveyorMenuDemo({ autoplay = true }: { autoplay?: boolean }) {
  const [category, setCategory] = React.useState<DishCategory>("all");
  const [displayCategory, setDisplayCategory] = React.useState<DishCategory>("all");
  const [beltPhase, setBeltPhase] = React.useState<"idle" | "out" | "in">("idle");
  const [lines, setLines] = React.useState<CartLine[]>([]);
  const [flash, setFlash] = React.useState(false);
  const [cartOpen, setCartOpen] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const timer = React.useRef(0);
  const switchTimer = React.useRef(0);
  const settleTimer = React.useRef(0);
  const cartRef = React.useRef<HTMLButtonElement>(null);

  const count = lines.reduce((sum, l) => sum + l.qty, 0);

  const beltItems = React.useMemo(() => {
    const ids = BELT_DISH_IDS[displayCategory];
    return ids
      .map((id) => ALL_MENU_DISHES.find((d) => d.id === id))
      .filter((d): d is MenuDish => Boolean(d));
  }, [displayCategory]);

  const meta = CATEGORY_META[displayCategory];

  React.useEffect(() => () => {
    window.clearTimeout(timer.current);
    window.clearTimeout(switchTimer.current);
    window.clearTimeout(settleTimer.current);
  }, []);

  const handleSelectCategory = React.useCallback((next: DishCategory) => {
    setCategory(next);
    if (next === displayCategory) return;

    window.clearTimeout(switchTimer.current);
    window.clearTimeout(settleTimer.current);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setDisplayCategory(next);
      setBeltPhase("idle");
      return;
    }

    setBeltPhase("out");
    switchTimer.current = window.setTimeout(() => {
      setDisplayCategory(next);
      setBeltPhase("in");
      settleTimer.current = window.setTimeout(() => {
        setBeltPhase("idle");
      }, 520);
    }, 170);
  }, [displayCategory]);

  const bump = React.useCallback((item: ConveyorDish) => {
    setLines((prev) => {
      const found = prev.find((l) => l.item.id === item.id);
      return found
        ? prev.map((l) => (l.item.id === item.id ? { ...l, qty: l.qty + 1 } : l))
        : [...prev, { item, qty: 1 }];
    });
    setFlash(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setFlash(false), 2400);
    cartRef.current?.animate(
      [
        { transform: "scale(1)" },
        { transform: "scale(1.22)", offset: 0.4 },
        { transform: "scale(1)" },
      ],
      { duration: 420, easing: "cubic-bezier(.3,1.5,.5,1)" },
    );
  }, []);

  const add = React.useCallback((item: ConveyorDish) => {
    const cart = cartRef.current;
    const figure = document.querySelector("[data-dish-dialog] [data-dish-figure]") as HTMLElement | null;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!cart || !figure || reduce) {
      bump(item);
      return;
    }
    const from = figure.getBoundingClientRect();
    const to = cart.getBoundingClientRect();
    if (from.width <= 0 || to.width <= 0) {
      bump(item);
      return;
    }
    const size = Math.min(from.width, from.height);
    const node = document.createElement("div");
    node.setAttribute("aria-hidden", "true");
    node.style.cssText = `
      position: fixed; left: 0; top: 0; z-index: 60; pointer-events: none;
      width: ${size}px; height: ${size}px; border-radius: 50%;
      background: radial-gradient(circle at 35% 30%, var(--card) 0%, color-mix(in oklab, var(--card) 80%, var(--muted-foreground)) 100%);
      box-shadow: 0 18px 30px -12px rgb(0 0 0 / .45);
      border: 3px solid var(--chart-${item.tier ?? 1});
    `;
    const well = document.createElement("div");
    well.style.cssText = `
      position: absolute; inset: 17%; border-radius: 50%; overflow: hidden;
      box-shadow: inset 0 2px 7px rgb(0 0 0 / .32);
    `;
    const img = document.createElement("img");
    img.src = item.image;
    img.alt = "";
    img.draggable = false;
    img.style.cssText = "width: 100%; height: 100%; object-fit: cover; display: block;";
    well.appendChild(img);
    node.appendChild(well);
    document.body.appendChild(node);

    const cx = (r: DOMRect) => r.left + r.width / 2;
    const cy = (r: DOMRect) => r.top + r.height / 2;
    const startX = cx(from) - size / 2;
    const startY = cy(from) - size / 2;
    const endX = cx(to) - size / 2;
    const endY = cy(to) - size / 2;
    const dx = endX - startX;
    const dy = endY - startY;
    const endScale = Math.max(0.14, 26 / size);
    const arc = Math.max(80, Math.min(200, Math.abs(dx) * 0.35 + 90));

    const animation = node.animate(
      [
        { transform: `translate(${startX}px, ${startY}px) scale(1) rotate(0deg)`, opacity: 1, offset: 0 },
        {
          transform: `translate(${startX + dx * 0.55}px, ${startY + dy * 0.55 - arc}px) scale(${(1 + endScale) / 2 * 0.82}) rotate(${dx >= 0 ? -16 : 16}deg)`,
          offset: 0.55,
        },
        { transform: `translate(${endX}px, ${endY}px) scale(${endScale}) rotate(0deg)`, opacity: 0.95, offset: 1 },
      ],
      { duration: 720, easing: "cubic-bezier(.32,.72,.36,1)" },
    );
    animation.onfinish = () => {
      node.remove();
      bump(item);
    };
    animation.oncancel = () => node.remove();
  }, [bump]);

  const changeQty = React.useCallback((id: string, delta: number) => {
    setLines((prev) =>
      prev
        .map((l) => (l.item.id === id ? { ...l, qty: l.qty + delta } : l))
        .filter((l) => l.qty > 0),
    );
  }, []);

  const removeLine = React.useCallback((id: string) => {
    setLines((prev) => prev.filter((l) => l.item.id !== id));
  }, []);

  return (
    <div data-sushi-demo className="relative flex min-h-svh w-full flex-col items-center justify-center bg-background pt-16 text-foreground sm:pt-14">
      {/* Centered category belt switcher */}
      <div className="fixed left-1/2 top-4 z-20 flex max-w-[calc(100vw-9rem)] -translate-x-1/2 items-center gap-1 overflow-x-auto rounded-full border border-border bg-card/90 p-1 shadow-sm backdrop-blur-md sm:max-w-none">
        <div role="tablist" aria-label="Belt category" className="flex items-center gap-1">
          {CATEGORY_TABS.map(({ id, label, icon: Icon, dotClass }) => {
            const active = category === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                data-category-tab={id}
                onClick={() => handleSelectCategory(id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium outline-none transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-95 focus-visible:ring-2 focus-visible:ring-ring ${
                  active
                    ? "bg-foreground text-background shadow-xs"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {dotClass ? (
                  <span aria-hidden="true" className={`size-2 rounded-full ${dotClass}`} />
                ) : (
                  <Icon aria-hidden={true} className="size-3.5" />
                )}
                <span>{label}</span>
                <span className={`tabular-nums text-[10px] ${active ? "opacity-75" : "opacity-60"}`}>
                  {CATEGORY_META[id].count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Order / Cart button */}
      <div className="fixed right-4 top-4 z-20 flex items-center gap-2">
        <span aria-live="polite" className={`rounded-full bg-foreground px-2.5 py-1 text-[11px] font-medium text-background transition-[opacity,translate] duration-300 motion-reduce:transition-none ${flash ? "translate-x-0 opacity-100" : "translate-x-1 opacity-0"}`}>
          {flash ? "Added" : ""}
        </span>
        <button
          ref={cartRef}
          type="button"
          data-order-count
          onClick={() => setCartOpen(true)}
          aria-label={`Your order: ${count} ${count === 1 ? "plate" : "plates"}. Open cart and payment.`}
          aria-haspopup="dialog"
          className="inline-flex h-9 items-center gap-2 rounded-full border border-border bg-card/90 px-3 text-sm font-medium text-card-foreground shadow-sm backdrop-blur-md outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ShoppingBag aria-hidden="true" className="size-4" />
          <span data-order-total className="tabular-nums">{count}</span>
        </button>
      </div>

      <div
        data-belt-phase={beltPhase}
        className={`w-full transition-[opacity,transform,filter] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          beltPhase === "out"
            ? "pointer-events-none translate-y-1 scale-[0.985] opacity-0 blur-[2px]"
            : "translate-y-0 scale-100 opacity-100 blur-0"
        }`}
      >
        <SushiConveyorMenu
          key={displayCategory}
          items={beltItems}
          legend={INDIAN_BELT_LEGEND}
          eyebrow={meta.eyebrow}
          heading={meta.heading}
          caption={meta.caption}
          autoplay={autoplay}
          onAdd={add}
          action={
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background shadow-sm outline-none transition-[translate,box-shadow] hover:-translate-y-px hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none"
            >
              See full menu
            </button>
          }
        />
      </div>

      {menuOpen && (
        <FullMenuDialog
          initialCategory={category}
          onClose={() => setMenuOpen(false)}
          onAdd={bump}
        />
      )}

      {cartOpen && (
        <CartDialog
          lines={lines}
          onClose={() => setCartOpen(false)}
          onQty={changeQty}
          onRemove={removeLine}
          onPaid={() => setLines([])}
        />
      )}
    </div>
  );
}
