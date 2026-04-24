// doit etre up to date avec le changement de logs fait dans le backend
export const ACTIONS = [
  "LOGIN_SUCCESS",
  "LOGIN_FAILED",

  "PATIENT_CREATE",
  "PATIENT_UPDATE",
  "PATIENT_VIEW",

  "SOCIAL_CREATE",
  "SOCIAL_UPDATE",
  "SOCIAL_VIEW",

  "VIH_CREATE",
  "VIH_UPDATE",
  "VIH_VIEW",

  "EXAMEN_CLINIQUE_CREATE",
  "EXAMEN_CLINIQUE_UPDATE",
  "EXAMEN_CLINIQUE_VIEW",

  "HABITUDE_DE_VIE_CREATE",
  "HABITUDE_DE_VIE_UPDATE",
  "HABITUDE_DE_VIE_VIEW",

  "OBSERVATION_CREATE",
  "OBSERVATION_UPDATE",
  "OBSERVATION_VIEW",

  "SIGNE_CLINIQUE_VIEW",
  "SIGNE_CLINIQUE_UPDATE",
  "SIGNE_CLINIQUE_CREATE",

  "SIGNE_FONCTIONNEL_VIEW",
  "SIGNE_FONCTIONNEL_UPDATE",
  "SIGNE_FONCTIONNEL_CREATE",

  "STOCK_CREATE",
  "STOCK_UPDATE",
  "STOCK_VIEW",
  "STOCK_DELETE",

  "RENDEZ_VOUS_CREATE",
  "RENDEZ_VOUS_UPDATE",
  "RENDEZ_VOUS_VIEW",

  "BILAN_EXAMEN_CREATE",
  "BILAN_EXAMEN_VIEW",
  "BILAN_EXAMEN_UPDATE",

  "RESULTAT_BIOLOGIQUE_CREATE",
  "RESULTAT_BIOLOGIQUE_VIEW",
  "RESULTAT_BIOLOGIQUE_UPDATE",

  "PRESCRIPTION_CREATE",
  "PRESCRIPTION_VALIDER",
  "PRESCRIPTION_VALIDER_MODIFIEE",

  "PERMISSION_SET",

  "ANTECEDENT_FAMILY_CREATE",
  "ANTECEDENT_FAMILY_VIEW",
  "ANTECEDENT_FAMILY_UPDATE",

  "ANTECEDENT_MEDICAL_CREATE",
  "ANTECEDENT_MEDICAL_VIEW",
  "ANTECEDENT_MEDICAL_UPDATE",

  "ANTECEDENT_GYNECO_CREATE",
  "ANTECEDENT_GYNECO_VIEW",
  "ANTECEDENT_GYNECO_UPDATE",

  "ANTECEDENT_THERAPEUTIC_CREATE",
  "ANTECEDENT_THERAPEUTIC_VIEW",
  "ANTECEDENT_THERAPEUTIC_UPDATE",

  "ANTECEDENT_SURGICAL_CREATE",
  "ANTECEDENT_SURGICAL_VIEW",
  "ANTECEDENT_SURGICAL_UPDATE",
  "ANTECEDENT_SURGICAL_DELETE",

  "ANTECEDENT_TPE_PREP_CREATE",
  "ANTECEDENT_TPE_PREP_VIEW",
  "ANTECEDENT_TPE_PREP_UPDATE",
  "ANTECEDENT_TPE_PREP_DELETE",

  "ANTECEDENT_TRANSFUSION_CREATE",
  "ANTECEDENT_TRANSFUSION_VIEW",
  "ANTECEDENT_TRANSFUSION_UPDATE",
  "ANTECEDENT_TRANSFUSION_DELETE",

  "DOCTOR_CONCLUSION_CREATE",
  "DOCTOR_CONCLUSION_VIEW",
  "DOCTOR_CONCLUSION_UPDATE",

  "EMERGENCY_CONTACT_CREATE",
  "EMERGENCY_CONTACT_VIEW",
  "EMERGENCY_CONTACT_UPDATE",
  "EMERGENCY_CONTACT_DELETE",
];

