//cheked 15/04/2026
import {
  fetchGyneco,
  addGyneco,
  editGyneco,
} from "../../services/antecedents/gynecoService.js";
import { logAction } from "../../services/auditService.js";

export const getGynecoController = async (req, res) => {
  try {
    const { patientId } = req.params;
    const data = await fetchGyneco(patientId);

    await logAction(req, {
      module: "ANTECEDENT_GYNECO",
      action: "ANTECEDENT_GYNECO_VIEW",
      patient_id: data?.patient_id || null,
      entity_id: data?.id || null,
      old_data: null,
      new_data: null,
    });

    res.status(200).json(data);
  } catch (error) {
    res
      .status(500)
      .json({ message: error.message || "Erreur recuperation antecedent gynecologique" });
  }
};

export const createGynecoController = async (req, res) => {
  try {
    const userId = req.user.id;
    const { patientId } = req.params;
    const data = await addGyneco(patientId, req.body, userId);

    await logAction(req, {
      module: "ANTECEDENT_GYNECO",
      action: "ANTECEDENT_GYNECO_CREATE",
      patient_id: data?.patient_id || null,
      entity_id: data?.id || null,
      old_data: null,
      new_data: data || null,
    });

    res.status(201).json(data);
  } catch (error) {
    res
      .status(500)
      .json({ message: error.message || "Erreur creation antecedent gynecologique" });
  }
};

export const updateGynecoController = async (req, res) => {
  try {
    const userId = req.user.id;
    const { patientId } = req.params;
    const oldData = await fetchGyneco(patientId);
    const data = await editGyneco(patientId, req.body, userId);

    await logAction(req, {
      module: "ANTECEDENT_GYNECO",
      action: "ANTECEDENT_GYNECO_UPDATE",
      patient_id: data?.patient_id || oldData?.patient_id || null,
      entity_id: data?.id || oldData?.id || null,
      old_data: oldData || null,
      new_data: data || null,
    });

    res.status(200).json(data);
  } catch (error) {
    res
      .status(500)
      .json({ message: error.message || "Erreur mise a jour antecedent gynecologique" });
  }
};