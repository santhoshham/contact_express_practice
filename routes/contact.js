const express = require('express');
const router = express.Router();
const  validateTokenHandler = require('../middleware/validateTokenHandler');
const {
    getAllContacts,
    getContactById,
    createContact,
    updateContactById,
    deleteContactById
} = require('../controllers/contactController')
router.use(validateTokenHandler);
router.get('/', getAllContacts);

router.post('/', createContact)

router.get('/:id', getContactById)

router.put('/:id', updateContactById)

router.delete('/:id', deleteContactById)

module.exports = router;