export const DEFAULT_LIMIT = 50;

export const MODULE_LABELS = {
  AUTH: "Authentification",
  PATIENT: "Patient",
  SOCIAL: "Situation Sociale",
  VIH: "VIH",
  EXAMEN_CLINIQUE: "Examen Clinique",
  HABITUDE_DE_VIE: "Habitudes de vie",
  OBSERVATION: "Observation",
  SIGNE_CLINIQUE: "Signe Clinique",
  SIGNE_FONCTIONNEL: "Signe Fonctionnel",
  STOCK: "Stock",
  RENDEZ_VOUS: "Rendez-vous",
  BILAN_EXAMEN: "Bilan Examen",
  RESULTAT_BIOLOGIQUE: "Resultat Biologique",
  PRESCRIPTION: "Prescription",
  PERMISSION: "Permission",
  ANTECEDENT_FAMILY: "Antecedent familial",
  ANTECEDENT_MEDICAL: "Antecedent medical",
  ANTECEDENT_GYNECO: "Antecedent gynecologique",
  ANTECEDENT_THERAPEUTIC: "Antecedent therapeutique",
  ANTECEDENT_SURGICAL: "Antecedent chirurgical",
  ANTECEDENT_TPE_PREP: "Antecedent TPE/PrEP",
  ANTECEDENT_TRANSFUSION: "Antecedent transfusion",
  DOCTOR_CONCLUSION: "Conclusions medecin",
  EMERGENCY_CONTACT: "Contacts d'urgence",
};

