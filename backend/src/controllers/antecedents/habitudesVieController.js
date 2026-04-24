//cheked 15/04/2026
import {
  fetchHabitudesVie,
  addHabitudesVie,
  editHabitudesVie,
} from "../../services/antecedents/habitudesVieService.js";
import { logAction } from "../../services/auditService.js";

export const getHabitudesVieController = async (req, res) => {
  try {
    const { patientId } = req.params;
    const data = await fetchHabitudesVie(patientId);

    await logAction(req, {
      module: "HABITUDE_DE_VIE",
      action: "HABITUDE_DE_VIE_VIEW",
      patient_id: data?.patient_id || null,
      entity_id: data?.id || null,
      old_data: null,
      new_data: null,
    });

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: error.message || "Erreur recuperation habitudes de vie" });
  }
};

export const createHabitudesVieController = async (req, res) => {
  try {
    const userId = req.user.id;
    const { patientId } = req.params;
    const data = await addHabitudesVie(patientId, req.body, userId);

    await logAction(req, {
      module: "HABITUDE_DE_VIE",
      action: "HABITUDE_DE_VIE_CREATE",
      patient_id: data?.patient_id || null,
      entity_id: data?.id || null,
      old_data: null,
      new_data: data || null,
    });

    res.status(201).json(data);
  } catch (error) {
    res.status(500).json({ message: error.message || "Erreur creation habitudes de vie" });
  }
};

export const updateHabitudesVieController = async (req, res) => {
  try {
    const userId = req.user.id;
    const { patientId } = req.params;
    const oldData = await fetchHabitudesVie(patientId);
    const data = await editHabitudesVie(patientId, req.body, userId);

    await logAction(req, {
      module: "HABITUDE_DE_VIE",
      action: "HABITUDE_DE_VIE_UPDATE",
      patient_id: data?.patient_id || oldData?.patient_id || null,
      entity_id: data?.id || oldData?.id || null,
      old_data: oldData || null,
      new_data: data || null,
    });

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: error.message || "Erreur mise a jour habitudes de vie" });
  }
};