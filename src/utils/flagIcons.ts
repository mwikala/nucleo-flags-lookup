import type { ComponentType } from 'react'
import type { IconProps } from 'nucleo-flags'
import * as FlagIcons from 'nucleo-flags'

type FlagIconKey = Extract<keyof typeof FlagIcons, `Icon${string}`>
export type FlagIconComponent = ComponentType<IconProps>

const FLAG_ICON_MAP: Record<string, FlagIconKey> = {
  AF: 'IconAfghanistan',
  AX: 'IconAalandIslands',
  AL: 'IconAlbania',
  DZ: 'IconAlgeria',
  AD: 'IconAndorra',
  AO: 'IconAngola',
  AI: 'IconAnguilla',
  AQ: 'IconAntarctica',
  AG: 'IconAntiguaBarbuda',
  AR: 'IconArgentina',
  AM: 'IconArmenia',
  AW: 'IconAruba',
  AU: 'IconAustralia',
  AT: 'IconAustria',
  AZ: 'IconAzerbaijan',
  BS: 'IconBahamas',
  BH: 'IconBahrain',
  BD: 'IconBangladesh',
  BB: 'IconBarbados',
  BY: 'IconBelarus',
  BE: 'IconBelgium',
  BZ: 'IconBelize',
  BJ: 'IconBenin',
  BM: 'IconBermuda',
  BT: 'IconBhutan',
  BO: 'IconBolivia',
  BQ: 'IconNetherlandsAntilles',
  BA: 'IconBosniaHerzegovina',
  BW: 'IconBotswana',
  BR: 'IconBrazil',
  BN: 'IconBrunei',
  BG: 'IconBulgaria',
  BF: 'IconBurkinaFaso',
  BI: 'IconBurundi',
  CV: 'IconCapeVerde',
  KH: 'IconCambodia',
  CM: 'IconCameroon',
  CA: 'IconCanada',
  KY: 'IconCaymanIslands',
  CF: 'IconCentralAfricanRepublic',
  TD: 'IconChad',
  CL: 'IconChile',
  CN: 'IconChina',
  CO: 'IconColombia',
  KM: 'IconComoros',
  CG: 'IconRepublicCongo',
  CD: 'IconDemocraticRepublicCongo',
  CK: 'IconCookIslands',
  CR: 'IconCostaRica',
  CI: 'IconIvoryCoast',
  HR: 'IconCroatia',
  CU: 'IconCuba',
  CW: 'IconCuracao',
  CY: 'IconCyprus',
  CZ: 'IconCzechia',
  DK: 'IconDenmark',
  DJ: 'IconDjibouti',
  DM: 'IconDominica',
  DO: 'IconDominicanRepublic',
  EC: 'IconEcuador',
  EG: 'IconEgypt',
  SV: 'IconElSalvador',
  GQ: 'IconEquatorialGuinea',
  ER: 'IconEritrea',
  EE: 'IconEstonia',
  SZ: 'IconEswatini',
  ET: 'IconEthiopia',
  FK: 'IconFalklandIslands',
  FO: 'IconFaroeIslands',
  FJ: 'IconFiji',
  FI: 'IconFinland',
  FR: 'IconFrance',
  GF: 'IconFrenchGuiana',
  PF: 'IconFrenchPolynesia',
  GA: 'IconGabon',
  GM: 'IconGambia',
  GE: 'IconGeorgia',
  DE: 'IconGermany',
  GH: 'IconGhana',
  GI: 'IconGibraltar',
  GR: 'IconGreece',
  GL: 'IconGreenland',
  GD: 'IconGrenada',
  GP: 'IconGuadeloupe',
  GT: 'IconGuatemala',
  GG: 'IconGuernsey',
  GN: 'IconGuinea',
  GW: 'IconGuineaBissau',
  GY: 'IconGuyana',
  HT: 'IconHaiti',
  VA: 'IconVaticanCity',
  HN: 'IconHonduras',
  HK: 'IconHongKong',
  HU: 'IconHungary',
  IS: 'IconIceland',
  IN: 'IconIndia',
  ID: 'IconIndonesia',
  IR: 'IconIran',
  IQ: 'IconIraq',
  IE: 'IconIreland',
  IM: 'IconIsleOfMan',
  IL: 'IconIsrael',
  IT: 'IconItaly',
  JM: 'IconJamaica',
  JP: 'IconJapan',
  JE: 'IconJersey',
  JO: 'IconJordan',
  KZ: 'IconKazakhstan',
  KE: 'IconKenya',
  KI: 'IconKiribati',
  KP: 'IconNorthKorea',
  KR: 'IconSouthKorea',
  KW: 'IconKuwait',
  KG: 'IconKyrgyzstan',
  LA: 'IconLaos',
  LV: 'IconLatvia',
  LB: 'IconLebanon',
  LS: 'IconLesotho',
  LR: 'IconLiberia',
  LY: 'IconLibya',
  LI: 'IconLiechtenstein',
  LT: 'IconLithuania',
  LU: 'IconLuxembourg',
  MO: 'IconMacau',
  MG: 'IconMadagascar',
  MW: 'IconMalawi',
  MY: 'IconMalaysia',
  MV: 'IconMaldives',
  ML: 'IconMali',
  MT: 'IconMalta',
  MH: 'IconMarshallIslands',
  MQ: 'IconMartinique',
  MR: 'IconMauritania',
  MU: 'IconMauritius',
  MX: 'IconMexico',
  FM: 'IconMicronesia',
  MD: 'IconMoldova',
  MC: 'IconMonaco',
  MN: 'IconMongolia',
  ME: 'IconMontenegro',
  MA: 'IconMorocco',
  MZ: 'IconMozanbique',
  MM: 'IconMyanmar',
  NA: 'IconNamibia',
  NR: 'IconNauru',
  NP: 'IconNepal',
  NL: 'IconNetherlands',
  NC: 'IconNewCaledonia',
  NZ: 'IconNewZealand',
  NI: 'IconNicaragua',
  NE: 'IconNiger',
  NG: 'IconNigeria',
  NU: 'IconNiue',
  MK: 'IconNorthMacedonia',
  NO: 'IconNorway',
  OM: 'IconOman',
  PK: 'IconPakistan',
  PW: 'IconPalau',
  PS: 'IconPalestine',
  PA: 'IconPanama',
  PG: 'IconPapuaNewGuinea',
  PY: 'IconParaguay',
  PE: 'IconPeru',
  PH: 'IconPhilippines',
  PL: 'IconPoland',
  PT: 'IconPortugal',
  PR: 'IconPuertoRico',
  QA: 'IconQatar',
  RO: 'IconRomania',
  RU: 'IconRussia',
  RW: 'IconRwanda',
  KN: 'IconSaintKittsNevis',
  LC: 'IconSaintLucia',
  VC: 'IconSaintVincentGrenadines',
  WS: 'IconSamoa',
  SM: 'IconSanMarino',
  ST: 'IconSaoTomePrincipe',
  SA: 'IconSaudiArabia',
  SN: 'IconSenegal',
  RS: 'IconSerbia',
  SC: 'IconSeychelles',
  SL: 'IconSierraLeone',
  SG: 'IconSingapore',
  SX: 'IconSintMaarten',
  SK: 'IconSlovakia',
  SI: 'IconSlovenia',
  SB: 'IconSolomonIslands',
  SO: 'IconSomalia',
  ZA: 'IconSouthAfrica',
  GS: 'IconSouthGeorgiaSandwichIslands',
  SS: 'IconSouthSudan',
  ES: 'IconSpain',
  LK: 'IconSriLanka',
  SD: 'IconSudan',
  SR: 'IconSuriname',
  SE: 'IconSweden',
  CH: 'IconSwitzerland',
  SY: 'IconSyria',
  TW: 'IconTaiwan',
  TJ: 'IconTajikistan',
  TZ: 'IconTanzania',
  TH: 'IconThailand',
  TL: 'IconEastTimor',
  TG: 'IconTogo',
  TO: 'IconTonga',
  TT: 'IconTrinidadTobago',
  TN: 'IconTunisia',
  TR: 'IconTurkey',
  TM: 'IconTurkmenistan',
  TC: 'IconTurksAndCaicosIslands',
  TV: 'IconTuvalu',
  UG: 'IconUganda',
  UA: 'IconUkraine',
  AE: 'IconUnitedArabEmirates',
  GB: 'IconUnitedKingdom',
  US: 'IconUnitedStates',
  UY: 'IconUruguay',
  UZ: 'IconUzbekistan',
  VU: 'IconVanuatu',
  VE: 'IconVenezuela',
  VN: 'IconVietnam',
  VG: 'IconBritishVirginIslands',
  VI: 'IconUnitedStatesVirginIslands',
  EH: 'IconWesternSahara',
  YE: 'IconYemen',
  ZM: 'IconZambia',
  ZW: 'IconZimbabwe',
}

