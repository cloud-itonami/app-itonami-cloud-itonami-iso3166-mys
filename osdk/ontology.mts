import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-mys under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMofCertificate = defineObject({
  apiName: "MofCertificate",
  displayName: "MOF Certificate",
  pluralDisplayName: "MOF Certificates",
  description: "A Ministry of Finance Malaysia certificate governing ePerolehan/MyProcurement eligibility for public-sector vendors.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    certificateNumber: str(),
    issuingAuthority: str(),
    validFrom: ts(),
    validUntil: ts(),
    isExpired: bool(),
    procurementPortal: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSsmRegistration = defineObject({
  apiName: "SsmRegistration",
  displayName: "SSM Company Registration",
  pluralDisplayName: "SSM Company Registrations",
  description: "A registration record with Suruhanjaya Syarikat Malaysia (Companies Commission of Malaysia).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    companyName: str(),
    registrationNumber: str(),
    registrationDate: ts(),
    status: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLhdnTaxStatus = defineObject({
  apiName: "LhdnTaxStatus",
  displayName: "LHDN Tax Status",
  pluralDisplayName: "LHDN Tax Statuses",
  description: "Tax registration and filing status with Lembaga Hasil Dalam Negeri Malaysia (Inland Revenue Board).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taxIdentificationNumber: str(),
    filingStatus: str(),
    lastFilingDate: ts(),
    outstandingAmount: dbl(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCultureCatalogEntry = defineObject({
  apiName: "CultureCatalogEntry",
  displayName: "Regional Culture Catalog Entry",
  pluralDisplayName: "Regional Culture Catalog Entrys",
  description: "A single entry in the Malaysia national-level regional-culture catalog (dishes, crafts, festivals, heritage).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iso3166Code: str(),
    category: str(),
    name: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryPhase = defineObject({
  apiName: "MarketEntryPhase",
  displayName: "Market-Entry Phase",
  pluralDisplayName: "Market-Entry Phases",
  description: "A phase in the public-sector market-entry compliance workflow for a vendor entity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    sequence: int(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernor = defineObject({
  apiName: "ComplianceGovernor",
  displayName: "Compliance Governor",
  pluralDisplayName: "Compliance Governors",
  description: "The governance entity that orchestrates market-entry compliance checks and enforces invariants across certificates, registrations, and tax statuses.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorName: str(),
    iso3166Code: str(),
    lastRunAt: ts(),
    isOperational: bool(),
    violationCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMofCertificateForRegistration = defineLink({
  apiName: "mofCertificateForRegistration",
  one: {
    object: objMofCertificate,
    metadata: {
      apiName: "registrations",
      displayName: "registrations",
      pluralDisplayName: "registrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSsmRegistration,
    metadata: {
      apiName: "certificate",
      displayName: "certificate",
      pluralDisplayName: "certificate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLhdnTaxStatusForRegistration = defineLink({
  apiName: "lhdnTaxStatusForRegistration",
  one: {
    object: objLhdnTaxStatus,
    metadata: {
      apiName: "registrations",
      displayName: "registrations",
      pluralDisplayName: "registrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSsmRegistration,
    metadata: {
      apiName: "taxStatus",
      displayName: "taxStatus",
      pluralDisplayName: "taxStatus",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMarketEntryPhaseForRegistration = defineLink({
  apiName: "marketEntryPhaseForRegistration",
  one: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "registrations",
      displayName: "registrations",
      pluralDisplayName: "registrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSsmRegistration,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComplianceGovernorOverseesPhase = defineLink({
  apiName: "complianceGovernorOverseesPhase",
  one: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "governor",
      displayName: "governor",
      pluralDisplayName: "governor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCultureCatalogEntryForCountry = defineLink({
  apiName: "cultureCatalogEntryForCountry",
  one: {
    object: objCultureCatalogEntry,
    metadata: {
      apiName: "governors",
      displayName: "governors",
      pluralDisplayName: "governors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "catalogEntry",
      displayName: "catalogEntry",
      pluralDisplayName: "catalogEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionVerifyMofCertificate = defineCreateObjectAction({
  objectType: objMofCertificate,
  apiName: "verify-mof-certificate",
  displayName: "Verify MOF Certificate",
  description: "Re-validate a MOF certificate against ePerolehan/MyProcurement and update isExpired status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    certificateNumber: reqStr(),
    issuingAuthority: reqStr(),
    validFrom: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConfirmSsmRegistration = defineCreateObjectAction({
  objectType: objSsmRegistration,
  apiName: "confirm-ssm-registration",
  displayName: "Confirm SSM Registration",
  description: "Verify a company registration with Suruhanjaya Syarikat Malaysia and set isVerified to true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    companyName: reqStr(),
    registrationNumber: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateLhdnFilingStatus = defineCreateObjectAction({
  objectType: objLhdnTaxStatus,
  apiName: "update-lhdn-filing-status",
  displayName: "Update LHDN Filing Status",
  description: "Record a new tax filing or payment event and update filingStatus and lastFilingDate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taxIdentificationNumber: reqStr(),
    filingStatus: reqStr(),
    lastFilingDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceMarketEntryPhase = defineCreateObjectAction({
  objectType: objMarketEntryPhase,
  apiName: "advance-market-entry-phase",
  displayName: "Advance Market-Entry Phase",
  description: "Transition a phase from in-progress to completed and record the completedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    sequence: reqInt(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunComplianceGovernor = defineCreateObjectAction({
  objectType: objComplianceGovernor,
  apiName: "run-compliance-governor",
  displayName: "Run Compliance Governor",
  description: "Execute a full governance evaluation across all linked certificates, registrations, and tax statuses.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    governorName: reqStr(),
    iso3166Code: reqStr(),
    lastRunAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
