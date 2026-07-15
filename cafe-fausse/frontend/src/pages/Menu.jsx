/**
 * Menu page — four categories, each a CSS Grid of dish cards.
 * Dishes are invented French-inspired fine-dining items for the project.
 */

const MENU = {
  Starters: [
    {
      name: "Soupe à l’Oignon Gratinée",
      description: "Caramelized onion broth, Gruyère croûton, fresh thyme.",
      price: "$14",
    },
    {
      name: "Tartare de Saumon",
      description: "Citrus-cured salmon, crème fraîche, dill, rye crisp.",
      price: "$18",
    },
    {
      name: "Escargots de Bourgogne",
      description: "Garlic-herb butter, parsley, warm baguette.",
      price: "$16",
    },
    {
      name: "Salade de Chèvre Chaud",
      description: "Warm goat cheese, roasted beets, walnut vinaigrette.",
      price: "$15",
    },
    {
      name: "Pâté de Campagne",
      description: "House-made country pâté, cornichons, mustard.",
      price: "$13",
    },
  ],
  "Main Courses": [
    {
      name: "Boeuf Bourguignon",
      description: "Slow-braised short rib, red wine jus, pearl onions, lardons.",
      price: "$42",
    },
    {
      name: "Duck Magret",
      description: "Seared duck breast, cherry gastrique, potato purée.",
      price: "$38",
    },
    {
      name: "Bouillabaisse Maison",
      description: "Local seafood stew, saffron broth, rouille, grilled bread.",
      price: "$36",
    },
    {
      name: "Coq au Vin Blanc",
      description: "Free-range chicken, white wine, mushrooms, tarragon.",
      price: "$34",
    },
    {
      name: "Risotto aux Champignons",
      description: "Arborio rice, wild mushrooms, aged Parmesan, truffle oil.",
      price: "$32",
    },
  ],
  Desserts: [
    {
      name: "Crème Brûlée à la Vanille",
      description: "Madagascar vanilla custard, caramelized sugar crust.",
      price: "$12",
    },
    {
      name: "Tarte Tatin",
      description: "Upside-down caramelized apple tart, crème Chantilly.",
      price: "$13",
    },
    {
      name: "Mousse au Chocolat",
      description: "Dark chocolate mousse, sea salt, cocoa nib tuile.",
      price: "$12",
    },
    {
      name: "Profiteroles",
      description: "Choux puffs, vanilla ice cream, warm chocolate sauce.",
      price: "$14",
    },
    {
      name: "Île Flottante",
      description: "Poached meringue, crème anglaise, caramel threads.",
      price: "$11",
    },
  ],
  Beverages: [
    {
      name: "Champagne Maison",
      description: "House Champagne, crisp and dry — by the glass.",
      price: "$16",
    },
    {
      name: "Bordeaux Rouge",
      description: "Cabernet blend, dark fruit and cedar notes.",
      price: "$14",
    },
    {
      name: "Sancerre Blanc",
      description: "Loire Sauvignon Blanc — citrus, flint, mineral finish.",
      price: "$13",
    },
    {
      name: "Espresso Double",
      description: "Rich Italian roast, served with dark chocolate.",
      price: "$5",
    },
    {
      name: "Thé Infusion Maison",
      description: "Seasonal herbal blend, honey optional.",
      price: "$4",
    },
  ],
};

function Menu() {
  return (
    <section className="section">
      <div className="container">
        <header className="page-header">
          <h1>Menu</h1>
          <p>Seasonal French-inspired dishes prepared with care.</p>
        </header>

        {Object.entries(MENU).map(([category, dishes]) => (
          <div key={category} className="menu-category">
            <h2>{category}</h2>
            <div className="menu-grid">
              {dishes.map((dish) => (
                <article key={dish.name} className="dish-card">
                  <div className="dish-card-top">
                    <h3>{dish.name}</h3>
                    <span className="dish-price">{dish.price}</span>
                  </div>
                  <p>{dish.description}</p>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Menu;
