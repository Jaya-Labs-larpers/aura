# Menu real-items alignment (not built yet — awaiting sign-off)

Source: https://auracambodia.asia/menu (live site, read 2026-12-01).
Goal: replace the placeholder/fictional items currently in `src/content/menu.json` under the `main` and `bar` menu tabs with the real items from the site. `steak` and `business-lunch` tabs are untouched.

## Issues to flag before I build this

1. **No "Mocktails" section exists on the real site.** Bar tabs there are only: Signature Cocktails, Tiki Cocktails, Beer. You asked for cocktails/mocktails/beer — I can't find mocktails anywhere on the live menu page. Options: (a) drop mocktails, ship 3 bar categories as found, (b) you give me mocktail items separately, (c) keep a placeholder "Mocktails — coming soon" group like the current Set A/B/C lunch tabs.
2. Real site has **no allergen/dietary tags** (G/D/E/F/S/V) or khmer/chef tags on these items — our schema currently uses `tags` for that. I'll drop tags for the new items rather than guess.
3. Real site's "Main Course" tab lists **"Lamb Rack (Carre Dagneau) (300g)" twice** (near-identical wording) — looks like a site bug. I'll include it once.
4. None of the real descriptions use Khmer-dish framing/tags the way our current copy does (e.g. no "(khmer)" marking) — real copy reads more international/fusion. Confirm you want the real copy verbatim, not re-Khmer-ified.
5. Prices are USD, no "/" multi-size items on main/bar (unlike our current steak-style dual pricing) except noted.

## Proposed `main` menu tab — new categories (replaces `starters`, `vegetables`, `sides`, `mains`, `platters`, `desserts`)

### Signature (4 items)
| Item | Price | Description |
|---|---|---|
| Aura Combo | $39.00 | Chef's selection of five sashimi, three nigiri, spicy prawn maki, and tuna tataki. |
| Pork Knuckle & BBQ Ribs | $48.00 | German pork knuckle and Texas BBQ pork rib, dipping with 4 kinds of chef created sauce. |
| Charcoal-Grilled Khmer Wagyu Rib-Eye (200g) | $22.00 | Premium Kampong Chhnang grass-fed Khmer Wagyu rib-eye, charcoal-grilled, with grilled prawn skewers, roasted baby potatoes, fresh market vegetables, choice of signature sauce. |
| Charcoal-Grilled Khmer Wagyu Tomahawk (1kg) | $96.00 | Tomahawk wagyu, prawn skewer, scallops, baby potatoes, vegetables sautéed with garlic and green peppercorn, choice of sauces. |

### Appetizers (19 items)
| Item | Price | Description |
|---|---|---|
| Fresh Oysters | $36.00 | Served with shallot red wine vinegar Koh Kong dip, crispy shallot, lemon tabasco, sea grape. |
| Aura Healthy Salad | $8.50 | Mixed greens, smoked salmon, avocado, asparagus, cherry tomato, bell pepper, quail egg, cashew nuts, aged balsamic dressing. |
| Chicken Popcorn | $7.00 | Tender chicken marinated with secret spices, fried crispy, served with Tabasco garlic mayo. |
| Vegetable Spring Roll | $8.00 | Vegetable spring roll with crispy carrot and sweet chili sauce. |
| Trio Carpaccio | $16.00 | Tuna, salmon, and prime beef with special dressing, capers, Parmesan, extra virgin olive oil, shrimp roe. |
| Cheese and Charcuterie Platter | $16.00 | Assorted cheese and sliced ham with grapes, nuts, crackers, bread. |
| Mixed Salad | $8.00 | Mixed lettuce, asparagus, cherry tomato, radish, bell pepper, olive, cashew nuts, aged balsamic dressing. |
| Salmon Ebi | $14.00 | Deep-fried shrimp, salmon, avocado, cucumber, chili bean sauce. |
| Beef Carpaccio | $12.50 | Beef tenderloin, truffle oil, parmesan, salmon salsa, shrimp roe, lemon wedge, corn kernel, capers, rocket salad, sour Kikkoman. |
| Lomo Tataki | $15.00 | Beef tenderloin, jalapeño tapenade, sour carrot purée, sour Kikkoman, wasabi mayo, balsamic reduction. |
| Salmon In Spicy Kikkoman | $10.00 | Fresh salmon, rocket salad, carrot, turnip, sesame seeds, spicy Kikkoman sauce. |
| Avocados Prawn Cocktail | $12.00 | Prawns, avocado, mixed greens, cocktail sauce. |
| Grilled Chicken Caesar Salad | $8.50 | Romaine lettuce, grilled chicken, garlic croutons, crispy bacon, parmesan, anchovies, creamy Caesar dressing. |
| Grilled Chicken Lollipops | $11.50 | Chicken drumsticks wrapped in bacon, BBQ rub, honey sauce. Served with mashed potatoes, sesame seeds, kro saing teab, lemon wedge. |
| Spicy Prawn Garlic Chili | $13.00 | Fried prawns with garlic and chili sauce, served with kror saing teab. |
| Oven Baked Oysters & Mussels | $16.50 | Creamy baked oysters and mussels with cheese and chopped crispy bacon. |
| Fruitti Di Calamari | $8.00 | Breaded squid rings with onion, zucchini, Aura tabasco mayo. |
| Honey Mustard Chicken Wings | $6.50 | Chicken wings coated in honey mustard sauce and sesame seeds. |
| XL Smoked Duck & Shrimp Spring Rolls | $14.00 | Smoked duck, shrimp, yam bean, taro, carrot, sweet potato, sweet chili sauce, wrapped in Aura rice pancake. |

