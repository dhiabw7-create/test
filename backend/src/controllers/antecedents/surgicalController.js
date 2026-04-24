//cheked 15/04/2026
import {
  fetchSurgical,
  fetchSurgicalById,
  addSurgical,
  editSurgical,
  removeSurgical,
} from "../../services/antecedents/surgicalService.js";
import { logAction } from "../../services/auditService.js";

export const getSurgicalController = async (req, res) => {
  try {
    const { patientId } = req.params;
    const data = await fetchSurgical(patientId);

    await logAction(req, {
      module: "ANTECEDENT_SURGICAL",
      action: "ANTECEDENT_SURGICAL_VIEW",
      patient_id: data?.[0]?.patient_id || null,
      entity_id: null,
      old_data: null,
      new_data: null,
    });

    res.status(200).json(data);
  } catch (error) {
    res
      .status(500)
      .json({ message: error.message || "Erreur recuperation antecedents chirurgicaux" });
  }
};

export const createSurgicalController = async (req, res) => {
  try {
    const userId = req.user.id;
    const { patientId } = req.params;
    const data = await addSurgical(patientId, req.body, userId);

    await logAction(req, {
      module: "ANTECEDENT_SURGICAL",
      action: "ANTECEDENT_SURGICAL_CREATE",
      patient_id: data?.patient_id || null,
      entity_id: data?.id || null,
      old_data: null,
      new_data: data || null,
    });

    res.status(201).json(data);
  } catch (error) {
    res
      .status(500)
      .json({ message: error.message || "Erreur creation antecedent chirurgical" });
  }
};

export const updateSurgicalController = async (req, res) => {
  try {
    const { id } = req.params;
    const oldData = await fetchSurgicalById(id);
    const data = await editSurgical(id, req.body);

    await logAction(req, {
      module: "ANTECEDENT_SURGICAL",
      action: "ANTECEDENT_SURGICAL_UPDATE",
      patient_id: data?.patient_id || oldData?.patient_id || null,
      entity_id: data?.id || oldData?.id || null,
      old_data: oldData || null,
      new_data: data || null,
    });

    res.status(200).json(data);
  } catch (error) {
    res
      .status(500)
      .json({ message: error.message || "Erreur mise a jour antecedent chirurgical" });
  }
};

export const deleteSurgicalController = async (req, res) => {
  try {
    const { id } = req.params;
    const oldData = await fetchSurgicalById(id);
    const deleted = await removeSurgical(id);

    await logAction(req, {
      module: "ANTECEDENT_SURGICAL",
      action: "ANTECEDENT_SURGICAL_DELETE",
      patient_id: oldData?.patient_id || deleted?.patient_id || null,
      entity_id: oldData?.id || deleted?.id || null,
      old_data: oldData || deleted || null,
      new_data: null,
    });

    res.status(200).json({ message: "Antecedent chirurgical supprime avec succes" });
  } catch (error) {
    res
      .status(500)
      .json({ message: error.message || "Erreur suppression antecedent chirurgical" });
  }
};