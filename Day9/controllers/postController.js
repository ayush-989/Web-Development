const Post = require("../models/Post")

const createPost = async( req , res)=>{
    try{
        const {title,content}=req.body;
        if(!title||!content){
            return res.status(400).json({
                success:false,
                message:"Title&Content Required"
            });
        }
        const post = await Post.create({
            title,content,user:req.user._id
        });


        res.stauts(200).json({
            success:true,
            message:"Post Created Successsfullly",
            post
        });
    }
    catch(e){
        res.stauts(500).json({
            success:false,
            message:"Error Creating Post",
            error:e.message
        });

    }
};


const getAllPost = async (req,res)=>{
    try{
        const posts = await Post.find().populate("user","name email");
        res.status(200).json({
            success:true,
            message:"All Post Fetched Successfully",
            posts
        });
    }
    catch(e){
        res.status(500).json({
            success:false,
            message:"Error Fetching Posts",
            error:e.message
        });
    }
};


const getSinglePost = async(req,res) => {
    try{
        const id = req.params.id;
        const post = await Post.findById(id);
        if(!post){
            return res.status(404).json({
                success:false,
                message:"Post Not Found"
            });
        }
    }
    catch(e){
        res.status(500).json({
            success:false,
            message:"Error Fetching Post",
            error:e.message
        });
    }
};


const updatePost = async(req,res) => {
    try{
        const id = req.params.id;
        const {title, content } = req.body;
       
        const post = await Post.findById(id);
        if(!post){
            return res.status(404).json({
                success:false,
                message:"Post Not Found"
            });
        }
        if(post.user.toString() !== req.user._id.toString()){
            return res.status(403).json({
                success:false,
                message:"Unauthorized"
            });
        }
        post.title = title || post.title;
        post.content = content || post.content;
        await post.save();

        res.status(200).json({
            success:true,
            message:"Post Updated Successfully",
            post
        });
    }
    catch(e){
        res.status(500).json({
            success:false,
            message:"Error Updating Post",
            error:e.message
        });
    }
};

const deletePost = async(req,res) => {
    try{
        const id = req.params.id;
        const post = await Post.findById(id);

        if(!post){
            return res.status(404).json({
                success:false,
                message:"Post Not Found"
            });
        }
        if(post.user.toString() !== req.user._id.toString()){
            return res.status(403).json({
                success:false, 
                message:"Unauthorized"
            });
        }
        await post.deleteOne();

        res.status(200).json({
            success:true,
            message:"Post Deleted Successfully"
        });

    }
    catch(e){
        res.status(500).json({
            success:false,
            message:"Error Deleting Post",
            error:e.message
        });
    }
};

module.exports = { createPost, getAllPost, getSinglePost, updatePost, deletePost };