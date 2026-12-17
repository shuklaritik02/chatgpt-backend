import Chat from "../models/chatSchema.js"
import Message from "../models/messageSchema.js"



export const createChat = async (req, res) => {
 try{

  const {model} = req.body
  if(!model){
    return res.status(400).json({
        message : "Model is required"
    })
  }

  const chat = await Chat.create({
    userId: req.user._id,
    model,
    topic: "New Chat"

  })
   
  res.status(201).json({
    message: "chat created successfully",
    chat :{
        id : chat._id,
        topic: chat.topic,
        model: chat.model,
        createdAt: chat.createdAt
    }
  })


 } catch(err){

     console.log("CREATE CHAT ERROR:", err);

    res.status(500).json({
        message: "Internal Server Error",
         error: err.message
    })

}
}

export const getRecentChats = async (req, res) => {
     try{

        const chats = await Chat.find({
            userId : req.user._id
        })

        .select(" topic  model  message usage updatedAt createdAt ")
        .sort({updatedAt : -1})
        .limit(20)

        res.status(200).json({
            message : "recent chats fetch successfully",
            chats,
        })

 } catch(err){
    console.log("=== get recent chat error ===")
    console.log(err)
    console.log("error message",err.message)
    console.log("error name ",err.name)
    res.status(500).json({
        message: "Internal Server Error"
    })

}

}

export const getSingleChat = async (req, res) => {
     try{

        const {chatId} = req.params;

        const chat = await Chat.findOne({
            _id : chatId,
            userId: req.user._id
        })

        if(!chat){
            return res.status(404).jason({
                message : "chat not found"
            })
        }

        res.status(200).jason({
            message : "chat found",
            chat,
        })

 } catch(err){
    res.status(500).json({
        message: "Internal Server Error"
    })

}

}

export const deleteChat = async (req, res) => {
 try{

    const { chatId} = req.params;

    const chat = await Chat.findOne({
        _id : chatId,
        userId : req.user._id,
    })

    if(!chat){
        return res.status(404).json({
            message: "chat not found"
        })
    }

    await Message.deleteMany({
          chatId : chat._id
    })

    await Chat.deleteOne({
        _id: chat._id
    })

    res.status(200).json({
        message : "chat deleted successfully"
    })

 } catch(err){
    console.log("=== get recent chat error ===")
    console.log(err)
    console.log("error message",err.message)
    console.log("error name ",err.name)
    res.status(500).json({
        message: "Internal Server Error"
    })

}
}