### Soup (3 items)
| Item | Price | Description |
|---|---|---|
| Wild Mushroom Cream Soup | $7.00 | Cepe and button mushrooms, chicken broth, cooking cream, truffle oil, scallops, apple. |
| Beetroot Soup Borscht | $7.00 | Classic Eastern European borscht, deep ruby color, healthy and nutritious. |
| Aura Green Spinach Soup | $7.00 | Signature spinach broth, slowly simmered, enriched with shredded egg, served with sweet Kampot flower crab meat, prawn roe garnish. |

### Main Course (17 items — dedupe of the double-listed lamb rack)
| Item | Price | Description |
|---|---|---|
| Authentic Beef Saraman | $12.00 | Slow-braised beef shank in red curry paste, coconut and tamarind jus, peanuts, garlic bread, crispy sticky rice, kror saing teab. |
| Fish Amok | $10.00 | Traditional fish amok, coconut milk, kaffir lime leaves, chili finger, garlic bread, crispy sticky rice, kror saing teab. |
| Assorted Meat Skewers | $8.00 | Chicken, beef, and mushroom skewers with banana blossom and beef. Served with kror saing teab, peanuts, salt, pepper, lime sauce, tofu essence. |
| Mchou Krouerng Khmer Wagyu Beef Striploin | $19.00 | Charcoal-grilled wagyu beef striploin, carrot, zucchini, mchou krouerng sauce, baby eggplant, olive oil. |
| Cobe Fish Fillet (180g) | $16.00 | Seafood chowder, mashed potato, baby carrot, asparagus, oyster bacon roll, lemon wedge, olive oil. |
| Seafood Tower | $39.00 | Poached prawn, squid, mussels, scallops, hamachi, salmon, tuna, nisin yellow roe, condiments and sauce. |
| Seared Salmon Steak (180g) | $18.00 | Seared salmon escallops, sautéed vegetables, baby potatoes, oyster bacon roll, lemon wedge, porcini mushroom sauce. |
| Charcoal-Grilled Local Khmer Wagyu Striploin (250g) | $38.00 | Premium Kampong Chhnang grass-fed Khmer Wagyu striploin, charcoal-grilled, seared scallops, grilled prawn skewers, roasted baby potatoes, farm-fresh vegetables, choice of signature sauce. |
| Charcoal-Grilled Local Khmer Wagyu Rib-Eye Tek Bror Hok | $28.00 | Premium Kampong Chhnang grass-fed Khmer Wagyu rib-eye, charcoal-grilled, traditional Tek Bror Hok dipping sauce, fresh raw vegetables, crisp banana blossom. |
| Lamb Rack (Carre Dagneau) (300g) | $32.00 | Lamb rack with baby potatoes, baby carrot, asparagus, broccoli, choice of sauce. |
| Spaghetti Tomato Sauce | $8.00 | Spaghetti with tomato sauce, basil, parsley, parmesan cheese, garlic bread. |
| Spaghetti Seafood Tomato Sauce | $8.00 | Al dente spaghetti with mixed seafood in a rich, savory tomato sauce. |
| Spaghetti Carbonara | $8.00 | Classic spaghetti in a rich, creamy carbonara sauce with crispy bacon and Parmesan cheese. |
| Spaghetti Bolognese | $8.00 | Al dente pasta in a rich, slow-simmered beef and tomato herb sauce. |
| Wagyu Beef Burger Slider | $18.00 | Wagyu beef striploin slider with cheese, coleslaw, rocket salad, French fries, tomato ketchup. |
| Australian Beef Rib-Eye Tek Bror Hok (300g) | $28.00 | Australian beef rib-eye, raw vegetables, banana blossom, Tek Bror Hok, condiments. |
| Wagyu Beef Striploin (250g) | $38.00 | Wagyu beef striploin, scallops, prawn skewer, baby potatoes, vegetables, choice of sauces. |

