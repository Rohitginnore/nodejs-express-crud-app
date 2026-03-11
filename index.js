 const express = require("express");
 const app = express();
 const port = 8080;
 const path = require("path");
  const {v4 : uuidv4} = require('uuid');
 // ⇨ '9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d'
 const methodOverride = require("method-override");
 app.use(express.urlencoded({extended: true}));
 app.use(express.json());
 app.use(methodOverride("_method"));

  app.set("view engine", "ejs");
  app.set("views", path.join(__dirname, "views"));
  app.use(express.static(path.join(__dirname, "public")));

 app.listen(port, ()=>{
      console.log("port address:- "+port);
 });

  let insts = [
            { id : uuidv4(),
                username : "Rohit",
                email : "Rg.gmail.com",
                 posts : ["https://png.pngtree.com/thumb_back/fh260/background/20240727/pngtree-background-nature-beautiful-image-image_16118052.jpg"]
            },

            { id : uuidv4(),
                username : "Rahul",
                email : "Rj.gmail.com",
                posts : ["https://media.istockphoto.com/id/2210603998/photo/thick-green-jungle-along-n%C4%81-pali-coast.webp?a=1&b=1&s=612x612&w=0&k=20&c=jj2IADzaZATgC-uxoyO72_YtW8cO9y0JNLIFXRGW6wI="]
            },

            { id : uuidv4(),
                username : "sumit",
                email : "smt.gmail.com",
                posts : ["https://i0.wp.com/picjumbo.com/wp-content/uploads/magical-spring-forest-scenery-during-morning-breeze-free-photo.jpg?w=600&quality=80"]
            },
       ]

  app.get("/insts",(req,res)=>{
        res.render("instagram.ejs",{insts});
  })

  
  app.get("/insts/add", (req, res)=>{
      let id = uuidv4();
      res.render("Add.ejs",{id});
    })
    
    app.get("/insts/:id", (req, res)=>{
           let {id} = req.params;
            console.log(id);
           let inst = insts.find((n)=>id === n.id);
           if(!inst){
            res.send("Account is Not Found!");
           }else{
          res.render("show.ejs",{inst});         
           }
        });
  app.post("/insts",(req, res)=>{
       let {username, email, post} = req.body;
       let id = uuidv4();
       insts.push({id,username,email, posts:[post]});
       res.redirect("/insts");
  })

  
  app.patch("/insts/:id", (req, res)=>{
      let {id} = req.params;
      console.log(id);
      let {username,email} = req.body;
      let inst = insts.find((n)=> id === n.id);
      inst.username = username;
      inst.email = email;
      //   console.log(inst);
      res.redirect("/insts");
      })
     
      app.get("/insts/:id/edit",(req, res)=>{
                let {id} = req.params;
                let inst = insts.find((n)=> id === n.id);
                res.render("edit.ejs",{inst});
      });
      app.get("/insts/:id/addpost",(req,res)=>{
             let {id} = req.params;
                let inst = insts.find((n)=> id === n.id);
                res.render("Addpost.ejs",{inst});
      });
    
        app.post("/insts/:id", (req, res) =>{
              let {id} = req.params;
              let {post} = req.body;
               let inst = insts.find((n)=> id === n.id);
               if(inst){
                   inst.posts.push(post);
               }
              res.redirect(`/insts/${id}`);
        })
     
      app.delete("/insts/:id", (req, res)=>{
                let {id} = req.params;
                 insts = insts.filter((n)=> id !== n.id);

                res.redirect("/insts");
   })

   app.delete("/insts/:id/post/:index", (req, res)=>{
                let {id,index} = req.params;
                let inst = insts.find((n)=> id === n.id);
                       if(inst){
                          inst.posts.splice(index,1);
                       } 
                res.redirect(`/insts/${id}`);
   });

  