const CUSTOM_ICON_MAP: Record<string, FlagIconKey> = {
  UK: 'IconUnitedKingdom',
  XK: 'IconKosovo',
  KOS: 'IconKosovo',
  XKX: 'IconKosovo',
  EU: 'IconEurope',
  EUR: 'IconEurope',
  EUROPE: 'IconEurope',
  'GB-ENG': 'IconEngland',
  ENG: 'IconEngland',
  'GB-SCT': 'IconScotland',
  SCT: 'IconScotland',
  'GB-WLS': 'IconWales',
  WLS: 'IconWales',
  'GB-NIR': 'IconNorthenIreland',
  NIR: 'IconNorthenIreland',
  'ES-PV': 'IconBasque',
  BAS: 'IconBasque',
  'US-HI': 'IconHawaii',
  HI: 'IconHawaii',
  KUR: 'IconKurdistan',
  KRD: 'IconKurdistan',
  KURDISTAN: 'IconKurdistan',
}

const ALPHA3_TO_ALPHA2: Record<string, string> = {
  AFG: 'AF',
  ALA: 'AX',
  ALB: 'AL',
  DZA: 'DZ',
  ASM: 'AS',
  AND: 'AD',
  AGO: 'AO',
  AIA: 'AI',
  ATA: 'AQ',
  ATG: 'AG',
  ARG: 'AR',
  ARM: 'AM',
  ABW: 'AW',
  AUS: 'AU',
  AUT: 'AT',
  AZE: 'AZ',
  BHS: 'BS',
  BHR: 'BH',
  BGD: 'BD',
  BRB: 'BB',
  BLR: 'BY',
  BEL: 'BE',
  BLZ: 'BZ',
  BEN: 'BJ',
  BMU: 'BM',
  BTN: 'BT',
  BOL: 'BO',
  BES: 'BQ',
  BIH: 'BA',
  BWA: 'BW',
  BVT: 'BV',
  BRA: 'BR',
  IOT: 'IO',
  BRN: 'BN',
  BGR: 'BG',
  BFA: 'BF',
  BDI: 'BI',
  CPV: 'CV',
  KHM: 'KH',
  CMR: 'CM',
  CAN: 'CA',
  CYM: 'KY',
  CAF: 'CF',
  TCD: 'TD',
  CHL: 'CL',
  CHN: 'CN',
  CXR: 'CX',
  CCK: 'CC',
  COL: 'CO',
  COM: 'KM',
  COG: 'CG',
  COD: 'CD',
  COK: 'CK',
  CRI: 'CR',
  CIV: 'CI',
  HRV: 'HR',
  CUB: 'CU',
  CUW: 'CW',
  CYP: 'CY',
  CZE: 'CZ',
  DNK: 'DK',
  DJI: 'DJ',
  DMA: 'DM',
  DOM: 'DO',
  ECU: 'EC',
  EGY: 'EG',
  SLV: 'SV',
  GNQ: 'GQ',
  ERI: 'ER',
  EST: 'EE',
  SWZ: 'SZ',
  ETH: 'ET',
  FLK: 'FK',
  FRO: 'FO',
  FJI: 'FJ',
  FIN: 'FI',
  FRA: 'FR',
  GUF: 'GF',
  PYF: 'PF',
  ATF: 'TF',
  GAB: 'GA',
  GMB: 'GM',
  GEO: 'GE',
  DEU: 'DE',
  GHA: 'GH',
  GIB: 'GI',
  GRC: 'GR',
  GRL: 'GL',
  GRD: 'GD',
  GLP: 'GP',
  GUM: 'GU',
  GTM: 'GT',
  GGY: 'GG',
  GIN: 'GN',
  GNB: 'GW',
  GUY: 'GY',
  HTI: 'HT',
  HMD: 'HM',
  VAT: 'VA',
  HND: 'HN',
  HKG: 'HK',
  HUN: 'HU',
  ISL: 'IS',
  IND: 'IN',
  IDN: 'ID',
  IRN: 'IR',
  IRQ: 'IQ',
  IRL: 'IE',
  IMN: 'IM',
  ISR: 'IL',
  ITA: 'IT',
  JAM: 'JM',
  JPN: 'JP',
  JEY: 'JE',
  JOR: 'JO',
  KAZ: 'KZ',
  KEN: 'KE',
  KIR: 'KI',
  PRK: 'KP',
  KOR: 'KR',
  KWT: 'KW',
  KGZ: 'KG',
  LAO: 'LA',
  LVA: 'LV',
  LBN: 'LB',
  LSO: 'LS',
  LBR: 'LR',
  LBY: 'LY',
  LIE: 'LI',
  LTU: 'LT',
  LUX: 'LU',
  MAC: 'MO',
  MDG: 'MG',
  MWI: 'MW',
  MYS: 'MY',
  MDV: 'MV',
  MLI: 'ML',
  MLT: 'MT',
  MHL: 'MH',
  MTQ: 'MQ',
  MRT: 'MR',
  MUS: 'MU',
  MYT: 'YT',
  MEX: 'MX',
  FSM: 'FM',
  MDA: 'MD',
  MCO: 'MC',
  MNG: 'MN',
  MNE: 'ME',
  MSR: 'MS',
  MAR: 'MA',
  MOZ: 'MZ',
  MMR: 'MM',
  NAM: 'NA',
  NRU: 'NR',
  NPL: 'NP',
  NLD: 'NL',
  NCL: 'NC',
  NZL: 'NZ',
  NIC: 'NI',
  NER: 'NE',
  NGA: 'NG',
  NIU: 'NU',
  NFK: 'NF',
  MKD: 'MK',
  MNP: 'MP',
  NOR: 'NO',
  OMN: 'OM',
  PAK: 'PK',
  PLW: 'PW',
  PSE: 'PS',
  PAN: 'PA',
  PNG: 'PG',
  PRY: 'PY',
  PER: 'PE',
  PHL: 'PH',
  PCN: 'PN',
  POL: 'PL',
  PRT: 'PT',
  PRI: 'PR',
  QAT: 'QA',
  REU: 'RE',
  ROU: 'RO',
  RUS: 'RU',
  RWA: 'RW',
  BLM: 'BL',
  SHN: 'SH',
  KNA: 'KN',
  LCA: 'LC',
  MAF: 'MF',
  SPM: 'PM',
  VCT: 'VC',
  WSM: 'WS',
  SMR: 'SM',
  STP: 'ST',
  SAU: 'SA',
  SEN: 'SN',
  SRB: 'RS',
  SYC: 'SC',
  SLE: 'SL',
  SGP: 'SG',
  SXM: 'SX',
  SVK: 'SK',
  SVN: 'SI',
  SLB: 'SB',
  SOM: 'SO',
  ZAF: 'ZA',
  SGS: 'GS',
  SSD: 'SS',
  ESP: 'ES',
  LKA: 'LK',
  SDN: 'SD',
  SUR: 'SR',
  SJM: 'SJ',
  SWE: 'SE',
  CHE: 'CH',
  SYR: 'SY',
  TWN: 'TW',
  TJK: 'TJ',
  TZA: 'TZ',
  THA: 'TH',
  TLS: 'TL',
  TGO: 'TG',
  TKL: 'TK',
  TON: 'TO',
  TTO: 'TT',
  TUN: 'TN',
  TUR: 'TR',
  TKM: 'TM',
  TCA: 'TC',
  TUV: 'TV',
  UGA: 'UG',
  UKR: 'UA',
  ARE: 'AE',
  GBR: 'GB',
  USA: 'US',
  UMI: 'UM',
  URY: 'UY',
  UZB: 'UZ',
  VUT: 'VU',
  VEN: 'VE',
  VNM: 'VN',
  VGB: 'VG',
  VIR: 'VI',
  WLF: 'WF',
  ESH: 'EH',
  YEM: 'YE',
  ZMB: 'ZM',
  ZWE: 'ZW',
}

