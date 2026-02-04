const fs = require('fs');
const posts = require('../data/posts.json');

function getAllPosts(req, res){
    res.json(posts);
}

function createPost(req,res){
    const { text }=req.body;
    const newPost = {id:Date.now(), text, likes:0};
    posts.push(newPost);
    fs.writeFileSync('./data/posts.json',JSON.stringify(posts,null,2));
    res.status(201).json(newPost);
}

function getPostById(req,res){
    const post = posts.find(p => p.id == req.params.id);
    if (!post){
        return res.status(404).json({message: 'Post not found' });
    }res.json(post);
}

function likePost(req,res){
    const post = posts.find(p => p.id == req.params.id);
    if (!post){
        return res.status(404).json({message: 'Post not found' });
    }post.likes+=1;
    fs.writeFileSync('./data/posts.json', JSON.stringify(posts,null,2));
    res.json(post);
}

function deletePost(req,res){
    const index = posts.findIndex(p=> p.id == req.params.id);
    if (index === -1){
        return res.status(404).json({message: 'Post not found' });
    }
    const deleted = posts.splice(index,1);
    fs.writeFileSync('./data/posts.json', JSON.stringify(posts, null,2));
    res.json(deleted[0]);
}

module.exports= {getAllPosts, getPostById, createPost, likePost, deletePost};