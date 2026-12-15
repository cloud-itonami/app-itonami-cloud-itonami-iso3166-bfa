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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-bfa under ADR-2608130100 and ADR-0093.",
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

export const objMarketEntryApplication = defineObject({
  apiName: "MarketEntryApplication",
  displayName: "Market-Entry Application",
  pluralDisplayName: "Market-Entry Applications",
  description: "A formal application for market entry into the Burkina Faso public-sector procurement system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    applicantName: str(),
    submissionTimestamp: ts(),
    status: str(),
    reviewScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRccmRegistration = defineObject({
  apiName: "RccmRegistration",
  displayName: "RCCM Registration",
  pluralDisplayName: "RCCM Registrations",
  description: "A commercial and company registry (Registre du Commerce et du Crédit Mobilier) registration record for Burkina Faso.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    registrationNumber: str(),
    registeredAt: ts(),
    isActive: bool(),
    capitalAmount: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objArcopProcurement = defineObject({
  apiName: "ArcopProcurement",
  displayName: "ARCOP Procurement Record",
  pluralDisplayName: "ARCOP Procurement Records",
  description: "A public procurement record managed through the ARCOP e-procurement platform for Burkina Faso.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tenderReference: str(),
    publishedAt: ts(),
    estimatedValue: dbl(),
    isAwarded: bool(),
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
  displayName: "Culture Catalog Entry",
  pluralDisplayName: "Culture Catalog Entrys",
  description: "A sourced entry in the national regional-culture catalog for Burkina Faso (dishes, crafts, festivals, heritage sites).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    category: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    summaryText: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteCompliance = defineObject({
  apiName: "StatuteCompliance",
  displayName: "Statute Compliance Record",
  pluralDisplayName: "Statute Compliance Records",
  description: "A compliance record tracking adherence to Burkina Faso statutory requirements for market-entry entities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ifuNumber: str(),
    lastVerifiedAt: ts(),
    isCompliant: bool(),
    violationCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDirective = defineObject({
  apiName: "GovernorDirective",
  displayName: "Governor Directive",
  pluralDisplayName: "Governor Directives",
  description: "A governance directive issued by the market-entry compliance governor to control actor behavior.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    directiveType: str(),
    issuedAt: ts(),
    isActive: bool(),
    priorityLevel: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkApplicationHasRegistration = defineLink({
  apiName: "applicationHasRegistration",
  one: {
    object: objMarketEntryApplication,
    metadata: {
      apiName: "registrationRecords",
      displayName: "registrationRecords",
      pluralDisplayName: "registrationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRccmRegistration,
    metadata: {
      apiName: "applicationRecord",
      displayName: "applicationRecord",
      pluralDisplayName: "applicationRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistrationParticipatesInProcurement = defineLink({
  apiName: "registrationParticipatesInProcurement",
  one: {
    object: objRccmRegistration,
    metadata: {
      apiName: "procurementRecords",
      displayName: "procurementRecords",
      pluralDisplayName: "procurementRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objArcopProcurement,
    metadata: {
      apiName: "registrationRecord",
      displayName: "registrationRecord",
      pluralDisplayName: "registrationRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistrationHasCompliance = defineLink({
  apiName: "registrationHasCompliance",
  one: {
    object: objRccmRegistration,
    metadata: {
      apiName: "complianceRecords",
      displayName: "complianceRecords",
      pluralDisplayName: "complianceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteCompliance,
    metadata: {
      apiName: "registrationRecord",
      displayName: "registrationRecord",
      pluralDisplayName: "registrationRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCatalogEntryInfluencesProcurement = defineLink({
  apiName: "catalogEntryInfluencesProcurement",
  one: {
    object: objCultureCatalogEntry,
    metadata: {
      apiName: "influencedProcurements",
      displayName: "influencedProcurements",
      pluralDisplayName: "influencedProcurements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objArcopProcurement,
    metadata: {
      apiName: "catalogEntry",
      displayName: "catalogEntry",
      pluralDisplayName: "catalogEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDirectiveGovernsApplication = defineLink({
  apiName: "governorDirectiveGovernsApplication",
  one: {
    object: objGovernorDirective,
    metadata: {
      apiName: "governedApplications",
      displayName: "governedApplications",
      pluralDisplayName: "governedApplications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryApplication,
    metadata: {
      apiName: "governingDirective",
      displayName: "governingDirective",
      pluralDisplayName: "governingDirective",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitMarketEntryApplication = defineCreateObjectAction({
  objectType: objMarketEntryApplication,
  apiName: "submit-market-entry-application",
  displayName: "Submit Market-Entry Application",
  description: "Creates a new market-entry application record and initiates the compliance review workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    applicantName: reqStr(),
    submissionTimestamp: reqTs(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyRccmRegistration = defineCreateObjectAction({
  objectType: objRccmRegistration,
  apiName: "verify-rccm-registration",
  displayName: "Verify RCCM Registration",
  description: "Validates an RCCM registration against the commercial registry and updates its active status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    registrationNumber: reqStr(),
    registeredAt: reqTs(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishArcopTender = defineCreateObjectAction({
  objectType: objArcopProcurement,
  apiName: "publish-arcop-tender",
  displayName: "Publish ARCOP Tender",
  description: "Publishes a new procurement tender record on the ARCOP e-procurement platform.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tenderReference: reqStr(),
    publishedAt: reqTs(),
    estimatedValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIngestCultureCatalogEntry = defineCreateObjectAction({
  objectType: objCultureCatalogEntry,
  apiName: "ingest-culture-catalog-entry",
  displayName: "Ingest Culture Catalog Entry",
  description: "Adds a new sourced entry to the national culture catalog with mandatory source URL and retrieval timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    category: reqStr(),
    sourceUrl: reqStr(),
    retrievedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateComplianceViolation = defineCreateObjectAction({
  objectType: objStatuteCompliance,
  apiName: "escalate-compliance-violation",
  displayName: "Escalate Compliance Violation",
  description: "Records a new violation and triggers governor directive review for the associated entity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ifuNumber: reqStr(),
    lastVerifiedAt: reqTs(),
    isCompliant: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
