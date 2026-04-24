//cheked 15/04/2026
import {
  fetchTherapeutic,
  addTherapeutic,
  editTherapeutic,
} from "../../services/antecedents/therapeuticService.js";
import { logAction } from "../../services/auditService.js";

export const getTherapeuticController = async (req, res) => {
  try {
    const { patientId } = req.params;
    const data = await fetchTherapeutic(patientId);

    await logAction(req, {
      module: "ANTECEDENT_THERAPEUTIC",
      action: "ANTECEDENT_THERAPEUTIC_VIEW",
      patient_id: data?.patient_id || null,
      entity_id: data?.id || null,
      old_data: null,
      new_data: null,
    });

    res.status(200).json(data);
  } catch (error) {
    res
      .status(500)
      .json({ message: error.message || "Erreur recuperation antecedent therapeutique" });
  }
};

export const createTherapeuticController = async (req, res) => {
  try {
    const userId = req.user.id;
    const { patientId } = req.params;
    const data = await addTherapeutic(patientId, req.body, userId);

    await logAction(req, {
      module: "ANTECEDENT_THERAPEUTIC",
      action: "ANTECEDENT_THERAPEUTIC_CREATE",
      patient_id: data?.patient_id || null,
      entity_id: data?.id || null,
      old_data: null,
      new_data: data || null,
    });

    res.status(201).json(data);
  } catch (error) {
    res
      .status(500)
      .json({ message: error.message || "Erreur creation antecedent therapeutique" });
  }
};

export const updateTherapeuticController = async (req, res) => {
  try {
    const userId = req.user.id;
    const { patientId } = req.params;
    const oldData = await fetchTherapeutic(patientId);
    const data = await editTherapeutic(patientId, req.body, userId);

    await logAction(req, {
      module: "ANTECEDENT_THERAPEUTIC",
      action: "ANTECEDENT_THERAPEUTIC_UPDATE",
      patient_id: data?.patient_id || oldData?.patient_id || null,
      entity_id: data?.id || oldData?.id || null,
      old_data: oldData || null,
      new_data: data || null,
    });

    res.status(200).json(data);
  } catch (error) {
    res
      .status(500)
      .json({ message: error.message || "Erreur mise a jour antecedent therapeutique" });
  }
};