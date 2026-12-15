export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-mys" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.malaysiamarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Mys" as const;
export const ONTOLOGY_DISPLAY_NAME = "Malaysia Public-Sector Market-Entry & Procurement Compliance" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking Malaysian public-sector market-entry compliance across MOF certificates, SSM registrations, LHDN tax status, and regional culture catalogs." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/malaysia-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MofCertificate": "entityId",
  "SsmRegistration": "entityId",
  "LhdnTaxStatus": "entityId",
  "CultureCatalogEntry": "entityId",
  "MarketEntryPhase": "entityId",
  "ComplianceGovernor": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-mof-certificate": {
    "objectType": "MofCertificate",
    "primaryKey": "entityId"
  },
  "confirm-ssm-registration": {
    "objectType": "SsmRegistration",
    "primaryKey": "entityId"
  },
  "update-lhdn-filing-status": {
    "objectType": "LhdnTaxStatus",
    "primaryKey": "entityId"
  },
  "advance-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "entityId"
  },
  "run-compliance-governor": {
    "objectType": "ComplianceGovernor",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
