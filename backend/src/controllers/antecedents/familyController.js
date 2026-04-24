//cheked 15/04/2026
import {
  fetchFamily,
  addFamily,
  editFamily,
} from "../../services/antecedents/familyService.js";
import { logAction } from "../../services/auditService.js";

export const getFamilyController = async (req, res) => {
  try {
    const { patientId } = req.params;
    const data = await fetchFamily(patientId);

    await logAction(req, {
      module: "ANTECEDENT_FAMILY",
      action: "ANTECEDENT_FAMILY_VIEW",
      patient_id: data?.patient_id || null,
      entity_id: data?.id || null,
      old_data: null,
      new_data: null,
    });

    res.status(200).json(data);
  } catch (error) {
    res
      .status(500)
      .json({ message: error.message || "Erreur recuperation antecedent familial" });
  }
};

export const createFamilyController = async (req, res) => {
  try {
    const userId = req.user.id;
    const { patientId } = req.params;
    const data = await addFamily(patientId, req.body, userId);

    await logAction(req, {
      module: "ANTECEDENT_FAMILY",
      action: "ANTECEDENT_FAMILY_CREATE",
      patient_id: data?.patient_id || null,
      entity_id: data?.id || null,
      old_data: null,
      new_data: data || null,
    });

    res.status(201).json(data);
  } catch (error) {
    res
      .status(500)
      .json({ message: error.message || "Erreur creation antecedent familial" });
  }
};

export const updateFamilyController = async (req, res) => {
  try {
    const userId = req.user.id;
    const { patientId } = req.params;
    const oldData = await fetchFamily(patientId);
    const data = await editFamily(patientId, req.body, userId);

    await logAction(req, {
      module: "ANTECEDENT_FAMILY",
      action: "ANTECEDENT_FAMILY_UPDATE",
      patient_id: data?.patient_id || oldData?.patient_id || null,
      entity_id: data?.id || oldData?.id || null,
      old_data: oldData || null,
      new_data: data || null,
    });

    res.status(200).json(data);
  } catch (error) {
    res
      .status(500)
      .json({ message: error.message || "Erreur mise a jour antecedent familial" });
  }
};