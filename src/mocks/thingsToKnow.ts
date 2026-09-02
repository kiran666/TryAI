export type OfficialLink = {
  label: string
  href: string
}

export type ThingsToKnowItem = {
  title: string
  description: string
  link?: string
  linkLabel?: string
}

export type ThingsToKnowSection = {
  title: string
  summary?: string
  officialLinks?: OfficialLink[]
  items: ThingsToKnowItem[]
}

export const thingsToKnowMock: ThingsToKnowSection[] = [
  {
    title: 'Building & Construction Compliance',
    summary:
      'In Telangana, approvals are usually routed through TS-bPASS for construction and layout permissions. Before buying a new apartment, villa, or plotted development, verify that the project has valid approvals, a sanctioned plan, and the required occupancy or completion compliance under local municipal and planning rules.',
    officialLinks: [
      { label: 'TS-bPASS', href: 'https://tspass.telangana.gov.in/' },
      { label: 'HMDA', href: 'https://www.hmda.gov.in/' },
    ],
    items: [
      {
        title: 'TS-bPASS / building-permission requirements',
        description:
          'For Telangana, TS-bPASS is the primary online system for building permissions, layout approvals, and occupancy-related clearances. Buyers should check whether the property is covered by a valid sanction, especially for new constructions, high-rise units, and plotted layouts.',
        link: 'https://tspass.telangana.gov.in/',
        linkLabel: 'Check TS-bPASS',
      },
      {
        title: 'Building-plan approval',
        description:
          'The sanctioned building plan should match the actual construction. A valid plan confirms the project follows local setbacks, height limits, parking requirements, and structural safety standards required in Telangana municipalities and planning zones.',
      },
      {
        title: 'Self-certification requirements',
        description:
          'Some eligible projects may use self-certification under provisions set by local authorities, but the structure still must meet the quality and legal standards applicable to the locality and the project type.',
      },
      {
        title: 'Applicable building rules',
        description:
          'Every property should be checked against local development controls, zoning classification, and sanctioned use. In Telangana, urban layouts and municipal areas often have stricter rules compared with rural or agricultural land.',
      },
      {
        title: 'Setback requirements',
        description:
          'Setbacks affect open space, fire access, ventilation, and drainage around the structure. In dense urban localities, even small deviations can create legal issues, particularly in plotted developments and apartment complexes.',
      },
      {
        title: 'Floor/height restrictions',
        description:
          'Maximum floor count and height are fixed based on road width, zoning class, and location. Buyers should confirm that the project has proper planning permissions before paying for a unit in a high-rise or mixed-use property.',
      },
      {
        title: 'Floor-area/building-development requirements',
        description:
          'This includes plot coverage, FSI/FAR limits, built-up area, and development ratios. These rules determine how much can actually be built and whether a project has been developed within its legal envelope.',
      },
      {
        title: 'Structural-safety requirements',
        description:
          'The building should be structurally sound and designed according to applicable load, soil, and environmental conditions. This is especially important in areas with variable soil conditions, higher rainfall, or multi-storey layouts.',
      },
      {
        title: 'Fire-safety requirements, where applicable',
        description:
          'High-rise apartments and certain commercial projects need fire exits, clear staircases, emergency access, and firefighting arrangements. Fire compliance is a core safety and legal check before possession or occupancy.',
      },
      {
        title: 'Parking requirements',
        description:
          'Parking norms vary by unit type, locality, and project category. Buyers should check whether the promised parking is legally sanctioned and whether the project includes the correct number of covered or open spaces.',
      },
      {
        title: 'Water and sewerage requirements',
        description:
          'The site must have adequate water supply, sewerage connection, and stormwater management. In Telangana urban and peri-urban locations, wastewater and water availability are common issues that affect habitability and future resale value.',
      },
      {
        title: 'Storm-water drainage requirements',
        description:
          'Drainage design helps reduce flooding and waterlogging. A project that ignores storm-water channels may become difficult to sell, insure, or occupy legally during monsoon periods.',
      },
      {
        title: 'Rainwater-harvesting requirements',
        description:
          'Rainwater collection and recharge requirements are common in urban planning approvals and are often part of sustainable development conditions. It can also affect future compliance checks for the property.',
      },
      {
        title: 'Environmental requirements, where applicable',
        description:
          'Projects near sensitive areas, drainage ways, lakes, or recharge zones may require environmental scrutiny. Buyers should verify whether the site is in a zone that carries extra clearance requirements.',
      },
      {
        title: 'Occupancy Certificate (OC)',
        description:
          'The OC confirms the building was completed as per the approved plan and can be lawfully occupied. Without a valid OC, possession may be restricted or later challenged by authorities or the buyer community.',
      },
      {
        title: 'Completion requirements',
        description:
          'Completion is not just a construction milestone; it confirms the project is legally ready for use, with all sanctions and final inspections in place. Buyers should always request the OC and completion records before final payment or sign-off.',
      },
    ],
  },
  {
    title: 'Water Bodies, Environment & Restricted Areas',
    summary:
      'Telangana has sensitive zones around lakes, nalas, canals, river buffers, airport corridors, and defence-linked land. Development in or near these areas can be restricted, require additional clearances, or carry serious legal risk even if the project looks otherwise attractive.',
    officialLinks: [
      { label: 'GHMC', href: 'https://www.ghmc.gov.in/' },
      { label: 'HMDA', href: 'https://www.hmda.gov.in/' },
    ],
    items: [
      {
        title: 'Lake/kunta/FTL restrictions',
        description:
          'Properties close to lakes, kuntas, or flood-tolerance lines require extra attention. In Telangana, these land parcels may be treated as protected or have built-up restrictions, especially if they fall near drainage or waterbody boundary lines.',
      },
      {
        title: 'Buffer-zone requirements',
        description:
          'Buffer zones around water bodies, nalas, drains, and eco-sensitive land are often preserved to reduce flood risk and protect public infrastructure. These spaces may not be available for regular construction or sale.',
      },
      {
        title: 'Nala/canal/vagu restrictions',
        description:
          'Encroachment or construction near narrows, storm-water channels, or canals can be illegal or hard to regularize. Always check whether the plot falls within a drainage corridor before buying or listing it.',
      },
      {
        title: 'River-buffer requirements',
        description:
          'River or stream buffer areas are protected to preserve natural flow, reduce erosion, and maintain flood safety. Development in these buffers is often strictly regulated and may not be approved without special permissions.',
      },
      {
        title: 'Conservation-zone restrictions',
        description:
          'Conservation and eco-sensitive zones are protected for environmental or heritage reasons. In such locations, construction rights may be limited and approvals can take longer or be denied altogether.',
      },
      {
        title: 'Airport/aviation restrictions',
        description:
          'Plots near airports may face height restrictions and additional clearance checks to avoid interference with operations, navigation, and safety norms. These restrictions are often enforced in a broader radius than many buyers expect.',
      },
      {
        title: 'Defence-area restrictions',
        description:
          'Land near military or defence installations may be subject to clearance conditions, controls on height or use, and sensitive-area restrictions. Always verify this before committing to a purchase.',
      },
      {
        title: 'HT-line/electricity corridor restrictions',
        description:
          'High-tension corridors carry mandatory safety buffers and may prevent building close to the line. These restrictions affect constructability, resale, and future insurance or financing.',
      },
      {
        title: 'Oil/gas pipeline restrictions',
        description:
          'Pipeline corridors may impose construction and access restrictions. These can affect whether the property is saleable, buildable, and safe for residential or commercial use.',
      },
      {
        title: 'Catchment-area restrictions',
        description:
          'Catchment or recharge areas protect groundwater and water retention. Building in these zones may be tightly controlled, especially in rapidly expanding urban or peri-urban corridors around Hyderabad.',
      },
      {
        title: 'Applicable environmental clearances',
        description:
          'Some projects require environmental review when the land impacts drainage, recharge, ecology, or local infrastructure. This is especially relevant in industrial edges, tank beds, and newly developing layouts.',
      },
    ],
  },
  {
    title: 'Registration & Transaction Compliance',
    summary:
      'For Telangana real-estate transactions, title, registration, stamp duty, and circle-rate compliance are critical. The legal transfer becomes complete only when the documents, fees, and revenue records are properly processed and recorded.',
    officialLinks: [
      { label: 'Registration & Stamps Department', href: 'https://registration.telangana.gov.in/' },
      { label: 'TG RERA', href: 'https://tgrera.telangana.gov.in/' },
    ],
    items: [
      {
        title: 'Property registration requirements',
        description:
          'A property purchase is not legally complete until the deed is properly registered with the competent authority. In Telangana, both the title validity and the registration process must be checked before any final payment is made.',
      },
      {
        title: 'Sale-deed requirements',
        description:
          'The sale deed is the principal legal document that transfers ownership. It must state the full property description, parties, consideration, conditions, and due registration. Buyers should review this before execution.',
      },
      {
        title: 'Stamp duty',
        description:
          'Stamp duty varies based on the property value, locality, and transaction type. In Telangana, it is calculated according to the applicable rates and can materially change the total cost of purchase.',
      },
      {
        title: 'Registration charges',
        description:
          'Registration charges are separate from stamp duty and are paid for the legal recording of the transfer. These costs should be budgeted before closing.',
      },
      {
        title: 'Applicable government market value',
        description:
          'Government market value or circle rate can determine the taxable basis and the real legal value used for registration. This is critical in older or under-reported transactions.',
        link: 'https://registration.telangana.gov.in/',
        linkLabel: 'View registration rules',
      },
      {
        title: 'Mutation/name-transfer requirements',
        description:
          'Mutation updates the revenue records so the new owner is reflected in municipal and local administration records. This is often needed after registry, especially in inherited or older properties.',
      },
      {
        title: 'Power of Attorney requirements',
        description:
          'A Power of Attorney can legalize representation in a transaction, but it must be valid, properly stamped, and registered where required. Poorly drafted POA documents are a common source of disputes.',
      },
      {
        title: 'Gift/partition/settlement documentation, where applicable',
        description:
          'Transfers through inheritance, family partition, settlement, or gifting require additional legal records and review. These cases are not always treated the same as standard sale transactions.',
      },
      {
        title: 'Mortgage/loan-related registration',
        description:
          'If the property has a mortgage, charge, or loan encumbrance, it must be cleared or disclosed in the transfer documentation. Buyers should check this before accepting title or possession.',
      },
      {
        title: 'Release of mortgage/charge',
        description:
          'An outstanding mortgage or charge should be released before ownership is transferred to the buyer. Any unpaid charge can continue to affect the property even after a sale is agreed.',
      },
      {
        title: 'Tax compliance',
        description:
          'Property tax, pending local dues, and outstanding development charges can create legal and financial risk. A transaction should not close without checking the property tax status and any municipal liabilities.',
      },
      {
        title: 'TDS requirements for applicable property transactions',
        description:
          'Tax deducted at source may apply in certain transactions. This affects payment flow, documentation, and the compliance obligations of the buyer or seller in a registered property deal.',
      },
    ],
  },
  {
    title: 'Documents Your Application Should Verify',
    summary:
      'Before purchase, verify the title chain, approvals, and legal records. In Telangana, a property can appear attractive on paper but still carry hidden risks if the chain of documents, approvals, or encumbrances is incomplete.',
    officialLinks: [
      { label: 'TG RERA', href: 'https://tgrera.telangana.gov.in/' },
      { label: 'Registration & Stamps', href: 'https://registration.telangana.gov.in/' },
    ],
    items: [
      {
        title: 'Sale deed',
        description:
          'The sale deed is the key legal document proving ownership transfer. Check the plot or unit details, seller identity, consideration, and registration status before paying the balance amount.',
      },
      {
        title: 'Mother deed',
        description:
          'The mother deed traces the property history and helps establish the original ownership chain. It is critical when there are old boundaries, inherited land, or multiple prior transfers.',
      },
      {
        title: 'Link documents',
        description:
          'Link documents connect historical transfers to the current ownership records. These help confirm continuity in title and reduce the risk of title disputes.',
      },
      {
        title: 'Encumbrance Certificate',
        description:
          'The EC shows whether the property is free from legal liabilities like mortgages, charges, court attachments, or pending dues. It is one of the most important documents to check before purchase.',
      },
      {
        title: 'Pattadar/revenue records, where applicable',
        description:
          'Revenue records confirm the person recognized as the owner for land and agricultural records. These records are especially relevant for older plots, land parcels, and non-apartment properties.',
      },
      {
        title: 'Survey records',
        description:
          'Survey and measurement records confirm boundaries, dimensions, and site geometry. They help ensure the land matches the sale document and that no adjacent encroachment or boundary dispute exists.',
      },
      {
        title: 'Land-use certificate',
        description:
          'This proves the land is intended for the stated purpose, whether residential, industrial, or agricultural. A mismatch between land use and intended use is a major risk factor.',
      },
      {
        title: 'Land-conversion documentation, where applicable',
        description:
          'If agricultural land was converted for non-agricultural use, the conversion record matters. In Telangana, the validity of conversion and subsequent approvals often affects legal resale and construction ability.',
      },
      {
        title: 'Layout approval',
        description:
          'A valid layout approval confirms the printed plan of the development has authority approval. Buyers should check whether the layout is approved, released, and consistent with the property being sold.',
      },
      {
        title: 'Building permission',
        description:
          'A building permit confirms the project was approved by the competent authority and constructed in line with the sanctioned plan. This is critical for apartments, villas, and commercial structures.',
      },
      {
        title: 'Approved building plan',
        description:
          'The approved plan is the legal basis for construction and should be compared with the actual built structure. Mismatches can affect occupancy, resale, and future compliance.',
      },
      {
        title: 'RERA registration certificate',
        description:
          'Projects regulated under RERA must be registered and should provide buyers with clear disclosures about approvals, timelines, and project compliance. Always check the project status before booking a unit.',
        link: 'https://tgrera.telangana.gov.in/',
        linkLabel: 'Check RERA',
      },
      {
        title: 'Development agreement/JDA, where applicable',
        description:
          'Joint development arrangements can be complex and are common in land and under-construction projects. Review the agreement carefully to understand rights, obligations, and possession terms.',
      },
      {
        title: 'Power of Attorney, where applicable',
        description:
          'If a seller or developer is acting through an attorney, the POA must be valid and properly executed. This is especially important in inherited, family, or developer-led transactions.',
      },
      {
        title: 'Completion Certificate',
        description:
          'The Completion Certificate confirms the project has been completed according to the approved plan and is ready for final handover. This is often required before possession and registration finalization.',
      },
      {
        title: 'Occupancy Certificate',
        description:
          'The OC is essential for lawful occupation and possession. Check that it is issued in the correct manner and not withheld due to pending compliance or approvals.',
      },
      {
        title: 'Required NOCs',
        description:
          'Some projects need no-objection certificates from local bodies, utilities, or authorities, depending on the land and project type. Missing NOCs can delay possession or create legal disputes later.',
      },
      {
        title: 'Tax/property-tax records',
        description:
          'Reviewing tax records confirms whether there are unpaid dues or outstanding liabilities linked to the property. These can become a financial burden after closing.',
      },
      {
        title: 'Mortgage/charge details',
        description:
          'A mortgage or charge on the property can seriously affect title and transfer ability. A proper title search and EC review can reveal these conditions early.',
      },
      {
        title: 'Litigation/court-case verification',
        description:
          'Any pending litigation or title dispute can impact rights, possession, and realization value. Always verify the legal history before making a purchase decision.',
      },
    ],
  },
]