### Sharing Platters (4 items)
| Item | Price | Description |
|---|---|---|
| Oven-baked Rosemary Chicken Half | $18.00 | Oven-baked chicken with rosemary, potatoes, vegetables, prawn and avocado cocktail salad, choice of sauces. |
| Duck a L'orange (4 people) | $35.00 | Roasted Beijing duck with honey, roasted potatoes, vegetables, orange sauce, prawn avocado cocktail salad. |
| Khmer Platters (4 People) | $34.00 | Beef saraman, fish hor mok, assorted skewers, Khmer beef salad, crispy coconut sticky rice, hard rolls, garlic bread, krorsaing teab, tofu sauce. |
| Aura Chef's Platters (4 People) | $49.00 | BBQ pork rib, US beef rib, Australian beef rib-eye, honey mustard chicken wings, Koh Kong prawn skewer, green salad, Aura potatoes, sautéed vegetables, grilled corn, selection of sauces. |

### Dessert (7 items)
| Item | Price | Description |
|---|---|---|
| Fresh Fruits Platter | $7.00 | Seasonal fresh fruit with lime and fresh mint. |
| Chocolate Brownie | $7.00 | Chocolate brownies, icing sugar, fruits, choice of strawberry or mango sauce. |
| Chocolate Fondant | $7.00 | Oven-baked chocolate cake with tropical fresh fruit and icing sugar. |
| Kompot Pepper Cream Brulee | $7.00 | Topped with caramelized brown sugar, seasonal fresh fruit, fresh mint. |
| Mango Cheese Cake | $7.00 | Mango cheesecake topped with fresh mango chunks, fruits, fresh mint. |
| Coconut Ice Cream | $5.00 | Creamy coconut milk, naturally sweetened, rich. |
| Kompot Pepper Ice Cream | $5.00 | Velvety sweetness with a subtle peppery kick, pairs well with fruit desserts. |

## Proposed `bar` menu tab — 3 categories (pending mocktails answer, see issue 1)

### Signature Cocktails (4 items)
| Item | Price | Description |
|---|---|---|
| Aura Delight (Clarified) | $8.00 | Butterfly Pea-Infused Seekers Mekong Vodka, Citrus, Mango Cordial, Coconut Juice. |
| Aura Sling | $8.00 | Samai Gold Rum, Herbal & Orange Liqueur, Citrus, Strawberry Puree, Pineapple Juice, Green Peppercorn. |
| Passion Tila Martini | $8.00 | Tequila, Passion Fruit, Agave Cordial, Pineapple Juice, Guava Juice. |
| Ginga Rum | $8.00 | Spiced Rum, Cherry Liqueur, Citrus Simple Syrup, Fresh Ginger, Pineapple Juice. |

### Tiki Cocktails (6 items)
| Item | Price | Description |
|---|---|---|
| Kiss Goodbye | $10.00 | Dark Rum, White Rum, Overproof Rum, Absinthe, Citrus, Simple Syrup, Orange Juice. |
| Dark Swizzler | $10.00 | Dark Rum, Pineapple Rum, Citrus, Grenadine Cordial, Orange Juice. |
| Pineapple Last Word | $10.00 | Pineapple Rum, Aperol, Passion Fruit, Pineapple Juice, Orange Juice. |
| Peach Potion | $10.00 | White Rum, Peach Liqueur, Passion Fruit, Citrus, Vanilla Cordial. |
| Sunny Stinger | $10.00 | White Rum, Dark Rum, Orange Liqueur, Citrus, Simple Syrup, Orange Juice. |
| Screwy Lady Special | $10.00 | White Rum, Overproof Rum, Citrus, Simple Syrup, Watermelon Juice. |

### Beer (3 items)
| Item | Price | Description |
|---|---|---|
| Heineken Beer | $5.00 | — |
| Kingdom IPA | $7.00 | — |
| Tiger Beer | $5.00 | — |

## What I need from you to build this
1. Mocktails: drop / you provide / placeholder "coming soon" — see issue 1.
2. OK to drop allergen/khmer/chef tags on all new items (none exist on real site)?
3. OK with real copy verbatim (not restyled to match current STE-ish copy), confirming issue 4?
4. Confirm: `steak` and `business-lunch` tabs stay as-is, untouched.
