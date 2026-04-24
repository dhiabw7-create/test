//cheked 15/04/2026
import {
  fetchTpePrep,
  fetchTpePrepById,
  addTpePrep,
  editTpePrep,
  removeTpePrep,
} from "../../services/antecedents/tpePrepService.js";
import { logAction } from "../../services/auditService.js";

export const getTpePrepController = async (req, res) => {
  try {
    const { patientId } = req.params;
    const data = await fetchTpePrep(patientId);

    await logAction(req, {
      module: "ANTECEDENT_TPE_PREP",
      action: "ANTECEDENT_TPE_PREP_VIEW",
      patient_id: data?.[0]?.patient_id || null,
      entity_id: null,
      old_data: null,
      new_data: null,
    });

    res.status(200).json(data);
  } catch (error) {
    res
      .status(500)
      .json({ message: error.message || "Erreur recuperation antecedents TPE/PrEP" });
  }
};

export const createTpePrepController = async (req, res) => {
  try {
    const userId = req.user.id;
    const { patientId } = req.params;
    const data = await addTpePrep(patientId, req.body, userId);

    await logAction(req, {
      module: "ANTECEDENT_TPE_PREP",
      action: "ANTECEDENT_TPE_PREP_CREATE",
      patient_id: data?.patient_id || null,
      entity_id: data?.id || null,
      old_data: null,
      new_data: data || null,
    });

    res.status(201).json(data);
  } catch (error) {
    res
      .status(500)
      .json({ message: error.message || "Erreur creation antecedent TPE/PrEP" });
  }
};

export const updateTpePrepController = async (req, res) => {
  try {
    const { id } = req.params;
    const oldData = await fetchTpePrepById(id);
    const data = await editTpePrep(id, req.body);

    await logAction(req, {
      module: "ANTECEDENT_TPE_PREP",
      action: "ANTECEDENT_TPE_PREP_UPDATE",
      patient_id: data?.patient_id || oldData?.patient_id || null,
      entity_id: data?.id || oldData?.id || null,
      old_data: oldData || null,
      new_data: data || null,
    });

    res.status(200).json(data);
  } catch (error) {
    res
      .status(500)
      .json({ message: error.message || "Erreur mise a jour antecedent TPE/PrEP" });
  }
};

export const deleteTpePrepController = async (req, res) => {
  try {
    const { id } = req.params;
    const oldData = await fetchTpePrepById(id);
    const deleted = await removeTpePrep(id);

    await logAction(req, {
      module: "ANTECEDENT_TPE_PREP",
      action: "ANTECEDENT_TPE_PREP_DELETE",
      patient_id: oldData?.patient_id || deleted?.patient_id || null,
      entity_id: oldData?.id || deleted?.id || null,
      old_data: oldData || deleted || null,
      new_data: null,
    });

    res.status(200).json({ message: "Antecedent TPE/PrEP supprime avec succes" });
  } catch (error) {
    res
      .status(500)
      .json({ message: error.message || "Erreur suppression antecedent TPE/PrEP" });
  }
};