const NORMALIZED_ALPHA2_OVERRIDES: Record<string, string> = {
  UK: 'GB',
}

const fallbackRegionNames =
  typeof Intl !== 'undefined' && 'DisplayNames' in Intl
    ? new Intl.DisplayNames(['en'], { type: 'region' })
    : undefined

function resolveAlpha2(code: string): string | undefined {
  const upper = code.toUpperCase()
  if (upper in NORMALIZED_ALPHA2_OVERRIDES) {
    return NORMALIZED_ALPHA2_OVERRIDES[upper]
  }
  if (upper.length === 2) {
    return upper
  }
  if (upper.length === 3 && upper in ALPHA3_TO_ALPHA2) {
    return ALPHA3_TO_ALPHA2[upper]
  }
  if (upper.includes('-')) {
    const base = upper.split('-')[0]
    return resolveAlpha2(base)
  }
  return undefined
}

function lookupIconKeyByAlpha2(alpha2: string): FlagIconKey | undefined {
  return FLAG_ICON_MAP[alpha2] ?? CUSTOM_ICON_MAP[alpha2]
}

function lookupIconKeyByRegionName(name: string): FlagIconKey | undefined {
  const sanitized = name
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/U\.S\./gi, 'US')
    .replace(/U\.K\./gi, 'UK')
    .replace(/['’`‛]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[-,/]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase()

  const direct = CUSTOM_ICON_MAP[sanitized.toUpperCase()]
  if (direct) {
    return direct
  }

  const replacements: Record<string, FlagIconKey> = {
    'antigua and barbuda': 'IconAntiguaBarbuda',
    'bosnia and herzegovina': 'IconBosniaHerzegovina',
    'cote divoire': 'IconIvoryCoast',
    'caribbean netherlands': 'IconNetherlandsAntilles',
    'democratic republic of the congo': 'IconDemocraticRepublicCongo',
    'congo kinshasa': 'IconDemocraticRepublicCongo',
    'congo': 'IconRepublicCongo',
    'macao sar china': 'IconMacau',
    'hong kong sar china': 'IconHongKong',
    'gambia the': 'IconGambia',
    'bahamas the': 'IconBahamas',
    'korea republic of': 'IconSouthKorea',
    'korea democratic peoples republic of': 'IconNorthKorea',
    'micronesia federated states of': 'IconMicronesia',
    'moldova republic of': 'IconMoldova',
    'macedonia republic of': 'IconNorthMacedonia',
    'palestinian territories': 'IconPalestine',
    'russian federation': 'IconRussia',
    'syrian arab republic': 'IconSyria',
    'cabo verde': 'IconCapeVerde',
    'taiwan province of china': 'IconTaiwan',
    'tanzania united republic of': 'IconTanzania',
    turkiye: 'IconTurkey',
    'venezuela bolivarian republic of': 'IconVenezuela',
    'viet nam': 'IconVietnam',
    'virgin islands us': 'IconUnitedStatesVirginIslands',
    'virgin islands british': 'IconBritishVirginIslands',
    'timor leste': 'IconEastTimor',
    'sao tome and principe': 'IconSaoTomePrincipe',
    'saint kitts and nevis': 'IconSaintKittsNevis',
    'saint vincent and the grenadines': 'IconSaintVincentGrenadines',
    'saint lucia': 'IconSaintLucia',
    'south georgia and the south sandwich islands':
      'IconSouthGeorgiaSandwichIslands',
    'turks and caicos islands': 'IconTurksAndCaicosIslands',
    'united states of america': 'IconUnitedStates',
    'united kingdom of great britain and northern ireland': 'IconUnitedKingdom',
    mozambique: 'IconMozanbique',
    'us virgin islands': 'IconUnitedStatesVirginIslands',
    'republic of the congo': 'IconRepublicCongo',
    'lao peoples democratic republic': 'IconLaos',
    'trinidad and tobago': 'IconTrinidadTobago',
  }

  if (sanitized in replacements) {
    return replacements[sanitized]
  }

  const pascal = sanitized
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join('')

  const candidate = `Icon${pascal}` as FlagIconKey
  if (candidate in FlagIcons) {
    return candidate
  }

  return undefined
}

export function getFlagIconName(code: string): FlagIconKey | undefined {
  if (!code?.trim()) {
    return undefined
  }

  const trimmed = code.trim().toUpperCase()

  if (trimmed in CUSTOM_ICON_MAP) {
    return CUSTOM_ICON_MAP[trimmed]
  }

  const alpha2 = resolveAlpha2(trimmed)
  if (alpha2) {
    const mapped = lookupIconKeyByAlpha2(alpha2)
    if (mapped) {
      return mapped
    }
  }

  const fromName = lookupIconKeyByRegionName(code.trim())
  if (fromName) {
    return fromName
  }

  const fromUpperName = lookupIconKeyByRegionName(trimmed)
  if (fromUpperName) {
    return fromUpperName
  }

  if (fallbackRegionNames) {
    let regionName: string | undefined
    try {
      regionName = fallbackRegionNames.of(trimmed) as string | undefined
    } catch {
      regionName = undefined
    }
    if (regionName) {
      const iconFromName = lookupIconKeyByRegionName(regionName)
      if (iconFromName) {
        return iconFromName
      }
    }
  }

  return undefined
}

export function getFlagIcon(
  code: string,
): FlagIconComponent | undefined {
  const iconName = getFlagIconName(code)
  if (!iconName) {
    return undefined
  }
  return FlagIcons[iconName] as FlagIconComponent
}
