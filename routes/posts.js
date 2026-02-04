const express=require('express');
const router = express.Router();
const postController = require('../controllers/postControllers');

router.get('/', postController.getAllPosts);
router.post('/',postController.createPost);
router.get('/:id', postController.getPostById);
router.put('/:id/like', postController.likePost)
router.delete('/:id',postController.deletePost);

module.exports = router;