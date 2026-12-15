export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-bfa" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.bfamarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Bfa" as const;
export const ONTOLOGY_DISPLAY_NAME = "Burkina Faso Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governs the Burkina Faso (BFA) public-sector market-entry, ARCOP e-procurement, RCCM/IFU registration, and national culture-catalog compliance artifacts." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/bfa-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MarketEntryApplication": "entityId",
  "RccmRegistration": "entityId",
  "ArcopProcurement": "entityId",
  "CultureCatalogEntry": "entityId",
  "StatuteCompliance": "entityId",
  "GovernorDirective": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-market-entry-application": {
    "objectType": "MarketEntryApplication",
    "primaryKey": "entityId"
  },
  "verify-rccm-registration": {
    "objectType": "RccmRegistration",
    "primaryKey": "entityId"
  },
  "publish-arcop-tender": {
    "objectType": "ArcopProcurement",
    "primaryKey": "entityId"
  },
  "ingest-culture-catalog-entry": {
    "objectType": "CultureCatalogEntry",
    "primaryKey": "entityId"
  },
  "escalate-compliance-violation": {
    "objectType": "StatuteCompliance",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
