// Buying and care guides, shown at /guides/<slug>.
// block types: p (paragraph), ul (list), table { head, rows }
export const GUIDES = {
  "chain-stitch-vs-hand-knotted-rugs": {
    title: "Chain stitch vs hand-knotted rugs: which should you choose?",
    metaTitle: "Chain Stitch vs Hand-Knotted Rugs: Which to Choose",
    lede: "Both are made by hand in Kashmir, but they are made in very different ways. Here is how they compare on look, feel, wear and budget.",
    sections: [
      ["The short answer", [
        { p: "Choose a chain stitch rug for detailed, colourful designs, a flatter surface and a lower price for the size. Choose a hand-knotted rug if you want a deep pile and the hardest-wearing option for a busy room." },
      ]],
      ["How each one is made", [
        { p: "A chain stitch rug is embroidered. The artisan pulls loops of wool or silk through a stretched cotton cloth with a hooked needle, row beside row, until the whole cloth is covered." },
        { p: "A hand-knotted rug is built on a loom. Each small knot is tied around the warp threads by hand, then the pile is cut level. A finely knotted rug holds a very large number of knots, which is why it can take many months." },
      ]],
      ["Side by side", [
        { table: { head: ["", "Chain stitch", "Hand-knotted"], rows: [
          ["Made by", "Embroidering on cotton cloth", "Tying knots on a loom"],
          ["Surface", "Low and textured, no cut pile", "Cut pile, soft underfoot"],
          ["Design", "Flowing curves and many colours", "Fine detail, depends on knot count"],
          ["Weight", "Lighter, easier to move or hang", "Heavier"],
          ["Best rooms", "Bedrooms, living rooms, studies, walls", "Busy living rooms and hallways"],
          ["Price for the size", "Usually lower", "Usually higher"],
        ] } },
      ]],
      ["How to tell them apart", [
        { ul: [
          "Look closely at the front: chain stitch shows lines of small linked loops, like a fine braid.",
          "Turn it over: a hand-knotted rug shows the pattern in knots on the back, while a chain stitch rug usually has a cloth backing.",
          "Feel the surface: a knotted rug has a pile you can part with your fingers, and chain stitch does not.",
        ] },
      ]],
    ],
    shop: ["Shop chain stitch rugs", "/collections/chain-stitch-rugs"],
  },
  "how-to-clean-a-chain-stitch-rug": {
    title: "How to clean and care for a chain stitch rug",
    metaTitle: "How to Clean a Chain Stitch Rug: Care Guide",
    lede: "A chain stitch rug is wool or silk embroidery on cotton. It is easy to look after if you keep it dry, go gently and act quickly on spills.",
    sections: [
      ["Week to week", [
        { ul: [
          "Vacuum on low suction with the beater bar or rotating brush turned off, because it can catch and pull the loops.",
          "Move the vacuum along the rows of stitching.",
          "Turn the rug around every few months so that light and footsteps fall evenly.",
          "Use a rug pad to stop it slipping and to protect the cotton backing.",
        ] },
      ]],
      ["If something spills", [
        { ul: [
          "Blot straight away with a clean, dry white cloth. Press down and do not rub.",
          "Work from the outside of the spill towards the middle.",
          "If a mark stays, dab with a cloth dampened with cool water. Test a hidden corner first to check that the colour does not run.",
          "Dry the area flat with air moving around it, and keep it away from direct heat.",
        ] },
      ]],
      ["What to avoid", [
        { ul: [
          "Do not machine wash or soak it. The cotton backing can shrink and the rug may not lie flat again.",
          "Do not use bleach or strong stain removers on wool or silk.",
          "Do not steam clean it at home.",
          "Do not pull a loose end. Trim it level with small scissors.",
        ] },
      ]],
      ["Deep cleaning and storage", [
        { p: "For a full clean, use a professional who handles wool and silk rugs, and tell them that it is hand embroidery on cotton." },
        { p: "To store it, clean it first, roll it with the stitching facing outwards and wrap it in breathable cotton. Avoid plastic, which holds moisture, and check it for moths now and then." },
      ]],
    ],
    shop: ["Shop chain stitch rugs", "/collections/chain-stitch-rugs"],
  },
  "hallway-runner-size-guide": {
    title: "What size runner rug do you need for a hallway?",
    metaTitle: "Hallway Runner Size Guide: Width & Length",
    lede: "Measure the hallway, leave a strip of floor showing all the way around, and pick the closest size. Here is how to do it.",
    sections: [
      ["The simple rule", [
        { ul: [
          "Width: leave about 4 to 6 inches (10 to 15 cm) of floor on each side.",
          "Length: leave about 6 to 12 inches (15 to 30 cm) of floor at each end.",
          "Check that any door can open over the rug without catching.",
        ] },
      ]],
      ["Runner width for your hallway", [
        { table: { head: ["Hallway width", "Runner width to look for"], rows: [
          ["3 ft (90 cm)", "2 to 2.5 ft (60 to 75 cm)"],
          ["3.5 ft (105 cm)", "2.5 ft (75 cm)"],
          ["4 ft (120 cm)", "3 ft (90 cm)"],
          ["5 ft (150 cm)", "4 ft (120 cm)"],
        ] } },
      ]],
      ["Runner length for your hallway", [
        { table: { head: ["Hallway length", "Runner length to look for"], rows: [
          ["8 ft (2.4 m)", "6 to 7 ft (1.8 to 2.1 m)"],
          ["10 ft (3 m)", "8 to 9 ft (2.4 to 2.7 m)"],
          ["12 ft (3.7 m)", "10 to 11 ft (3 to 3.4 m)"],
        ] } },
        { p: "In a very long hallway, two matching runners with a gap between them often look better than one that is too short." },
      ]],
      ["If nothing fits", [
        { p: "Older homes often have unusual hallways. We make custom runners to the width and length you need, in almost any design and colour. Send us your measurements and a photo on WhatsApp." },
      ]],
    ],
    shop: ["Shop handmade Kashmiri rugs", "/collections/kashmiri-rugs"],
  },
};