export const ACTION_LABELS = {
  LOGIN_SUCCESS: "Connexion reussie",
  LOGIN_FAILED: "Echec de connexion",

  PATIENT_CREATE: "Creation patient",
  PATIENT_UPDATE: "Modification patient",
  PATIENT_VIEW: "Consultation patient",

  SOCIAL_CREATE: "Creation situation sociale",
  SOCIAL_UPDATE: "Modification situation sociale",
  SOCIAL_VIEW: "Consultation situation sociale",

  VIH_CREATE: "Creation dossier VIH",
  VIH_UPDATE: "Modification dossier VIH",
  VIH_VIEW: "Consultation dossier VIH",

  EXAMEN_CLINIQUE_CREATE: "Creation examen clinique",
  EXAMEN_CLINIQUE_UPDATE: "Modification examen clinique",
  EXAMEN_CLINIQUE_VIEW: "Consultation examen clinique",

  HABITUDE_DE_VIE_CREATE: "Creation habitudes de vie",
  HABITUDE_DE_VIE_UPDATE: "Modification habitudes de vie",
  HABITUDE_DE_VIE_VIEW: "Consultation habitudes de vie",

  OBSERVATION_CREATE: "Creation observation",
  OBSERVATION_UPDATE: "Modification observation",
  OBSERVATION_VIEW: "Consultation observation",

  SIGNE_CLINIQUE_CREATE: "Creation signe clinique",
  SIGNE_CLINIQUE_UPDATE: "Modification signe clinique",
  SIGNE_CLINIQUE_VIEW: "Consultation signe clinique",

  SIGNE_FONCTIONNEL_CREATE: "Creation signe fonctionnel",
  SIGNE_FONCTIONNEL_UPDATE: "Modification signe fonctionnel",
  SIGNE_FONCTIONNEL_VIEW: "Consultation signe fonctionnel",

  STOCK_CREATE: "Creation stock",
  STOCK_UPDATE: "Modification stock",
  STOCK_VIEW: "Consultation stock",
  STOCK_DELETE: "Suppression stock",

  RENDEZ_VOUS_CREATE: "Creation rendez-vous",
  RENDEZ_VOUS_UPDATE: "Modification rendez-vous",
  RENDEZ_VOUS_VIEW: "Consultation rendez-vous",

  BILAN_EXAMEN_CREATE: "Creation bilan examen",
  BILAN_EXAMEN_VIEW: "Consultation bilan examen",
  BILAN_EXAMEN_UPDATE: "Modification bilan examen",

  RESULTAT_BIOLOGIQUE_CREATE: "Creation resultat biologique",
  RESULTAT_BIOLOGIQUE_VIEW: "Consultation resultat biologique",
  RESULTAT_BIOLOGIQUE_UPDATE: "Modification resultat biologique",

  PRESCRIPTION_CREATE: "Creation prescription",
  PRESCRIPTION_VALIDER: "Validation prescription",
  PRESCRIPTION_VALIDER_MODIFIEE: "Validation prescription modifiee",

  PERMISSION_SET: "Definition permission",

  ANTECEDENT_FAMILY_CREATE: "Creation antecedent familial",
  ANTECEDENT_FAMILY_VIEW: "Consultation antecedent familial",
  ANTECEDENT_FAMILY_UPDATE: "Modification antecedent familial",

  ANTECEDENT_MEDICAL_CREATE: "Creation antecedent medical",
  ANTECEDENT_MEDICAL_VIEW: "Consultation antecedent medical",
  ANTECEDENT_MEDICAL_UPDATE: "Modification antecedent medical",

  ANTECEDENT_GYNECO_CREATE: "Creation antecedent gynecologique",
  ANTECEDENT_GYNECO_VIEW: "Consultation antecedent gynecologique",
  ANTECEDENT_GYNECO_UPDATE: "Modification antecedent gynecologique",

  ANTECEDENT_THERAPEUTIC_CREATE: "Creation antecedent therapeutique",
  ANTECEDENT_THERAPEUTIC_VIEW: "Consultation antecedent therapeutique",
  ANTECEDENT_THERAPEUTIC_UPDATE: "Modification antecedent therapeutique",

  ANTECEDENT_SURGICAL_CREATE: "Creation antecedent chirurgical",
  ANTECEDENT_SURGICAL_VIEW: "Consultation antecedent chirurgical",
  ANTECEDENT_SURGICAL_UPDATE: "Modification antecedent chirurgical",
  ANTECEDENT_SURGICAL_DELETE: "Suppression antecedent chirurgical",

  ANTECEDENT_TPE_PREP_CREATE: "Creation antecedent TPE/PrEP",
  ANTECEDENT_TPE_PREP_VIEW: "Consultation antecedent TPE/PrEP",
  ANTECEDENT_TPE_PREP_UPDATE: "Modification antecedent TPE/PrEP",
  ANTECEDENT_TPE_PREP_DELETE: "Suppression antecedent TPE/PrEP",

  ANTECEDENT_TRANSFUSION_CREATE: "Creation antecedent transfusion",
  ANTECEDENT_TRANSFUSION_VIEW: "Consultation antecedent transfusion",
  ANTECEDENT_TRANSFUSION_UPDATE: "Modification antecedent transfusion",
  ANTECEDENT_TRANSFUSION_DELETE: "Suppression antecedent transfusion",

  DOCTOR_CONCLUSION_CREATE: "Creation conclusion medecin",
  DOCTOR_CONCLUSION_VIEW: "Consultation conclusion medecin",
  DOCTOR_CONCLUSION_UPDATE: "Modification conclusion medecin",

  EMERGENCY_CONTACT_CREATE: "Creation contact d'urgence",
  EMERGENCY_CONTACT_VIEW: "Consultation contact d'urgence",
  EMERGENCY_CONTACT_UPDATE: "Modification contact d'urgence",
  EMERGENCY_CONTACT_DELETE: "Suppression contact d'urgence",
};

export const getModuleLabel = (module) => MODULE_LABELS[module] ?? module;
export const getActionLabel = (action) => ACTION_LABELS[action] ?? action;