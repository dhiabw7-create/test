//cheked 15/04/2026
import {
  fetchTransfusion,
  fetchTransfusionById,
  addTransfusion,
  editTransfusion,
  removeTransfusion,
} from "../../services/antecedents/transfusionService.js";
import { logAction } from "../../services/auditService.js";

export const getTransfusionController = async (req, res) => {
  try {
    const { patientId } = req.params;
    const data = await fetchTransfusion(patientId);

    await logAction(req, {
      module: "ANTECEDENT_TRANSFUSION",
      action: "ANTECEDENT_TRANSFUSION_VIEW",
      patient_id: data?.[0]?.patient_id || null,
      entity_id: null,
      old_data: null,
      new_data: null,
    });

    res.status(200).json(data);
  } catch (error) {
    res
      .status(500)
      .json({ message: error.message || "Erreur recuperation antecedents transfusions" });
  }
};

export const createTransfusionController = async (req, res) => {
  try {
    const userId = req.user.id;
    const { patientId } = req.params;
    const data = await addTransfusion(patientId, req.body, userId);

    await logAction(req, {
      module: "ANTECEDENT_TRANSFUSION",
      action: "ANTECEDENT_TRANSFUSION_CREATE",
      patient_id: data?.patient_id || null,
      entity_id: data?.id || null,
      old_data: null,
      new_data: data || null,
    });

    res.status(201).json(data);
  } catch (error) {
    res
      .status(500)
      .json({ message: error.message || "Erreur creation antecedent transfusion" });
  }
};

export const updateTransfusionController = async (req, res) => {
  try {
    const { id } = req.params;
    const oldData = await fetchTransfusionById(id);
    const data = await editTransfusion(id, req.body);

    await logAction(req, {
      module: "ANTECEDENT_TRANSFUSION",
      action: "ANTECEDENT_TRANSFUSION_UPDATE",
      patient_id: data?.patient_id || oldData?.patient_id || null,
      entity_id: data?.id || oldData?.id || null,
      old_data: oldData || null,
      new_data: data || null,
    });

    res.status(200).json(data);
  } catch (error) {
    res
      .status(500)
      .json({ message: error.message || "Erreur mise a jour antecedent transfusion" });
  }
};

export const deleteTransfusionController = async (req, res) => {
  try {
    const { id } = req.params;
    const oldData = await fetchTransfusionById(id);
    const deleted = await removeTransfusion(id);

    await logAction(req, {
      module: "ANTECEDENT_TRANSFUSION",
      action: "ANTECEDENT_TRANSFUSION_DELETE",
      patient_id: oldData?.patient_id || deleted?.patient_id || null,
      entity_id: oldData?.id || deleted?.id || null,
      old_data: oldData || deleted || null,
      new_data: null,
    });

    res.status(200).json({ message: "Antecedent transfusion supprime avec succes" });
  } catch (error) {
    res
      .status(500)
      .json({ message: error.message || "Erreur suppression antecedent transfusion" });
  }
};