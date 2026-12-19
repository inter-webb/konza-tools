# Materials estimator: figures to check

For a quantity surveyor who works in Zambia. The tool is built, but the home page does not link to
it until these figures are confirmed. They live in
`frontend/web/src/tools/materials-estimator/estimate.ts`; change both together.

## Figures

| Figure                      | Value                                      | Source                              | Right? |
| --------------------------- | ------------------------------------------ | ----------------------------------- | ------ |
| Concrete 15 MPa, for 1 m³   | 5.5 bags, 0.75 m³ sand, 0.75 m³ stone      | [SANS 10400 guide][mixes]           |        |
| Concrete 25 MPa, for 1 m³   | 7 bags, 0.70 m³ sand, 0.70 m³ stone        | [SANS 10400 guide][mixes]           |        |
| Concrete 30 MPa, for 1 m³   | 10 bags, 0.65 m³ sand, 0.65 m³ stone       | [SANS 10400 guide][mixes]           |        |
| 50 kg bag of cement         | 0.033 m³                                   | [SANS 10400 guide][mixes]           |        |
| Level wheelbarrow           | 0.065 m³                                   | [SANS 10400 guide][mixes]           |        |
| Extra for waste in concrete | 3% cement, 10% sand and stone              | [SANS 10400 guide][weight]          |        |
| Extra blocks for breakage   | 10% (the source says 5 to 10%)             | [Zambian price list][blocks]        |        |
| Block face, with its joint  | 400 × 200 mm, so 12.5 blocks for each m²   | [Zambian price list][blocks]        |        |
| Block thickness             | 100, 150 and 200 mm                        | 100 mm is not on the price list     |        |
| Mortar joint                | 10 mm, full bed, solid blocks              | Our assumption; see the check below |        |
| Mortar                      | 1 cement to 6 sand, 10% extra              | [Ohorongo table][mortar]            |        |
| Plaster                     | 1 cement to 5 sand, 15 mm thick, 10% extra | Close to [Ohorongo mixes][plaster]  |        |
| Loose mix to wet mix        | 1.5 times the wet volume                   | [Ohorongo mixes][plaster]           |        |

The guide is South African, and assumes damp sand, 13 or 19 mm stone and cement of strength class
32.5. Is that right for the cement and sand sold in Zambia?

Two checks against [Ohorongo Cement](https://ohorongo-cement.com), a cement maker in Namibia:

- **Mortar.** Its table gives 5.5 bags and 1.1 m³ of sand for 1000 blocks of 390 × 140 × 190 mm.
  That is a mix of 1 to 6. Our figures, before the 10% extra, give 5.4 bags and 1.1 m³. The table
  heads the cement "per 100 units", which must be a misprint for 1000.
- **Loose mix.** It lists 1 bag (0.033 m³) and 3 wheelbarrows of 60 litres as 0.14 m³. We read that
  as the wet volume, which makes the loose mix 1.5 times larger. The page does not say so.

It recommends 3 wheelbarrows of sand to a bag for indoor plaster, about 1 to 5.5, and 2 for places
that get damp, about 1 to 3.6. It allows 10 to 15 mm in one coat. Should the tool offer the stronger
mix for outside walls?

## Worked examples

| Job                                    | The tool says                                      | Right? |
| -------------------------------------- | -------------------------------------------------- | ------ |
| Wall 10 × 2.4 m, 6 inch blocks         | 330 blocks, 2 bags of cement, 0.4 m³ of sand       |        |
| Floor 10 × 3.5 m, 100 mm thick, 25 MPa | 26 bags of cement, 2.7 m³ of sand, 2.7 m³ of stone |        |
| Plaster 100 m², one side               | 13 bags of cement, 2.1 m³ of sand                  |        |

## To turn it on

Set `status: 'ready'` for `materials-estimator` in `registry.ts`, and remove `robots` from its page.

[mixes]: https://sans10400.org.za/concrete-mixes
[weight]: https://sans10400.org.za/concrete-mixes-by-weight/
[mortar]: https://ohorongo-cement.com/?p=2780
[plaster]: https://ohorongo-cement.com/?p=2958
[blocks]: https://zambiaprice-com.pages.dev/building/bricks-blocks/
