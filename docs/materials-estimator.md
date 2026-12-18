# Materials estimator: figures to check

For a quantity surveyor who works in Zambia. The tool is built, but the home page does not link to
it until these figures are confirmed. They live in
`frontend/web/src/tools/materials-estimator/estimate.ts`; change both together.

## Figures

| Figure                      | Value                                      | Source                           | Right? |
| --------------------------- | ------------------------------------------ | -------------------------------- | ------ |
| Concrete 15 MPa, for 1 m³   | 5.5 bags, 0.75 m³ sand, 0.75 m³ stone      | [SANS 10400 guide][mixes]        |        |
| Concrete 25 MPa, for 1 m³   | 7 bags, 0.70 m³ sand, 0.70 m³ stone        | [SANS 10400 guide][mixes]        |        |
| Concrete 30 MPa, for 1 m³   | 10 bags, 0.65 m³ sand, 0.65 m³ stone       | [SANS 10400 guide][mixes]        |        |
| 50 kg bag of cement         | 0.033 m³                                   | [SANS 10400 guide][mixes]        |        |
| Level wheelbarrow           | 0.065 m³                                   | [SANS 10400 guide][mixes]        |        |
| Extra for waste in concrete | 3% cement, 10% sand and stone              | [SANS 10400 guide][weight]       |        |
| Extra blocks for breakage   | 10% (the source says 5 to 10%)             | [Zambian price list][blocks]     |        |
| Block face, with its joint  | 400 × 200 mm, so 12.5 blocks for each m²   | [Zambian price list][blocks]     |        |
| Block thickness             | 100, 150 and 200 mm                        | 100 mm is not on the price list  |        |
| Mortar joint                | 10 mm, full bed, solid blocks              | **No source. Our assumption**    |        |
| Mortar                      | 1 cement to 6 sand, 10% extra              | **No source. Our assumption**    |        |
| Plaster                     | 1 cement to 5 sand, 15 mm thick, 10% extra | **No source. Our assumption**    |        |
| Loose mix to wet mix        | 1.3 times the wet volume                   | **Seen in a search result only** |        |

The guide is South African, and assumes damp sand, 13 or 19 mm stone and cement of strength class
32.5. Is that right for the cement and sand sold in Zambia?

## Worked examples

| Job                                    | The tool says                                      | Right? |
| -------------------------------------- | -------------------------------------------------- | ------ |
| Wall 10 × 2.4 m, 6 inch blocks         | 330 blocks, 2 bags of cement, 0.4 m³ of sand       |        |
| Floor 10 × 3.5 m, 100 mm thick, 25 MPa | 26 bags of cement, 2.7 m³ of sand, 2.7 m³ of stone |        |
| Plaster 100 m², one side               | 11 bags of cement, 1.8 m³ of sand                  |        |

## To turn it on

Set `status: 'ready'` for `materials-estimator` in `registry.ts`, and remove `robots` from its page.

[mixes]: https://sans10400.org.za/concrete-mixes
[weight]: https://sans10400.org.za/concrete-mixes-by-weight/
[blocks]: https://zambiaprice-com.pages.dev/building/bricks-blocks/
