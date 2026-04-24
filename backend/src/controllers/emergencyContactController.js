// controllers/emergencyContactController.js

import {
  getAllContacts,
  getContactById,
  addContact,
  editContact,
  removeContact,
} from "../services/emergencyContactService.js";
import { logAction } from "../services/auditService.js";

const handleError = (res, err) => {
  res
    .status(err.status || 500)
    .json({ success: false, message: err.message || "Erreur serveur" });
};

export const getAll = async (req, res) => {
  try {
    const result = await getAllContacts();

    await logAction(req, {
      module: "EMERGENCY_CONTACT",
      action: "EMERGENCY_CONTACT_VIEW",
      patient_id: null,
      entity_id: null,
      old_data: null,
      new_data: null,
    });

    res.json({ success: true, data: result });
  } catch (err) {
    handleError(res, err);
  }
};

export const getOne = async (req, res) => {
  try {
    const result = await getContactById(req.params.id);

    await logAction(req, {
      module: "EMERGENCY_CONTACT",
      action: "EMERGENCY_CONTACT_VIEW",
      patient_id: null,
      entity_id: result?.id || null,
      old_data: null,
      new_data: null,
    });

    res.json({ success: true, data: result });
  } catch (err) {
    handleError(res, err);
  }
};

export const create = async (req, res) => {
  try {
    const result = await addContact(req.body, req.user.id);

    await logAction(req, {
      module: "EMERGENCY_CONTACT",
      action: "EMERGENCY_CONTACT_CREATE",
      patient_id: null,
      entity_id: result?.id || null,
      old_data: null,
      new_data: result || null,
    });

    res.json({ success: true, data: result });
  } catch (err) {
    handleError(res, err);
  }
};

export const update = async (req, res) => {
  try {
    const oldContact = await getContactById(req.params.id);
    const result = await editContact(req.params.id, req.body);

    await logAction(req, {
      module: "EMERGENCY_CONTACT",
      action: "EMERGENCY_CONTACT_UPDATE",
      patient_id: null,
      entity_id: result?.id || oldContact?.id || null,
      old_data: oldContact || null,
      new_data: result || null,
    });

    res.json({ success: true, data: result });
  } catch (err) {
    handleError(res, err);
  }
};

export const remove = async (req, res) => {
  try {
    const oldContact = await getContactById(req.params.id);
    await removeContact(req.params.id);

    await logAction(req, {
      module: "EMERGENCY_CONTACT",
      action: "EMERGENCY_CONTACT_DELETE",
      patient_id: null,
      entity_id: oldContact?.id || null,
      old_data: oldContact || null,
      new_data: null,
    });

    res.json({ success: true, data: null });
  } catch (err) {
    handleError(res, err);
  }
};