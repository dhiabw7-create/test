//cheked 15/04/2026
import {
  fetchMedical,
  addMedical,
  editMedical,
} from "../../services/antecedents/medicalService.js";
import { logAction } from "../../services/auditService.js";

export const getMedicalController = async (req, res) => {
  try {
    const { patientId } = req.params;
    const data = await fetchMedical(patientId);

    await logAction(req, {
      module: "ANTECEDENT_MEDICAL",
      action: "ANTECEDENT_MEDICAL_VIEW",
      patient_id: data?.patient_id || null,
      entity_id: data?.id || null,
      old_data: null,
      new_data: null,
    });

    res.status(200).json(data);
  } catch (error) {
    res
      .status(500)
      .json({ message: error.message || "Erreur recuperation antecedent medical" });
  }
};

export const createMedicalController = async (req, res) => {
  try {
    const userId = req.user.id;
    const { patientId } = req.params;
    const data = await addMedical(patientId, req.body, userId);

    await logAction(req, {
      module: "ANTECEDENT_MEDICAL",
      action: "ANTECEDENT_MEDICAL_CREATE",
      patient_id: data?.patient_id || null,
      entity_id: data?.id || null,
      old_data: null,
      new_data: data || null,
    });

    res.status(201).json(data);
  } catch (error) {
    res
      .status(500)
      .json({ message: error.message || "Erreur creation antecedent medical" });
  }
};

export const updateMedicalController = async (req, res) => {
  try {
    const userId = req.user.id;
    const { patientId } = req.params;
    const oldData = await fetchMedical(patientId);
    const data = await editMedical(patientId, req.body, userId);

    await logAction(req, {
      module: "ANTECEDENT_MEDICAL",
      action: "ANTECEDENT_MEDICAL_UPDATE",
      patient_id: data?.patient_id || oldData?.patient_id || null,
      entity_id: data?.id || oldData?.id || null,
      old_data: oldData || null,
      new_data: data || null,
    });

    res.status(200).json(data);
  } catch (error) {
    res
      .status(500)
      .json({ message: error.message || "Erreur mise a jour antecedent medical" });
  }
};