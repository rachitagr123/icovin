# Icovin • source ledger

The latest [four-box image](assets/originals/packaging/lineup.png) and [Twelvz artwork](assets/originals/packaging/twelvz.png) supplied by the owner replace the earlier storefront references. Homepage, collection, detail and comparison views use the box fronts. The foil sachets are illustrations. The back panels, final warnings and launch approvals are outstanding.

| Product | Strips per box | Front panel information |
|---|---|---|
| Snooz | 30 | Melatonin 5 mg, L-theanine 50 mg, chamomile extract 5 mg |
| Visionz | 30 | Orange flavour. Lutein 10 mg, zeaxanthin 2 mg, astaxanthin 4 mg |
| Sparkz | Unconfirmed | Coffee flavour. Caffeine, L-theanine, B6 and B12. No amounts visible |
| Wingz | 30 | AB-Fortis microencapsulated iron, L-methylfolate, B12 and C. No amounts visible |
| Twelvz | 10 | Methylcobalamin 1,500 mcg per film. Orange graphic only, flavour unconfirmed |

The box images include the original marketing statements. Check those statements, including references to children, before public use. Only Twelvz explicitly states the amount per film. No dosage or use frequency should be inferred.

The ingredient briefs use [MedlinePlus on caffeine](https://medlineplus.gov/ency/article/002445.htm) and NIH Office of Dietary Supplements reference material on [B6](https://ods.od.nih.gov/factsheets/VitaminB6-HealthProfessional/), [B12 and methylcobalamin](https://ods.od.nih.gov/factsheets/VitaminB12-HealthProfessional/), [iron](https://ods.od.nih.gov/factsheets/Iron-Consumer/), [folate](https://ods.od.nih.gov/factsheets/Folate-HealthProfessional/) and [vitamin C](https://ods.od.nih.gov/factsheets/VitaminC-Consumer/).

## India • pre-publication review

Consulted the [FSSAI regulations index](https://www.fssai.gov.in/cms/food-safety-and-standards-regulations.php), [nutra direction §4 labelling and claims](https://fssai.gov.in/upload/advisories/2022/04/624ac1be799dbDirection_Nutra_30_03_2022.pdf), [subsequent direction](https://fssai.gov.in/docs/food-law/advisory-archieve/66d1af4da0deeRe-operationalisation%20of%20FSS%20Nutra%20Regulations_2024_August%202024.pdf) and [advertising and claims rules](https://www.fssai.gov.in/upload/uploadfiles/files/Compendium_Advertising_Claims_Regulations_04_10_2022.pdf). Directions have changed. The index includes 2016 rules and the 2022 framework was operationalised in stages. This is a screening pass. Have Indian regulatory counsel verify the effective gazette, amendments, category, oral film eligibility, melatonin and botanical permissions, required dietary, daily-limit, child safety and interaction notices, supporting evidence for even goal wording, and all mandatory artwork before release. Keep private and noindex.

## Reference pass

All five homepages viewed visually at desktop width. [Neomaxer](https://neomaxer.com) uses full-scene depth, [TravelDesk](https://traveldesk.neomaxer.com) stages a transition into the product, [Splenta](https://splenta.com) balances type with a tilted object, [Orus](https://orusos.com) controls contrast with light, and [WAID](https://waid.dev) keeps navigation compact. No code or assets reused.

## Ingredient guide

The interactive diagrams explain the names on the five supplied box fronts. The layers are illustrative. Food examples describe where compounds occur naturally. Icovin’s actual sources, doses and product effects remain unverified.

| Ingredient | Basis for the short explanation |
|---|---|
| Melatonin | [NCCIH on darkness, hormone production and sleep timing](https://www.nccih.nih.gov/health/melatonin-what-you-need-to-know) |
| L-theanine | [Memorial Sloan Kettering on the amino acid in tea and mushrooms](https://www.mskcc.org/cancer-care/integrative-medicine/herbs/l-theanine) |
| Chamomile extract | [McKay and Blumberg on chamomile tea](https://pubmed.ncbi.nlm.nih.gov/16628544/). The supplied pack omits the plant part. |
| Lutein | [Review of dietary sources and macular pigments](https://pmc.ncbi.nlm.nih.gov/articles/PMC11494239/) |
| Zeaxanthin | [Review covering goji berries and the macula](https://pmc.ncbi.nlm.nih.gov/articles/PMC11494239/) |
| Astaxanthin | [Review covering algae and salmon pigmentation](https://pubmed.ncbi.nlm.nih.gov/16431409/) |

## Homepage and sachet information

The owner confirmed one strip per sachet with counts varying by product. The sachet is slightly smaller than the box face, with roughly the same proportions. The art is illustrative. Exact measurements and production files are pending.

- **First impression.** [Nielsen Norman Group’s homepage guidelines](https://www.nngroup.com/articles/top-ten-guidelines-for-homepage-usability/) recommend stating what the company does early. The opening names the format and explains how it dissolves.
- **Product recognition.** [Baymard’s homepage testing](https://baymard.com/research-articles/inferring-product-catalog-from-homepage) found that shoppers infer the range from what they see. The opening shows all five boxes on wide screens. The mobile carousel gives each box a turn in the centre.
- **Comprehension.** A [systematic review of pictorial health information](https://pubmed.ncbi.nlm.nih.gov/32466864/) supports relevant imagery as an aid to understanding. The sachet and exposed strip illustrate the copy. This evidence does not establish a sales effect for Icovin.

### Design references

[Apple AirPods Pro](https://www.apple.com/in/airpods-pro/) informed the persistent product action. [Seed](https://seed.com/) inspired the ingredient explanations beside the pack. [Oura](https://ouraring.com/) and [Dwell](https://dwell.au/) were references for scroll pacing and transitions. The opening carton follows Icovin’s packaging and reveals a single strip.

For a first-impression check, show the homepage briefly to first-time visitors on a phone. Hide it and ask what Icovin sells, how it is used and what they would expect to find next. Then let them find a product and its ingredients without prompting. No customer test or conversion study has been run.

Wingz names AB-Fortis on the supplied front. The [adult tolerability study](https://pubmed.ncbi.nlm.nih.gov/36293136/) covers the iron ingredient, without testing Wingz or children. [Coverage of the microencapsulation technology](https://www.nutraingredients.com/Article/2017/11/15/Frutarom-acquires-iron-micro-encapsulation-patent-from-AB-BIOTICS/) describes the taste rationale. Ingredient reading links in `app/briefs.ts` provide background only.

Only insert approved company details into `app/[info]/company-record.tsx` and approved public documents into `app/product-records.tsx`. Verify licence numbers, certificate scope and expiry, sources, batch identifiers and lab reports before linking. Update pending fields in `app/data.ts` and FAQ copy when full labels arrive.

## Inside the strip

The strip animation illustrates a general mechanism. It does not establish the composition, disintegration time, absorption pathway or efficacy of an Icovin product.

- [Materials, 2021](https://www.mdpi.com/1996-1944/14/17/4872) reviews film-forming polymers and their affinity for water.
- [Pharmaceutics, 2022](https://www.mdpi.com/1999-4923/14/4/820) describes hydration by saliva, breakup and swallowing.
- [Pharmaceutics, 2023](https://www.mdpi.com/1999-4923/15/12/2753) covers release, routes of absorption and the influence of formulation.
