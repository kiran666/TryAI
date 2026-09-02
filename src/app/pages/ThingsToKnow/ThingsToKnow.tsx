import './ThingsToKnow.scss'

const sections = [
  {
    title: 'Building & Construction Compliance',
    summary:
      'TG-bPASS specifically covers building permissions, layout permissions, land-use and land-conversion services, and occupancy certificates, with requirements varying by plot size, building height and type of development.',
    items: [
      {
        title: 'TG-bPASS requirements',
        description:
          'This is the key approval channel for building permissions, layout permissions, occupancy certificates and other statutory clearances in Telangana. It determines whether the project is legally permissible before construction, sale or occupation.',
      },
      {
        title: 'Building-plan approval',
        description:
          'The building plan must be approved before construction begins. Approval confirms the design complies with local rules for structure, setbacks, height, utilities and safety.',
      },
      {
        title: 'Self-certification requirements',
        description:
          'Some builders and developers may use self-certification provisions for eligible categories, but the structure still has to meet legal standards and remain open to verification by authorities.',
      },
      {
        title: 'Applicable building rules',
        description:
          'Every project has to follow the local building code, zoning rules and development controls that apply to that property, including rules specific to the locality and use.',
      },
      {
        title: 'Setback requirements',
        description:
          'Setbacks define how far the building must stay from boundaries, roads and adjacent properties. They are critical for ventilation, fire movement, drainage and safety.',
      },
      {
        title: 'Floor/height restrictions',
        description:
          'Restrictions on floor count and building height help maintain urban planning standards, keep roads and utilities manageable and avoid overloading a site beyond permitted limits.',
      },
      {
        title: 'Floor-area/building-development requirements',
        description:
          'This covers plot coverage, FSI/FAR limits, permissible built-up area and overall development ratios that determine how much can be built on a given site.',
      },
      {
        title: 'Structural-safety requirements',
        description:
          'The building must be designed and constructed to withstand loads, soil conditions and weather conditions. Structural safety is a basic requirement for long-term habitability and legality.',
      },
      {
        title: 'Fire-safety requirements, where applicable',
        description:
          'High-rise or certain building types must include fire exits, staircases, firefighting arrangements, emergency access and compliance with fire-safety norms.',
      },
      {
        title: 'Parking requirements',
        description:
          'Parking rules regulate the number and type of spaces required based on building use, unit count and local bylaws. These requirements affect both legal compliance and practical usability.',
      },
      {
        title: 'Water and sewerage requirements',
        description:
          'The site must have adequate water supply, sewerage connection and waste disposal arrangements to support occupancy and avoid public-health hazards.',
      },
      {
        title: 'Storm-water drainage requirements',
        description:
          'Rainwater must be managed properly to reduce flooding, avoid waterlogging and protect nearby roads, drains and properties from overflow or damage.',
      },
      {
        title: 'Rainwater-harvesting requirements',
        description:
          'Rainwater harvesting helps collect and recharge water and is often mandated in many urban and development layouts to support water conservation.',
      },
      {
        title: 'Environmental requirements, where applicable',
        description:
          'This covers ecological, pollution or site-impact conditions that may apply depending on location, project type or soil and groundwater sensitivity.',
      },
      {
        title: 'Occupancy Certificate (OC)',
        description:
          'An OC is the approval that confirms the building has been completed as per the sanctioned plan and can be legally occupied. Without it, possession and use may be restricted.',
      },
      {
        title: 'Completion requirements',
        description:
          'Completion means the project has met all approved construction conditions, final inspections and utility arrangements before occupancy or registration can proceed.',
      },
    ],
  },
  {
    title: 'Water Bodies, Environment & Restricted Areas',
    summary:
      'Telangana layout regulations include specific restrictions around water bodies, nalas, canals, airport and defence areas, and other protected or restricted zones.',
    items: [
      {
        title: 'Lake/kunta/FTL restrictions',
        description:
          'Structures near lakes, kuntas or flood-tolerance lines may be prohibited or require special approvals. These areas are protected to prevent encroachment and flooding.',
      },
      {
        title: 'Buffer-zone requirements',
        description:
          'Buffer zones are reserved strips around water bodies, drains or sensitive areas. They protect the environment and prevent unsafe construction near vulnerable land.',
      },
      {
        title: 'Nala/canal/vagu restrictions',
        description:
          'Encroachment or development near drainage channels and canals can be illegal, as these channels carry storm water and protect the wider area from waterlogging.',
      },
      {
        title: 'River-buffer requirements',
        description:
          'River or stream buffers help preserve natural flow, reduce erosion and maintain flood safety. Development close to a river often faces stricter restrictions.',
      },
      {
        title: 'Conservation-zone restrictions',
        description:
          'Conservation zones are protected due to environmental, ecological or heritage value. Building here often requires extra approvals and may be restricted entirely.',
      },
      {
        title: 'Airport/aviation restrictions',
        description:
          'Sites near airports may face height caps or special permissions to avoid interference with flight paths or navigation systems.',
      },
      {
        title: 'Defence-area restrictions',
        description:
          'Properties near military or defence land may be subject to clearance conditions, permissions or limited development rights due to security requirements.',
      },
      {
        title: 'HT-line/electricity corridor restrictions',
        description:
          'High-tension corridors require setback and safety buffer rules to reduce risk from electrical hazards and maintain access for utility services.',
      },
      {
        title: 'Oil/gas pipeline restrictions',
        description:
          'Pipeline corridors carry safety restrictions on construction activities, building height and access to reduce the risk of accidents or damage.',
      },
      {
        title: 'Catchment-area restrictions',
        description:
          'Catchment or recharge zones are protected to preserve groundwater and water retention. Development must be carefully controlled here.',
      },
      {
        title: 'Applicable environmental clearances',
        description:
          'Certain projects need environmental scrutiny or clearances before they can proceed, especially if the site affects water, ecology, drainage or broader community impact.',
      },
    ],
  },
  {
    title: 'Registration & Transaction Compliance',
    items: [
      {
        title: 'Property registration requirements',
        description:
          'A property transfer is usually complete only when it is properly registered with the relevant government authority. Registration creates the legal record of ownership transfer.',
      },
      {
        title: 'Sale-deed requirements',
        description:
          'The sale deed is the principal legal document transferring ownership from seller to buyer and must be precise, accurate and properly stamped and registered.',
      },
      {
        title: 'Stamp duty',
        description:
          'Stamp duty is a government tax charged on property documents. It depends on the transaction value and state-specific rules and can be a major cost in property transfers.',
      },
      {
        title: 'Registration charges',
        description:
          'Registration charges are separate from stamp duty and are payable for the legal recording of the sale deed or transfer document.',
      },
      {
        title: 'Applicable government market value',
        description:
          'Transactions may be assessed against the government market value or circle rate, which can affect the tax and registration calculation for the deal.',
      },
      {
        title: 'Mutation/name-transfer requirements',
        description:
          'Mutation updates the revenue records so the new owner is reflected in local land records, tax records and municipal data after transfer.',
      },
      {
        title: 'Power of Attorney requirements',
        description:
          'A Power of Attorney may be used in some transactions, but it must be valid, correctly executed and legally enforceable for the transaction being carried out.',
      },
      {
        title: 'Gift/partition/settlement documentation, where applicable',
        description:
          'Property transfers through inheritance, family partition, settlement or gifting require specific legal documents and often additional verification beyond a standard sale.'
      },
      {
        title: 'Mortgage/loan-related registration',
        description:
          'If there is an existing mortgage, charge or financing, the legal status of the property and any release or registration requirements must be checked before final transfer.',
      },
      {
        title: 'Release of mortgage/charge',
        description:
          'When a property is being sold, any mortgage or outstanding charge should be discharged or released to give a clear title to the buyer.',
      },
      {
        title: 'Tax compliance',
        description:
          'Property owners must ensure that all relevant local tax, revenue and municipal dues are tracked and cleared to avoid disputes during transfer or possession.',
      },
      {
        title: 'TDS requirements for applicable property transactions',
        description:
          'Tax deducted at source may apply in some property transactions. It impacts the payment structure and the documentary compliance required at the time of sale.',
      },
    ],
  },
  {
    title: 'Documents Your Application Should Verify',
    items: [
      {
        title: 'Sale deed',
        description:
          'The sale deed records the legal transfer of ownership and should be reviewed for correct terms, parties, consideration and signatures.',
      },
      {
        title: 'Mother deed',
        description:
          'The mother deed traces the origin of the property title and helps establish the chain of ownership over generations.',
      },
      {
        title: 'Link documents',
        description:
          'Link documents connect the current ownership chain to earlier records and prove continuity in the title history of the property.',
      },
      {
        title: 'Encumbrance Certificate',
        description:
          'The Encumbrance Certificate confirms whether the property is free from legal liabilities such as mortgages, charges or pending encumbrances.',
      },
      {
        title: 'Pattadar/revenue records, where applicable',
        description:
          'Revenue records establish the person recognized as the owner in land administration records and are important in land and agriculture-related properties.',
      },
      {
        title: 'Survey records',
        description:
          'Survey records confirm boundaries, dimensions and site geometry and help validate that the property matches the legal land description.',
      },
      {
        title: 'Land-use certificate',
        description:
          'This shows the permitted use of the land, such as residential, commercial or agricultural, and helps confirm zoning compliance.',
      },
      {
        title: 'Land-conversion documentation, where applicable',
        description:
          'If agricultural land was converted for non-agricultural use, the conversion documents are essential to establish legal development rights.',
      },
      {
        title: 'Layout approval',
        description:
          'Layout approval confirms that the plotted development was sanctioned by the authority and follows the approved planning layout.',
      },
      {
        title: 'Building permission',
        description:
          'This is the formal permission to construct the building in line with the approved plans and local regulatory requirements.',
      },
      {
        title: 'Approved building plan',
        description:
          'The approved plan is the official design that the authority sanctioned and against which construction should be measured for compliance.',
      },
      {
        title: 'RERA registration certificate',
        description:
          'For projects subject to RERA, this certificate confirms the development is registered and compliant with the regulatory framework meant to protect buyers.',
      },
      {
        title: 'Development agreement/JDA, where applicable',
        description:
          'Joint development or development agreements may define rights, obligations and shares in the project and are important in under-construction or developer-led projects.',
      },
      {
        title: 'Power of Attorney, where applicable',
        description:
          'A Power of Attorney may authorize a representative to act for the owner or developer, but its validity and scope must be checked carefully.',
      },
      {
        title: 'Completion Certificate',
        description:
          'This confirms that the project was completed according to approved standards and can be treated as complete in legal and administrative terms.',
      },
      {
        title: 'Occupancy Certificate',
        description:
          'The OC is critical for lawful occupation or handing over possession, especially for apartments, villas and commercial buildings.',
      },
      {
        title: 'Required NOCs',
        description:
          'No Objection Certificates from utilities, authorities or stakeholders may be required depending on the project and location.',
      },
      {
        title: 'Tax/property-tax records',
        description:
          'Checking tax records helps confirm that municipal dues, property tax and other local liabilities are up to date and not pending.',
      },
      {
        title: 'Mortgage/charge details',
        description:
          'A clear understanding of mortgages or charges ensures the buyer is not inheriting an undisclosed legal burden on the property.',
      },
      {
        title: 'Litigation/court-case verification',
        description:
          'Any dispute, court case or title conflict must be identified before proceeding, since it can materially affect ownership safety and transaction value.',
      },
    ],
  },
]

const ThingsToKnow = () => {
  return (
    <div className="things-page">
      <div className="things-page__header">
        <p className="eyebrow">Punadhi</p>
        <h1>Things to Know</h1>
        <p className="intro-copy">
          Before buying, selling, or listing a property, it is important to verify legal,
          environmental and documentation requirements. This checklist helps you review the
          key compliance points before proceeding.
        </p>
      </div>

      <div className="things-accordion">
        {sections.map((section, sectionIndex) => (
          <details key={section.title} className="things-accordion__item" open={sectionIndex === 0}>
            <summary>
              <span>{section.title}</span>
              <span className="accordion-toggle" aria-hidden="true" />
            </summary>
            {section.summary && <p className="section-summary">{section.summary}</p>}
            <div className="accordion-content">
              {section.items.map((item) => (
                <details key={item.title} className="accordion-row">
                  <summary>
                    <span>{item.title}</span>
                    <span className="accordion-toggle accordion-toggle--small" aria-hidden="true" />
                  </summary>
                  <div className="accordion-row__content">
                    <p>{item.description}</p>
                  </div>
                </details>
              ))}
            </div>
          </details>
        ))}
      </div>
    </div>
  )
}

export default ThingsToKnow
