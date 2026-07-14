const menuItems = [
  {
    name: "Dragon-Scale Yakitori",
    category: "starter",
    price: "₹499",
    desc: "Charred chicken thigh skewers glazed in a spicy fiery-chili reduction, served over smoking rosemary branches.",
  },
  {
    name: "Cavern Shroom Crostini",
    category: "starter",
    price: "₹399",
    desc: "Foraged wild mushrooms sautéed in garlic herb butter, served on crusty black-charcoal sourdough with melted aged cheddar.",
  },
  {
    name: "Mimic's Surprise Bites",
    category: "starter",
    price: "₹449",
    desc: "Crispy smoked brisket burnt ends tossed in a sweet bourbon-maple glaze, hiding a kick of unexpected ghost pepper.",
  },
  {
    name: "Goblin-Spiced Gyoza",
    category: "starter",
    price: "₹349",
    desc: "Pan-fried dumplings stuffed with savory minced pork, scallions, and water chestnuts, served with a fiery ginger-soy dipping sauce.",
  },
  {
    name: "Deep-Delve Calamari Rings",
    category: "starter",
    price: "₹429",
    desc: "Golden, crispy fried squid rings crusted in seasoned panko, served alongside a dark cauldron of smoky chipotle aioli.",
  },
  {
    name: "Elven Waybread Rations",
    category: "starter",
    price: "₹299",
    desc: "Warm, artisanal garlic-herb pull-apart flatbread baked to perfection, served with whipped honey-lavender butter.",
  },

  {
    name: "Behemoth Tomahawk Steak",
    category: "main",
    price: "₹799",
    desc: "Thick-cut bone-in ribeye basted in dark ale and bone marrow reduction, accompanied by roasted garlic and spiced potato wedges.",
  },
  {
    name: "Kraken Tentacle Catch",
    category: "main",
    price: "₹599",
    desc: "Tender slow-braised octopus leg char-grilled over open flames, plated on a bed of squid-ink black rice with lemon-herb butter.",
  },
  {
    name: "Orcish Pit-Smoked Ribs",
    category: "main",
    price: "₹699",
    desc: "Fall-off-the-bone pork ribs slathered in a sticky dark stout and molasses BBQ sauce, served with tangy applewood slaw.",
  },
  {
    name: "Leviathan Seafood Stew",
    category: "main",
    price: "₹649",
    desc: "A rich, simmering broth of tomato, fennel, and saffron loaded with tiger prawns, blue mussels, and flaky white fish.",
  },
  {
    name: "Basilisk Roasted Leg",
    category: "main",
    price: "₹499",
    desc: "Giant slow-roasted turkey leg crusted with coarse sea salt, cracked black pepper, and fresh thyme, served with a rich red wine jus.",
  },
  {
    name: "Druid's Forest Risotto",
    category: "main",
    price: "₹399",
    desc: "Creamy arborio rice infused with white truffle essence, loaded with green asparagus, peas, and shaved mature parmesan.",
  },

  {
    name: "Philosopher's Stone Molten Core",
    category: "dessert",
    price: "₹249",
    desc: "Dark chocolate lava cake with a glowing red mixed-berry coulis center, dusted with edible gold coin shimmer.",
  },
  {
    name: "Elixir of Mana Parfait",
    category: "dessert",
    price: "₹199",
    desc: "Layered blue butterfly pea flower jelly, sweet vanilla bean cream, and crushed honeycomb crystals served in an apothecary flask.",
  },
  {
    name: "Treasure Chest Profiteroles",
    category: "dessert",
    price: "₹279",
    desc: "Golden choux pastry puffs overflowing with rich Madagascar vanilla cream, drenched in a warm, tableside salted caramel pour.",
  },
  {
    name: "Chimera's Frozen Delight",
    category: "dessert",
    price: "₹229",
    desc: "A contrasting trio of artisan gelatos: dark charcoal vanilla, spiced chili chocolate, and vibrant tangy blood orange sorbet.",
  },
  {
    name: "Forbidden Fruit Tart",
    category: "dessert",
    price: "₹259",
    desc: "Caramelized cinnamon-spiced apple slices artfully fanned inside a buttery shortbread crust, served with a scoop of clotted cream.",
  },
  {
    name: "Slime King Panna Cotta",
    category: "dessert",
    price: "₹179",
    desc: "Wobbly, refreshing honeydew melon custard topped with a glistening sweet lime syrup and translucent green popping boba.",
  },
  {
    name: "Crimson Vitality Potion (HP+50)",
    category: "beverage",
    price: "₹199",
    desc: "A bubbling, revitalizing infusion of tart pomegranate, blood orange syrup, and crushed mint, served in a round flask with a smoking dry-ice core.",
  },
  {
    name: "Chronomancer's Violet Mead",
    category: "beverage",
    price: "₹299",
    desc: "Sweet sparkling mead infused with wild lavender and butterfly pea flower that magically shifts from deep sapphire to vibrant violet when citrus essence is poured tableside.",
  },
  {
    name: "Dwarven Iron-Forged Stout",
    category: "beverage",
    price: "₹249",
    desc: "A rich, heavy-bodied dark roasted malt ale featuring bold notes of dark cocoa, smoked hickory, and a thick, creamy head fit for a guildmaster.",
  },
  {
    name: "Phoenix Feather Spiced Brew",
    category: "beverage",
    price: "₹149",
    desc: "A stamina-restoring iced hibiscus and cinnamon tea garnished with dehydrated chili strings and a sparkling candied ginger rim.",
  },
];

// Dynamic Rendering Engine
function renderMenu(items) {
  const container = document.getElementById("menuContainer");
  container.innerHTML = items
    .map(
      (item) => `
                <div class="menu-item">
                    <div>
                        <div class="menu-item-header">
                            <span class="item-name">${item.name}</span>
                            <span class="item-price">${item.price}</span>
                        </div>
                        <p class="item-desc">${item.desc}</p>
                    </div>
                </div>
            `,
    )
    .join("");
}

// Filtering System
function filterMenu(category) {
  // UI Button state management
  document
    .querySelectorAll(".filter-btn")
    .forEach((btn) => btn.classList.remove("active"));
  event.target.classList.add("active");

  // Data filtering
  const filtered =
    category === "all"
      ? menuItems
      : menuItems.filter((item) => item.category === category);

  renderMenu(filtered);
}

// Initial Load
document.addEventListener("DOMContentLoaded", () => {
  renderMenu(menuItems);
});

// POP UP Overlay

const overlay = document.getElementById("popupOverlay");
const openPopupBtn = document.getElementById("openPopupBtn");
const closePopupBtn = document.getElementById("closePopupBtn");

openPopupBtn.addEventListener("click", () => {
  overlay.style.display = "flex";
});

closePopupBtn.addEventListener("click", () => {
  overlay.style.display = "none";
});
